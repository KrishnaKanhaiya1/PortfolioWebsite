import { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { SWISS_SPRING } from '../../data/editorial';

const SLABS = [
  { id: 's1', range: '1–3', min: 1, max: 3, rate: 1000, rateLabel: '₹1k', heightPct: 18 },
  { id: 's2', range: '4–7', min: 4, max: 7, rate: 2500, rateLabel: '₹2.5k', heightPct: 36 },
  { id: 's3', range: '8–12', min: 8, max: 12, rate: 5000, rateLabel: '₹5k', heightPct: 64 },
  { id: 's4', range: '13–15', min: 13, max: 15, rate: 8000, rateLabel: '₹8k', heightPct: 100 },
];

export default function IncentiveInstrument() {
  const [units, setUnits] = useState(7);

  const activeIndex = SLABS.findIndex((s) => units >= s.min && units <= s.max);
  const currentTier = activeIndex >= 0 ? SLABS[activeIndex] : null;
  const totalIncentive = units * (currentTier ? currentTier.rate : 0);

  const nextSlab =
    activeIndex === -1
      ? SLABS[0]
      : activeIndex < SLABS.length - 1
        ? SLABS[activeIndex + 1]
        : null;

  const unitsToNext = nextSlab ? nextSlab.min - units : 0;
  const nextJump = nextSlab ? nextSlab.min * nextSlab.rate - totalIncentive : 0;

  const sliderProgress = `${(units / 15) * 100}%`;

  return (
    <div className="inst-light" style={{ padding: 20 }} data-testid="instrument-incentive">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-1)' }}>
          Monthly Dealership Payout
        </span>
        <span
          className="inst-pill"
          style={{
            background: 'var(--bg-surface-sub)',
            color: 'var(--ink-2)',
            border: '1px solid var(--hairline)',
          }}
        >
          Product Concept · Seeded Rules
        </span>
      </div>

      <div style={{ marginTop: 14 }}>
        <div
          data-testid="incentive-total"
          className="mono"
          style={{
            fontSize: 'clamp(2rem, 3.2vw, 2.55rem)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            color: 'var(--ink-1)',
          }}
        >
          ₹{totalIncentive.toLocaleString('en-IN')}
        </div>
        <div className="mono" style={{ marginTop: 6, fontSize: 12, color: 'var(--ink-2)' }}>
          {currentTier
            ? `${currentTier.range} Cars · ₹${currentTier.rate.toLocaleString('en-IN')} / car retroactive`
            : '0 Cars · ₹0 / car (deliver 1 unit to activate)'}
        </div>
      </div>

      <div className="slab-ledger" style={{ marginTop: 16 }}>
        <div className="slab-bars">
          {SLABS.map((slab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={slab.id} className="slab-col">
                <span
                  className="mono"
                  style={{
                    fontSize: 10.5,
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--ink-1)' : 'var(--ink-3)',
                  }}
                >
                  {slab.rateLabel}
                </span>
                <Motion.div
                  className={`slab-bar ${isActive ? 'is-active' : ''}`}
                  initial={false}
                  animate={{ height: `${slab.heightPct}%` }}
                  transition={SWISS_SPRING}
                  style={{
                    background: isActive ? 'var(--ink-1)' : 'rgba(19, 19, 18, 0.14)',
                  }}
                />
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 10,
            paddingTop: 8,
            textAlign: 'center',
          }}
        >
          {SLABS.map((slab, idx) => (
            <span
              key={slab.id}
              className="mono"
              style={{
                fontSize: 11,
                fontWeight: idx === activeIndex ? 600 : 400,
                color: idx === activeIndex ? 'var(--ink-1)' : 'var(--ink-3)',
              }}
            >
              {slab.range}
            </span>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--ink-2)' }}>Vehicles Delivered</div>
            <div className="mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-1)' }} data-testid="incentive-units">
              {units} {units === 1 ? 'unit' : 'units'}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="stepper-btn"
              onClick={() => setUnits((u) => Math.max(0, u - 1))}
              disabled={units <= 0}
              aria-label="Decrease units"
              data-testid="incentive-minus"
            >
              −
            </button>
            <button
              type="button"
              className="stepper-btn"
              onClick={() => setUnits((u) => Math.min(15, u + 1))}
              disabled={units >= 15}
              aria-label="Increase units"
              data-testid="incentive-plus"
            >
              +
            </button>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={15}
          step={1}
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          aria-label="Vehicles delivered"
          className="incentive-slider"
          style={{
            marginTop: 12,
            background: `linear-gradient(to right, var(--ink-1) 0%, var(--ink-1) ${sliderProgress}, rgba(19, 19, 18, 0.14) ${sliderProgress}, rgba(19, 19, 18, 0.14) 100%)`,
          }}
        />
      </div>

      <div
        data-testid="incentive-callout"
        style={{
          marginTop: 14,
          padding: '10px 12px',
          borderRadius: 8,
          background: 'var(--emerald-bg)',
          border: '1px solid rgba(6, 95, 70, 0.15)',
          color: 'var(--emerald-ink)',
          fontSize: 12,
          fontWeight: 500,
        }}
      >
        {nextSlab
          ? `+${unitsToNext} ${unitsToNext === 1 ? 'unit' : 'units'} unlocks ₹${nextSlab.rate.toLocaleString('en-IN')}/car retroactively (+₹${nextJump.toLocaleString('en-IN')} jump)`
          : `Top bracket active · ₹8,000/car applied across all ${units} units`}
      </div>
    </div>
  );
}
