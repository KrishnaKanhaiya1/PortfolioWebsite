import { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';

const SLABS = [
  { id: 1, label: '1–3', shortRate: '₹1k', min: 1, max: 3, rate: 1000, pct: '28%' },
  { id: 2, label: '4–7', shortRate: '₹2.5k', min: 4, max: 7, rate: 2500, pct: '50%' },
  { id: 3, label: '8–12', shortRate: '₹5k', min: 8, max: 12, rate: 5000, pct: '74%' },
  { id: 4, label: '13–15', shortRate: '₹8k', min: 13, max: 15, rate: 8000, pct: '100%' },
];

export default function IncentivePanel() {
  const [units, setUnits] = useState(7);

  const currentSlab = SLABS.find((s) => units >= s.min && units <= s.max) || SLABS[SLABS.length - 1];
  const payout = units * currentSlab.rate;
  const nextSlab = SLABS.find((s) => s.min > units);
  const remaining = nextSlab ? nextSlab.min - units : 0;
  const jump = nextSlab ? nextSlab.min * nextSlab.rate - payout : 0;
  const trackFill = `${((units - 1) / 14) * 100}%`;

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
                initial={{ opacity: 0.72, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16 }}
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

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                onClick={() => setUnits((u) => Math.max(1, u - 1))}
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
                onChange={(e) => setUnits(Number(e.target.value))}
                aria-label="Monthly units sold"
                className="incentive-range"
                style={{
                  background: `linear-gradient(to right, #818CF8 0%, #818CF8 ${trackFill}, rgba(255, 255, 255, 0.14) ${trackFill}, rgba(255, 255, 255, 0.14) 100%)`,
                }}
              />

              <button
                type="button"
                onClick={() => setUnits((u) => Math.min(15, u + 1))}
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

            <div
              style={{
                background: 'rgba(16, 185, 129, 0.12)',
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
            </div>
          </div>

          {/* Right Column: 4 Sculpted Translucent Glass Pillars */}
          <div className="incentive-chart-well">
            {SLABS.map((slab) => {
              const active = slab.id === currentSlab.id;
              return (
                <button
                  key={slab.id}
                  type="button"
                  onClick={() => setUnits(slab.min)}
                  className="pillar-col pressable"
                  data-testid={`incentive-pillar-${slab.id}`}
                >
                  <div className="pillar-track">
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
