import { useEffect, useRef, useState } from 'react';

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform vec3 u_base;
uniform vec3 u_mid;
uniform vec3 u_accent;
uniform float u_energy;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);
  vec2 m = (u_mouse - 0.5) * vec2(u_res.x / min(u_res.x, u_res.y), 1.0);
  float distM = length(p - m);
  vec2 push = normalize(p - m + 0.0001) * exp(-distM * 2.6) * 0.18;
  float t = u_time * 0.14;
  vec2 q = vec2(fbm(p * 1.45 + push + vec2(t, t * 0.6)), fbm(p * 1.45 + vec2(-t * 0.7, t * 0.9) + 5.2));
  vec2 r = vec2(fbm(p * 1.85 + 2.4 * q + vec2(1.7, 9.2) + t * 0.45), fbm(p * 1.85 + 2.4 * q + vec2(8.3, 2.8) - t * 0.35));
  float f = fbm(p * 1.7 + 2.2 * r);
  float fDx = fbm((p + vec2(0.012, 0.0)) * 1.7 + 2.2 * r);
  float fDy = fbm((p + vec2(0.0, 0.012)) * 1.7 + 2.2 * r);
  vec3 norm = normalize(vec3((f - fDx) * 14.0, (f - fDy) * 14.0, 1.0));
  vec3 lightDir = normalize(vec3(m.x * 1.4, m.y * 1.4, 0.75));
  float spec = pow(max(dot(norm, lightDir), 0.0), 14.0);
  vec3 col = mix(u_base, u_mid, smoothstep(0.18, 0.78, f));
  col = mix(col, u_accent, smoothstep(0.45, 0.95, length(q)) * 0.52);
  col += u_accent * spec * (0.42 + u_energy * 0.25);
  col += vec3(0.95, 0.97, 1.0) * pow(spec, 2.5) * 0.22;
  float vig = 1.0 - smoothstep(0.45, 1.42, length(p));
  col *= (0.35 + 0.65 * vig);
  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.018;
  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToVec3(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
}

const WORLD_PALETTES = {
  hero: { base: hexToVec3('#040508'), mid: hexToVec3('#10172B'), accent: hexToVec3('#5B7CFF'), cssAccent: '#5B7CFF' },
  arvo: { base: hexToVec3('#04060C'), mid: hexToVec3('#0E1F42'), accent: hexToVec3('#3B82F6'), cssAccent: '#3B82F6' },
  smarttour: { base: hexToVec3('#030A08'), mid: hexToVec3('#0A2920'), accent: hexToVec3('#10B981'), cssAccent: '#10B981' },
  incentive: { base: hexToVec3('#06050F'), mid: hexToVec3('#1B1645'), accent: hexToVec3('#818CF8'), cssAccent: '#818CF8' },
  coastguard: { base: hexToVec3('#03090F'), mid: hexToVec3('#0A2538'), accent: hexToVec3('#38BDF8'), cssAccent: '#38BDF8' },
  ecu: { base: hexToVec3('#090704'), mid: hexToVec3('#2A1B0A'), accent: hexToVec3('#F59E0B'), cssAccent: '#F59E0B' },
  experience: { base: hexToVec3('#050608'), mid: hexToVec3('#141720'), accent: hexToVec3('#94A3B8'), cssAccent: '#94A3B8' },
  footer: { base: hexToVec3('#040508'), mid: hexToVec3('#10172B'), accent: hexToVec3('#5B7CFF'), cssAccent: '#5B7CFF' },
};

function compileShader(gl, type, source) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export default function LiquidSilkCanvas({ activeWorld = 'hero', paused = false }) {
  const canvasRef = useRef(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  const targetPaletteRef = useRef(WORLD_PALETTES.hero);
  const targetEnergyRef = useRef(0);
  const pausedRef = useRef(paused);

  useEffect(() => {
    targetPaletteRef.current = WORLD_PALETTES[activeWorld] || WORLD_PALETTES.hero;
    targetEnergyRef.current = 0.85;
  }, [activeWorld]);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) window.dispatchEvent(new Event('silk-resume'));
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }) ||
      canvas.getContext('experimental-webgl');

    const triggerFallback = () => requestAnimationFrame(() => setFallbackMode(true));

    if (!gl) {
      triggerFallback();
      return undefined;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      triggerFallback();
      return undefined;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      triggerFallback();
      return undefined;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uBase = gl.getUniformLocation(prog, 'u_base');
    const uMid = gl.getUniformLocation(prog, 'u_mid');
    const uAccent = gl.getUniformLocation(prog, 'u_accent');
    const uEnergy = gl.getUniformLocation(prog, 'u_energy');

    const curBase = [...targetPaletteRef.current.base];
    const curMid = [...targetPaletteRef.current.mid];
    const curAccent = [...targetPaletteRef.current.accent];
    const curMouse = [0.5, 0.5];
    const targetMouse = [0.5, 0.5];
    let curEnergy = 0;

    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
    const isSoftwareGl = /swiftshader|llvmpipe|software/i.test(rendererStr);

    const resize = () => {
      const dpr = isSoftwareGl ? 0.55 : Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startMs = performance.now();

    const renderFrame = (now) => {
      const tgt = targetPaletteRef.current;
      for (let i = 0; i < 3; i += 1) {
        curBase[i] += (tgt.base[i] - curBase[i]) * 0.04;
        curMid[i] += (tgt.mid[i] - curMid[i]) * 0.04;
        curAccent[i] += (tgt.accent[i] - curAccent[i]) * 0.04;
      }
      curMouse[0] += (targetMouse[0] - curMouse[0]) * 0.06;
      curMouse[1] += (targetMouse[1] - curMouse[1]) * 0.06;
      curEnergy += (targetEnergyRef.current - curEnergy) * 0.06;
      targetEnergyRef.current *= 0.94;

      const tSec = reduced ? 1.2 : (now - startMs) * 0.001;

      gl.uniform1f(uTime, tSec);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, curMouse[0], curMouse[1]);
      gl.uniform3fv(uBase, curBase);
      gl.uniform3fv(uMid, curMid);
      gl.uniform3fv(uAccent, curAccent);
      gl.uniform1f(uEnergy, curEnergy);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!document.hidden && !reduced && !pausedRef.current) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e) => {
      targetMouse[0] = Math.max(0, Math.min(1, e.clientX / Math.max(1, window.innerWidth)));
      targetMouse[1] = Math.max(0, Math.min(1, 1 - e.clientY / Math.max(1, window.innerHeight)));
    };
    const onPointerDown = () => {
      targetEnergyRef.current = Math.min(1.4, targetEnergyRef.current + 0.9);
    };
    const onResumeLoop = () => {
      if (!document.hidden && !reduced && !pausedRef.current && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    const onVisibilityChange = () => {
      if (!document.hidden && !reduced && !pausedRef.current && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      } else if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    const onContextLost = (e) => {
      e.preventDefault();
      if (rafId) cancelAnimationFrame(rafId);
      triggerFallback();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('silk-resume', onResumeLoop);
    document.addEventListener('visibilitychange', onVisibilityChange);
    canvas.addEventListener('webglcontextlost', onContextLost);

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('silk-resume', onResumeLoop);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const palette = WORLD_PALETTES[activeWorld] || WORLD_PALETTES.hero;

  if (fallbackMode) {
    return (
      <div
        data-testid="liquid-silk-fallback"
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          background: `radial-gradient(ellipse 75% 65% at 50% 42%, ${palette.cssAccent}2e 0%, #040508 74%)`,
          transition: 'background 650ms ease',
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      data-testid="liquid-silk-canvas"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
