import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADERS = {
  'arvo-silk': `
    precision mediump float;
    uniform float u_time;
    uniform vec2 u_res;
    void main() {
      vec2 uv = gl_FragCoord.xy / u_res.xy;
      float t = u_time * 0.28;
      float wave = sin(uv.x * 3.8 + t + cos(uv.y * 2.4 - t * 0.6) * 1.4);
      float fold = sin(uv.y * 4.5 - t * 0.7 + wave * 1.2);
      float sheen = smoothstep(-0.3, 0.95, wave * 0.55 + fold * 0.45);
      vec3 base = vec3(0.03, 0.055, 0.125);
      vec3 royal = vec3(0.08, 0.20, 0.46);
      vec3 crest = vec3(0.32, 0.58, 0.95);
      vec3 col = mix(base, royal, sheen);
      col += crest * pow(max(0.0, sheen), 4.0) * 0.55;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
  'munnar-mist': `
    precision mediump float;
    uniform float u_time;
    uniform vec2 u_res;
    float ridge(float x, float freq, float phase, float amp) {
      return sin(x * freq + phase) * amp + cos(x * freq * 1.7 - phase * 0.5) * (amp * 0.45);
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / u_res.xy;
      float t = u_time * 0.16;
      vec3 sky = mix(vec3(0.04, 0.08, 0.08), vec3(0.11, 0.20, 0.19), uv.y);
      float mist = 0.5 + 0.5 * sin(uv.x * 3.2 - t + sin(uv.y * 5.0 + t * 0.5));
      float r1 = 0.62 + ridge(uv.x, 3.6, t * 0.22, 0.09);
      float r2 = 0.44 + ridge(uv.x, 4.8, -t * 0.18 + 1.4, 0.08);
      float r3 = 0.28 + ridge(uv.x, 6.2, t * 0.14 + 3.1, 0.07);
      vec3 col = sky;
      col = mix(col, vec3(0.07, 0.15, 0.13), smoothstep(r1 + 0.04, r1 - 0.03, uv.y));
      col = mix(col, vec3(0.04, 0.11, 0.09), smoothstep(r2 + 0.03, r2 - 0.02, uv.y));
      col = mix(col, vec3(0.025, 0.065, 0.055), smoothstep(r3 + 0.02, r3 - 0.02, uv.y));
      col += vec3(0.18, 0.30, 0.27) * mist * smoothstep(0.15, 0.85, uv.y) * 0.32;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
  'ocean-swell': `
    precision mediump float;
    uniform float u_time;
    uniform vec2 u_res;
    void main() {
      vec2 uv = gl_FragCoord.xy / u_res.xy;
      float t = u_time * 0.35;
      float swell1 = sin(uv.x * 5.2 + uv.y * 2.2 - t);
      float swell2 = cos(uv.x * 3.1 - uv.y * 4.6 + t * 0.8);
      float crest = smoothstep(-0.2, 0.92, swell1 * 0.55 + swell2 * 0.45);
      vec3 deep = vec3(0.025, 0.042, 0.075);
      vec3 mid = vec3(0.055, 0.13, 0.22);
      vec3 foam = vec3(0.38, 0.62, 0.78);
      vec3 col = mix(deep, mid, crest);
      col += foam * pow(max(0.0, crest), 5.0) * 0.55 * (1.0 - uv.y * 0.4);
      gl_FragColor = vec4(col, 1.0);
    }
  `,
  'obsidian-silk': `
    precision mediump float;
    uniform float u_time;
    uniform vec2 u_res;
    void main() {
      vec2 uv = gl_FragCoord.xy / u_res.xy;
      float t = u_time * 0.22;
      float v = sin(uv.x * 3.0 + t + cos(uv.y * 3.2 - t * 0.5));
      float rim = smoothstep(0.1, 0.95, 0.5 + 0.5 * v);
      vec3 dark = vec3(0.035, 0.039, 0.055);
      vec3 silver = vec3(0.18, 0.20, 0.26);
      vec3 col = mix(dark, silver, pow(rim, 3.0) * 0.65);
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export function ShaderBackdrop({ variant = 'arvo-silk', opacity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl', { antialias: true, preserveDrawingBuffer: false });
    if (!gl) return undefined;

    const fragSrc = FRAGMENT_SHADERS[variant] || FRAGMENT_SHADERS['arvo-silk'];
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_res');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(2, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(2, Math.floor(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    let rafId = 0;
    let inView = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();

    const draw = (now) => {
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced && inView) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !reduced && !rafId) {
          rafId = requestAnimationFrame(draw);
        } else if (!inView && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="stage-backdrop-canvas"
      style={{ opacity }}
      aria-hidden="true"
    />
  );
}

export function EcuOscilloscope() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(10, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(10, Math.floor(canvas.clientHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let rafId = 0;
    let inView = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();

    const channels = [
      { color: 'rgba(251, 191, 36, 0.55)', amp: 24, freq: 0.018, speed: 1.9, yRatio: 0.24 },
      { color: 'rgba(96, 165, 250, 0.65)', amp: 32, freq: 0.012, speed: 1.4, yRatio: 0.38 },
      { color: 'rgba(52, 211, 153, 0.5)', amp: 16, freq: 0.025, speed: 2.3, yRatio: 0.52 },
    ];

    const render = (now) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const t = (now - start) / 1000;

      ctx.fillStyle = '#080A0F';
      ctx.fillRect(0, 0, w, h);

      // Subtle scope grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 56) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Multi-channel ECU telemetry curves
      channels.forEach((ch, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 2;
        const baseY = h * ch.yRatio;
        for (let x = 0; x <= w; x += 4) {
          const y =
            baseY +
            Math.sin(x * ch.freq - t * ch.speed + idx * 1.3) * ch.amp +
            Math.cos(x * (ch.freq * 2.1) + t * 0.9) * (ch.amp * 0.35);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      if (!reduced && inView) {
        rafId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !reduced && !rafId) {
          rafId = requestAnimationFrame(render);
        } else if (!inView && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="stage-backdrop-canvas" aria-hidden="true" />;
}
