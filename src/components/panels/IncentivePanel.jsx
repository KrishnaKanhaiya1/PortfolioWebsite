import { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { playSuccess, playTick } from '../../utils/sfx';

const SLABS = [
  { id: 1, label: '1–3', shortRate: '₹1k', min: 1, max: 3, rate: 1000, pct: '28%' },
  { id: 2, label: '4–7', shortRate: '₹2.5k', min: 4, max: 7, rate: 2500, pct: '50%' },
  { id: 3, label: '8–12', shortRate: '₹5k', min: 8, max: 12, rate: 5000, pct: '74%' },
  { id: 4, label: '13–15', shortRate: '₹8k', min: 13, max: 15, rate: 8000, pct: '100%' },
];

const SPARKS = [
  { dx: -34, dy: -38, color: '#A5B4FC' },
  { dx: -20, dy: -52, color: '#34D399' },
  { dx: -6, dy: -60, color: '#818CF8' },
  { dx: 8, dy: -56, color: '#FFFFFF' },
  { dx: 22, dy: -48, color: '#34D399' },
  { dx: 34, dy: -36, color: '#A5B4FC' },
  { dx: -26, dy: -22, color: '#818CF8' },
  { dx: 28, dy: -24, color: '#6EE7B7' },
];

export default function IncentivePanel() {
  const [units, setUnits] = useState(7);
  const [burstKey, setBurstKey] = useState(0);

  const getSlab = (u) => SLABS.find((s) => u >= s.min && u <= s.max) || SLABS[SLABS.length - 1];
  const currentSlab = getSlab(units);
  const payout = units * currentSlab.rate;
  const nextSlab = SLABS.find((s) => s.min > units);
  const remaining = nextSlab ? nextSlab.min - units : 0;
  const jump = nextSlab ? nextSlab.min * nextSlab.rate - payout : 0;
  const trackFill = `${((units - 1) / 14) * 100}%`;

  const applyUnits = (nextRaw) => {
    const clamped = Math.max(1, Math.min(15, nextRaw));
    if (clamped === units) return;
    const prevSlab = getSlab(units);
    const nextS = getSlab(clamped);
    setUnits(clamped);
    if (prevSlab.id !== nextS.id) {
      setBurstKey((k) => k + 1);
      playSuccess();
    } else {
      playTick();
    }
  };

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleCardPointerLeave = (e) => {
    e.currentTarget.style.setProperty('--mx', '-999px');
    e.currentTarget.style.setProperty('--my', '-999px');
  };

  return (
    <div className="panel-inner panel-incentive" data-cursor="SLIDE">
      <div
        className="incentive-dark-card specular-card"
        data-testid="incentive-dark-card"
        onPointerMove={handleCardPointerMove}
        onPointerLeave={handleCardPointerLeave}
      >
        <div className="incentive-split">
          {/* Left Column: Live Payout & Controls */}
          <div style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#818CF8', fontWeight: 500 }}>
                RETROACTIVE COMMISSION ENGINE
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: 11,
                  padding: '3px 10px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: '#CBD5E1',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                }}
              >
                Product Concept
              </span>
            </div>

            <div>
              <Motion.div
                key={payout}
                initial={{ opacity: 0.72, y: 3, scale: burstKey > 0 ? 1.03 : 1 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.18 }}
                data-testid="incentive-payout"
                className="font-mono tabular-nums"
                style={{
                  fontSize: 'clamp(2.6rem, 4.4vw, 3.8rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.02,
                  color: '#FFFFFF',
                }}
              >
                ₹{payout.toLocaleString('en-IN')}
              </Motion.div>
              <div style={{ fontSize: 13.5, color: '#9DA3B4', marginTop: 6 }}>
                Active Tier: {currentSlab.label} Cars · ₹{currentSlab.rate.toLocaleString('en-IN')} / car applied retroactively
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative', zIndex: 10 }}>
              <button
                type="button"
                onClick={() => applyUnits(units - 1)}
                aria-label="Decrease units"
                className="incentive-glass-btn pressable"
              >
                <Minus size={14} />
              </button>

              <input
                type="range"
                min={1}
                max={15}
                value={units}
                onChange={(e) => applyUnits(Number(e.target.value))}
                aria-label="Monthly units sold"
                className="incentive-range"
                style={{
                  background: `linear-gradient(to right, #818CF8 0%, #818CF8 ${trackFill}, rgba(255, 255, 255, 0.14) ${trackFill}, rgba(255, 255, 255, 0.14) 100%)`,
                }}
              />

              <button
                type="button"
                onClick={() => applyUnits(units + 1)}
                aria-label="Increase units"
                data-testid="incentive-plus"
                className="incentive-glass-btn pressable"
              >
                <Plus size={14} />
              </button>

              <span className="font-mono tabular-nums" style={{ fontSize: 12.5, fontWeight: 600, color: '#FFFFFF', minWidth: 56, textAlign: 'right' }}>
                {units} cars
              </span>
            </div>

            <Motion.div
              key={`jump-${burstKey}`}
              initial={burstKey > 0 ? { boxShadow: '0 0 26px rgba(16, 185, 129, 0.45)', backgroundColor: 'rgba(16, 185, 129, 0.24)' } : false}
              animate={{ boxShadow: '0 0 0px rgba(16, 185, 129, 0)', backgroundColor: 'rgba(16, 185, 129, 0.12)' }}
              transition={{ duration: 0.28 }}
              style={{
                border: '1px solid rgba(16, 185, 129, 0.30)',
                color: '#6EE7B7',
                borderRadius: 12,
                padding: '12px 14px',
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              {nextSlab
                ? `+${remaining} ${remaining === 1 ? 'sale' : 'sales'} unlocks ₹${nextSlab.rate.toLocaleString('en-IN')}/car retroactively (+₹${jump.toLocaleString('en-IN')} instant jump)`
                : 'Top tier unlocked — ₹8,000/car applied across all monthly units.'}
            </Motion.div>
          </div>

          {/* Right Column: 4 Sculpted Translucent Glass Pillars with 8-Particle Burst */}
          <div className="incentive-chart-well">
            {SLABS.map((slab) => {
              const active = slab.id === currentSlab.id;
              return (
                <button
                  key={slab.id}
                  type="button"
                  onClick={() => applyUnits(slab.min)}
                  className="pillar-col pressable"
                  data-testid={`incentive-pillar-${slab.id}`}
                  style={{ position: 'relative', zIndex: 10 }}
                >
                  <div className="pillar-track" style={{ position: 'relative', overflow: 'visible' }}>
                    {active && burstKey > 0 && (
                      <div
                        key={burstKey}
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: '50%',
                          bottom: slab.pct,
                          width: 0,
                          height: 0,
                          pointerEvents: 'none',
                          zIndex: 5,
                        }}
                      >
                        {SPARKS.map((sp, i) => (
                          <Motion.span
                            key={i}
                            initial={{ x: 0, y: 0, opacity: 1, scale: 1.1 }}
                            animate={{ x: sp.dx, y: sp.dy, opacity: 0, scale: 0.3 }}
                            transition={{ duration: 0.45, ease: 'easeOut' }}
                            style={{
                              position: 'absolute',
                              width: 5,
                              height: 5,
                              borderRadius: 999,
                              background: sp.color,
                              boxShadow: `0 0 8px ${sp.color}`,
                            }}
                          />
                        ))}
                      </div>
                    )}

                    <div
                      className={`pillar-glass ${active ? 'is-active' : ''}`}
                      data-testid={`incentive-pillar-bar-${slab.id}`}
                      style={{ height: slab.pct }}
                    >
                      <span
                        className="font-mono tabular-nums"
                        style={{ fontSize: 11, fontWeight: 600, color: active ? '#FFFFFF' : '#E2E8F0' }}
                      >
                        {slab.shortRate}
                      </span>
                    </div>
                  </div>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: 10.5,
                      fontWeight: active ? 600 : 500,
                      color: active ? '#FFFFFF' : '#CBD5E1',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {slab.label} · {slab.shortRate}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
