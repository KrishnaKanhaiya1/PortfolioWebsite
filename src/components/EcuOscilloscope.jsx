import { useEffect, useRef } from 'react';

export default function EcuOscilloscope() {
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
      { color: 'rgba(251, 191, 36, 0.58)', amp: 24, freq: 0.018, speed: 1.9, yRatio: 0.22 },
      { color: 'rgba(96, 165, 250, 0.68)', amp: 30, freq: 0.012, speed: 1.4, yRatio: 0.36 },
      { color: 'rgba(52, 211, 153, 0.54)', amp: 16, freq: 0.025, speed: 2.3, yRatio: 0.5 },
    ];

    const render = (now) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const t = (now - start) / 1000;

      ctx.fillStyle = '#080A0F';
      ctx.fillRect(0, 0, w, h);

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
