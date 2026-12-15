import { useEffect, useRef } from 'react';

export default function HeroVectorField({ containerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = containerRef?.current;
    if (!canvas || !host) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const SPACING = 52;
    const RADIUS = 220;
    const RIPPLE_MAX = 380;

    let ticks = [];
    let w = 0;
    let h = 0;
    let rafId = 0;
    let inView = true;

    const pointer = { x: -9999, y: -9999, active: false };
    const ripples = [];

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (w === 0 || h === 0) return;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(w / SPACING) + 1;
      const rows = Math.ceil(h / SPACING) + 1;
      const offsetX = (w - (cols - 1) * SPACING) * 0.5;
      const offsetY = (h - (rows - 1) * SPACING) * 0.5;

      const nextTicks = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          nextTicks.push({
            x: offsetX + c * SPACING,
            y: offsetY + r * SPACING,
            angle: 0,
            alpha: 0.1,
            len: 12,
          });
        }
      }
      ticks = nextTicks;
    };

    const shortestAngleDiff = (from, to) => {
      let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      return diff;
    };

    const step = () => {
      if (!inView) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, w, h);

      // Advance wave ripples (radius 0 -> 380px)
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        ripples[i].r += 11;
        ripples[i].strength *= 0.96;
        if (ripples[i].r > RIPPLE_MAX) ripples.splice(i, 1);
      }

      ctx.lineCap = 'round';
      ctx.lineWidth = 1.2;

      for (let i = 0; i < ticks.length; i += 1) {
        const tk = ticks[i];
        let targetAngle = 0;
        let targetAlpha = 0.1;
        let targetLen = 12;

        if (pointer.active) {
          const dx = pointer.x - tk.x;
          const dy = pointer.y - tk.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS) {
            const falloff = 1 - dist / RADIUS;
            const eased = falloff * falloff;
            targetAngle = Math.atan2(dy, dx);
            targetAlpha = 0.1 + eased * 0.45;
            targetLen = 12 + eased * 8;
          }
        }

        // Apply expanding water-like click ripples
        for (let k = 0; k < ripples.length; k += 1) {
          const rp = ripples[k];
          const rdx = tk.x - rp.x;
          const rdy = tk.y - rp.y;
          const dist = Math.hypot(rdx, rdy);
          const band = Math.abs(dist - rp.r);
          if (band < 42) {
            const wave = (1 - band / 42) * rp.strength;
            targetAngle = Math.atan2(rdy, rdx) + wave * 0.8;
            targetAlpha = Math.min(0.65, targetAlpha + wave * 0.42);
            targetLen = Math.min(22, targetLen + wave * 8);
          }
        }

        tk.angle += shortestAngleDiff(tk.angle, targetAngle) * 0.18;
        tk.alpha += (targetAlpha - tk.alpha) * 0.16;
        tk.len += (targetLen - tk.len) * 0.16;

        const half = tk.len * 0.5;
        const cos = Math.cos(tk.angle);
        const sin = Math.sin(tk.angle);

        ctx.strokeStyle = `rgba(165, 180, 252, ${tk.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(tk.x - cos * half, tk.y - sin * half);
        ctx.lineTo(tk.x + cos * half, tk.y + sin * half);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(step);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 4,
        strength: 1,
      });
    };

    buildGrid();
    const obs = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !rafId) rafId = requestAnimationFrame(step);
      },
      { threshold: 0.02 }
    );
    obs.observe(canvas);

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);
    host.addEventListener('click', onClick, { passive: true });
    window.addEventListener('resize', buildGrid);

    rafId = requestAnimationFrame(step);

    return () => {
      obs.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      host.removeEventListener('click', onClick);
      window.removeEventListener('resize', buildGrid);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hero-vector-canvas"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
