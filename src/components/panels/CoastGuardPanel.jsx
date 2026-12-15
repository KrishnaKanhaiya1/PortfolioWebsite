import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'motion/react';
import { Navigation } from 'lucide-react';
import { playSuccess, playTick } from '../../utils/sfx';

function calcRisk({ storm, tide, rain, mangrove }) {
  const v =
    0.3 +
    storm +
    Math.min((tide / 3) * 0.2, 0.2) +
    Math.min((rain / 500) * 0.15, 0.15) -
    Math.min(mangrove / 100, 0.5);
  return Math.round(Math.max(0, Math.min(1, v)) * 100) / 100;
}

export default function CoastGuardPanel() {
  const [bioshield, setBioshield] = useState(false);
  const canvasRef = useRef(null);
  const bioshieldRef = useRef(bioshield);

  useEffect(() => {
    bioshieldRef.current = bioshield;
  }, [bioshield]);

  const score = calcRisk({ storm: 0.3, tide: 2.1, rain: 180, mangrove: bioshield ? 50 : 15 });
  const elevated = score >= 0.4;
  const litTicks = Math.round(score * 20);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let inView = true;
    let angle = 0;
    let surgeRadius = bioshieldRef.current ? 36 : 74;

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

      // Subtle coordinate grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 45) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w * 0.36;
      const cy = h * 0.52;
      const shelterX = w * 0.78;
      const shelterY = h * 0.34;
      const isCalm = bioshieldRef.current;
      const targetR = isCalm ? 34 : 74;
      surgeRadius += (targetR - surgeRadius) * 0.12;

      // Concentric radar rings
      [42, 76, 110].forEach((r) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
        ctx.stroke();
      });

      // Contracting concentric surge heat-ring
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, surgeRadius);
      if (isCalm) {
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.38)');
        grad.addColorStop(0.6, 'rgba(16, 185, 129, 0.12)');
        grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      } else {
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.44)');
        grad.addColorStop(0.6, 'rgba(249, 115, 22, 0.18)');
        grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
      }
      ctx.beginPath();
      ctx.arc(cx, cy, surgeRadius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Rotating sonar sweep sector
      const beamColor = isCalm ? 'rgba(45, 212, 191, 0.24)' : 'rgba(245, 158, 11, 0.22)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 108, angle - 0.38, angle);
      ctx.closePath();
      ctx.fillStyle = beamColor;
      ctx.fill();

      // Dotted Haversine route to Safe Shelter
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(shelterX, shelterY);
      ctx.strokeStyle = '#6EE7B7';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Coastal sensor & shelter pins
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = isCalm ? '#2DD4BF' : '#F59E0B';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(shelterX, shelterY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#6EE7B7';
      ctx.fill();

      ctx.font = '10px "Geist Mono", monospace';
      ctx.fillStyle = '#6EE7B7';
      ctx.fillText('SHELTER', shelterX - 22, shelterY - 10);

      ctx.restore();
    };

    const loop = () => {
      if (inView && !reduced) {
        angle += 0.025;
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

  return (
    <div className="panel-inner panel-coastguard" data-cursor="SCAN">
      <div className="coastguard-grid">
        <div className="sonar-canvas-box">
          <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} aria-label="Kochi coastal sonar sweep" />
          {/* Smooth Curved Coastal Bioshield Barrier Arc (stroke-dashoffset draw) */}
          <svg
            viewBox="0 0 360 270"
            preserveAspectRatio="none"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
            aria-hidden="true"
          >
            {bioshield && (
              <Motion.path
                data-testid="coastguard-bioshield-arc"
                d="M 118 68 C 166 96, 174 182, 120 218"
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ filter: 'drop-shadow(0 0 8px rgba(45, 212, 191, 0.7))' }}
              />
            )}
          </svg>
          <div className="font-mono" style={{ position: 'absolute', top: 10, left: 12, fontSize: 10.5, color: 'rgba(255,255,255,0.68)' }}>
            KOCHI · 10.0°N, 76.22°E
          </div>
          <div className="font-mono" style={{ position: 'absolute', bottom: 10, left: 12, fontSize: 10.5, color: '#6EE7B7' }}>
            1.2 m/s · Haversine Route
          </div>
        </div>

        <div style={{ padding: 20, borderRadius: 16, background: 'rgba(13, 21, 34, 0.86)', border: '1px solid rgba(255,255,255,0.12)', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div>
              <div className="font-mono" style={{ fontSize: 11, fontWeight: 600, color: elevated ? '#F59E0B' : '#2DD4BF' }}>
                {elevated ? 'HIGH RISK · 2.1m TIDE' : 'MODERATE · BIOSHIELD ACTIVE'}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
                <span data-testid="coastguard-score" className="font-mono tabular-nums" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.5rem)', fontWeight: 700, color: '#FFFFFF', lineHeight: 1 }}>
                  {score.toFixed(2)}
                </span>
                <span className="font-mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>/ 1.00</span>
              </div>
            </div>

            <div className="seg-dark" role="group" aria-label="Mangrove buffer toggle" style={{ position: 'relative', zIndex: 10 }}>
              {[
                { id: false, label: '15m Mangrove', testId: 'coastguard-15m' },
                { id: true, label: '50m Bioshield', testId: 'coastguard-50m' },
              ].map((opt) => {
                const active = bioshield === opt.id;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    data-testid={opt.testId}
                    onClick={() => {
                      if (opt.id) playSuccess();
                      else playTick();
                      setBioshield(opt.id);
                    }}
                    className={`seg-dark-btn pressable ${active ? 'active' : ''}`}
                  >
                    {active && (
                      <Motion.span
                        layoutId="coastguard-sonar-pill"
                        className="seg-dark-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="coastguard-led-bar"
            className="led-meter"
            role="img"
            aria-label={`${litTicks} of 20 severity LEDs lit`}
          >
            {Array.from({ length: 20 }, (_, i) => {
              const lit = i < litTicks;
              return (
                <span
                  key={i}
                  data-lit={lit ? 'true' : 'false'}
                  className={`led-cell ${lit ? (elevated ? 'lit-high' : 'lit-mod') : ''}`}
                  style={{ transitionDelay: `${i * 22}ms` }}
                />
              );
            })}
          </div>

          <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--ink-2)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Navigation size={12} color="#10B981" aria-hidden="true" />
              Nearest Shelter · 420m
            </span>
            <span className="font-mono" style={{ color: elevated ? '#FBBF24' : '#6EE7B7' }}>
              {elevated ? '+5m surge delay' : 'Clear path'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
