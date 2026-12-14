import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

// Exact seeded tiers from Smart-Incentive-Calculator/prisma/seed.ts & calculation rule in src/lib/calc.ts
const SLABS = [
  { id: 't1', label: 'Tier 1', min: 1, max: 3, rate: 1000 },
  { id: 't2', label: 'Tier 2', min: 4, max: 7, rate: 2500 },
  { id: 't3', label: 'Tier 3', min: 8, max: 12, rate: 5000 },
  { id: 't4', label: 'Tier 4', min: 13, max: 20, rate: 8000 },
];

const formatInr = (num) =>
  `Rs. ${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(num)}`;

function evaluatePayout(units) {
  const currentTier = SLABS.find((s) => units >= s.min && units <= s.max) || null;
  const currentIdx = currentTier ? SLABS.indexOf(currentTier) : -1;
  const nextTier =
    currentIdx !== -1 && currentIdx + 1 < SLABS.length
      ? SLABS[currentIdx + 1]
      : currentIdx === -1
      ? SLABS[0]
      : null;

  const rate = currentTier ? currentTier.rate : 0;
  const totalPayout = units * rate; // Exact rule from calc.ts: quantity * rate
  const needed = nextTier ? nextTier.min - units : 0;
  const nextPayoutAtThreshold = nextTier ? nextTier.min * nextTier.rate : totalPayout;
  const jumpGain = nextPayoutAtThreshold - totalPayout;

  return {
    currentTier,
    nextTier,
    rate,
    totalPayout,
    needed,
    nextPayoutAtThreshold,
    jumpGain,
  };
}

export default function SlabPayoutSim() {
  const [units, setUnits] = useState(6);
  const res = evaluatePayout(units);

  const clampUnits = (val) => setUnits(Math.max(0, Math.min(15, val)));

  return (
    <div className="workbench-shell" aria-label="Smart Incentive retroactive slab payout simulator">
      <div className="workbench-topbar">
        <div className="workbench-title-group">
          <span className="workbench-dot" aria-hidden="true" />
          <span className="workbench-title">Retroactive Slab Payout Simulator</span>
        </div>
        <span className="sim-badge">mirrors src/lib/calc.ts</span>
      </div>

      <div className="flighty-body">
        <div className="slab-hero-metrics">
          <div>
            <div className="sim-metric-label">Monthly Units Sold</div>
            <div className="slab-unit-controls">
              <button
                type="button"
                className="icon-btn slab-step-btn"
                onClick={() => clampUnits(units - 1)}
                aria-label="Decrease monthly units sold"
                disabled={units <= 0}
              >
                <Minus size={15} />
              </button>
              <span className="slab-big-num tabular-nums">{units}</span>
              <button
                type="button"
                className="icon-btn slab-step-btn"
                onClick={() => clampUnits(units + 1)}
                aria-label="Increase monthly units sold"
                disabled={units >= 15}
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <div className="slab-payout-box">
            <div className="sim-metric-label">
              {res.currentTier
                ? `${res.currentTier.label} Active (${formatInr(res.rate)} × ${units} units)`
                : 'Below Minimum Threshold'}
            </div>
            <div className="slab-payout-total tabular-nums">{formatInr(res.totalPayout)}</div>
          </div>
        </div>

        <div>
          <div className="sim-pane-head" style={{ marginBottom: 6 }}>
            <label htmlFor="slab-units-range">Slide Monthly Volume (0–15 units)</label>
            <span className="code-mono tabular-nums">{units} / 15 cars</span>
          </div>
          <input
            id="slab-units-range"
            type="range"
            min="0"
            max="15"
            step="1"
            value={units}
            onChange={(e) => clampUnits(Number(e.target.value))}
            className="sim-slider"
          />
        </div>

        <div className="slab-tiers-list" aria-label="Commission slab tiers">
          {SLABS.map((tier) => {
            const isUnlocked = units >= tier.min;
            const isCurrent = res.currentTier?.id === tier.id;
            const span = Math.min(tier.max, 15) - tier.min + 1;
            const filledUnits = Math.max(0, Math.min(units, Math.min(tier.max, 15)) - tier.min + 1);
            const ratio = Math.max(0, Math.min(1, filledUnits / span));

            return (
              <div
                key={tier.id}
                className={`slab-tier-row ${isCurrent ? 'current' : isUnlocked ? 'passed' : ''}`}
              >
                <div className="slab-tier-head">
                  <span>
                    {tier.label} · {tier.min}–{tier.max} cars
                  </span>
                  <span className="tabular-nums">{formatInr(tier.rate)} / car</span>
                </div>
                <div className="slab-track">
                  <div
                    className="slab-fill"
                    style={{ transform: `scaleX(${ratio.toFixed(3)})` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="slab-nudge-card" aria-live="polite">
          {res.nextTier ? (
            <>
              <span className="slab-nudge-label">Next Tier Nudge</span>
              <p>
                Sell <strong className="tabular-nums">{res.needed}</strong> more{' '}
                {res.needed === 1 ? 'unit' : 'units'} to unlock{' '}
                <strong>{res.nextTier.label}</strong> ({formatInr(res.nextTier.rate)}/car
                retroactive): total payout jumps{' '}
                <strong className="tabular-nums">+{formatInr(res.jumpGain)}</strong> to{' '}
                <strong className="tabular-nums">{formatInr(res.nextPayoutAtThreshold)}</strong>.
              </p>
            </>
          ) : (
            <>
              <span className="slab-nudge-label">Highest Slider Tier Active</span>
              <p>
                Every unit is multiplied at <strong className="tabular-nums">Rs. 8,000</strong>/car
                ({formatInr(res.totalPayout)} total). Tier 5 unlocks at 21+ units (Rs. 12,000/car).
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
