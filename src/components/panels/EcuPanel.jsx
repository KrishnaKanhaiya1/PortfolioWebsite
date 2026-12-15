import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'motion/react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { playSuccess, playTick } from '../../utils/sfx';

const PACKET = [
  { hex: 'AA', chunk: 1 },
  { hex: '55', chunk: 1 },
  { hex: '0B', chunk: 1 },
  { hex: '18', chunk: 1 },
  { hex: '00', chunk: 1 },
  { hex: '58', chunk: 2 },
  { hex: '00', chunk: 2 },
  { hex: '8A', chunk: 2 },
  { hex: '01', chunk: 2 },
  { hex: '00', chunk: 2 },
  { hex: '42', chunk: 2 },
  { hex: '00', chunk: 3 },
  { hex: '00', chunk: 3 },
  { hex: '04', chunk: 3 },
  { hex: '43', chunk: 3 },
  { hex: '3A', chunk: 3 },
];

const TONE = {
  1: { border: 'rgba(245, 158, 11, 0.72)', bg: 'rgba(245, 158, 11, 0.14)', text: '#FCD34D' },
  2: { border: 'rgba(99, 140, 255, 0.72)', bg: 'rgba(99, 140, 255, 0.14)', text: '#93B4FF' },
  3: { border: 'rgba(16, 185, 129, 0.72)', bg: 'rgba(16, 185, 129, 0.14)', text: '#6EE7B7' },
};

export default function EcuPanel() {
  const [phase, setPhase] = useState(3);
  const canvasRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let inView = true;
    let t = 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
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

      const traces = [
        { color: 'rgba(245, 158, 11, 0.55)', amp: 24, freq: 0.018, spd: 1.8, y: 0.22 },
        { color: 'rgba(99, 140, 255, 0.65)', amp: 28, freq: 0.013, spd: 1.3, y: 0.45 },
        { color: 'rgba(16, 185, 129, 0.55)', amp: 16, freq: 0.025, spd: 2.2, y: 0.72 },
      ];

      traces.forEach((tr, idx) => {
        ctx.beginPath();
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 2;
        const baseY = h * tr.y;
        for (let x = 0; x <= w; x += 4) {
          const y = baseY + Math.sin(x * tr.freq - t * tr.spd + idx) * tr.amp + Math.cos(x * tr.freq * 2.1 + t) * (tr.amp * 0.3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      ctx.restore();
    };

    const loop = () => {
      if (inView && !reduced) {
        t += 0.028;
        draw();
        rafId = requestAnimationFrame(loop);
      }
    };

    draw();
    const obs = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !reduced && !rafId) rafId = requestAnimationFrame(loop);
        else if (!inView && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(canvas);
    const onResize = () => draw();
    window.addEventListener('resize', onResize);

    return () => {
      obs.disconnect();
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const replay = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    playTick();
    setPhase(0);
    timersRef.current.push(
      setTimeout(() => setPhase(1), 110),
      setTimeout(() => setPhase(2), 300),
      setTimeout(() => {
        setPhase(3);
        playSuccess();
      }, 490)
    );
  };

  const verified = phase === 3;

  return (
    <div className="panel-inner panel-ecu" data-cursor="DECODE">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      />

      <div className="ecu-glass-hud" style={{ position: 'relative' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={14} color={verified ? '#10B981' : '#6C7284'} aria-hidden="true" />
              <Motion.span
                key={verified ? 'ok' : `p-${phase}`}
                initial={verified ? { scale: 1.08, filter: 'brightness(1.4)' } : false}
                animate={{ scale: 1, filter: 'brightness(1)' }}
                transition={{ duration: 0.25 }}
                data-testid="ecu-xor-status"
                className="font-mono"
                style={{ fontSize: 12, fontWeight: 600, color: verified ? '#6EE7B7' : '#FCD34D' }}
              >
                {verified ? 'XOR 0x3A VERIFIED' : `CHUNK ${phase}/3...`}
              </Motion.span>
            </span>

            <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink-2)', display: 'inline-flex', gap: 10 }}>
              <span style={{ color: '#FBBF24' }}>● RPM</span>
              <span style={{ color: '#93B4FF' }}>● COOLANT</span>
              <span style={{ color: '#6EE7B7' }}>● VOLT</span>
            </span>
          </div>

          <button
            type="button"
            onClick={replay}
            data-testid="ecu-replay-btn"
            className="btn-luminous pressable"
            style={{ height: 34, padding: '0 14px', fontSize: 12, position: 'relative', zIndex: 10 }}
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>Replay Split Stream</span>
          </button>
        </div>

        {/* 3 Signal-to-Packet Injection Beams */}
        <div className="ecu-beam-row" aria-hidden="true">
          {[
            { chunk: 1, span: 'beam-c1', color: '#F59E0B' },
            { chunk: 2, span: 'beam-c2', color: '#638CFF' },
            { chunk: 3, span: 'beam-c3', color: '#10B981' },
          ].map((beam) => {
            const active = phase === beam.chunk;
            return (
              <div key={beam.chunk} className={`ecu-beam-slot ${beam.span}`}>
                {active && (
                  <Motion.div
                    initial={{ scaleY: 0, opacity: 0.95 }}
                    animate={{ scaleY: 1, opacity: 0.35 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    style={{
                      width: 2,
                      height: '100%',
                      margin: '0 auto',
                      transformOrigin: 'top center',
                      background: `linear-gradient(180deg, transparent, ${beam.color})`,
                      boxShadow: `0 0 12px ${beam.color}`,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="ecu-hex-grid">
          {PACKET.map((b, idx) => {
            const arrived = b.chunk <= phase;
            const tone = TONE[b.chunk];
            return (
              <div
                key={idx}
                style={{
                  padding: '6px 2px',
                  borderRadius: 7,
                  textAlign: 'center',
                  background: arrived ? tone.bg : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${arrived ? tone.border : 'rgba(255,255,255,0.1)'}`,
                  opacity: arrived ? 1 : 0.35,
                  transition: 'opacity 180ms ease',
                }}
              >
                <div className="font-mono" style={{ fontSize: 11.5, fontWeight: 500, color: '#FFFFFF' }}>{b.hex}</div>
                <div className="font-mono" style={{ fontSize: 9, color: arrived ? tone.text : 'var(--ink-3)' }}>C{b.chunk}</div>
              </div>
            );
          })}
        </div>

        <div className="font-mono" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontSize: 11, color: 'var(--ink-2)' }}>
          <span>C1 [0..4] · C2 [5..10] · C3 [11..15]</span>
          <span>50k pkts · 8 threads · TSan clean</span>
        </div>
      </div>
    </div>
  );
}
