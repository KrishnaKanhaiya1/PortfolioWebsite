import { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';

const SLABS = [
  { id: 1, label: '1–3', min: 1, max: 3, rate: 1000, h: 36 },
  { id: 2, label: '4–7', min: 4, max: 7, rate: 2500, h: 60 },
  { id: 3, label: '8–12', min: 8, max: 12, rate: 5000, h: 90 },
  { id: 4, label: '13–15', min: 13, max: 15, rate: 8000, h: 120 },
];

export default function IncentivePanel() {
  const [units, setUnits] = useState(7);

  const currentSlab = SLABS.find((s) => units >= s.min && units <= s.max) || SLABS[SLABS.length - 1];
  const payout = units * currentSlab.rate;
  const nextSlab = SLABS.find((s) => s.min > units);
  const remaining = nextSlab ? nextSlab.min - units : 0;
  const jump = nextSlab ? nextSlab.min * nextSlab.rate - payout : 0;
  const trackFill = `${((units - 1) / 14) * 100}%`;

  return (
    <div className="panel-inner panel-incentive" data-cursor="SLIDE">
      <div className="incentive-white-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: '#101114' }}>Monthly Dealership Payout</span>
          <span className="font-mono" style={{ fontSize: 11, padding: '3px 10px', borderRadius: 999, background: '#F3F2EC', color: '#4A4D56', border: '1px solid rgba(16,17,20,0.08)' }}>
            Product Concept
          </span>
        </div>

        <div>
          <div data-testid="incentive-payout" className="font-mono tabular-nums" style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.05, color: '#101114' }}>
            ₹{payout.toLocaleString('en-IN')}
          </div>
          <div style={{ fontSize: 13, color: '#4A4D56', marginTop: 4 }}>
            {currentSlab.label} Cars · ₹{currentSlab.rate.toLocaleString('en-IN')} / car retroactive
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', alignItems: 'end', gap: 12, height: 132, paddingTop: 8 }}>
          {SLABS.map((slab) => {
            const active = slab.id === currentSlab.id;
            return (
              <button
                key={slab.id}
                type="button"
                onClick={() => setUnits(slab.min)}
                className="pressable"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%', gap: 6 }}
              >
                <Motion.div
                  animate={{ height: active ? slab.h + 8 : slab.h }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  style={{
                    width: '100%',
                    borderRadius: '10px 10px 6px 6px',
                    background: active ? 'linear-gradient(180deg, #638CFF 0%, #2546F5 100%)' : '#E5E7F0',
                    boxShadow: active ? '0 10px 24px -6px rgba(37, 70, 245, 0.36)' : 'none',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    paddingBottom: 6,
                  }}
                >
                  <span className="font-mono tabular-nums" style={{ fontSize: 11, fontWeight: 600, color: active ? '#FFFFFF' : '#4A4D56' }}>
                    ₹{(slab.rate / 1000).toFixed(slab.rate % 1000 ? 1 : 0)}k
                  </span>
                </Motion.div>
                <span className="font-mono" style={{ fontSize: 11, fontWeight: active ? 600 : 400, color: active ? '#101114' : '#6B7280' }}>
                  {slab.label}
                </span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => setUnits((u) => Math.max(1, u - 1))}
            aria-label="Decrease units"
            className="pressable"
            style={{ width: 34, height: 34, borderRadius: 999, border: '1px solid rgba(16,17,20,0.14)', background: '#F8F9FB', display: 'grid', placeItems: 'center', color: '#101114', flexShrink: 0 }}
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
            className="daylight-range"
            style={{ background: `linear-gradient(to right, #101114 0%, #101114 ${trackFill}, #E5E7EB ${trackFill}, #E5E7EB 100%)` }}
          />

          <button
            type="button"
            onClick={() => setUnits((u) => Math.min(15, u + 1))}
            aria-label="Increase units"
            data-testid="incentive-plus"
            className="pressable"
            style={{ width: 34, height: 34, borderRadius: 999, border: '1px solid rgba(16,17,20,0.14)', background: '#F8F9FB', display: 'grid', placeItems: 'center', color: '#101114', flexShrink: 0 }}
          >
            <Plus size={14} />
          </button>

          <span className="font-mono tabular-nums" style={{ fontSize: 12.5, fontWeight: 600, color: '#101114', minWidth: 56, textAlign: 'right' }}>
            {units} cars
          </span>
        </div>

        <div style={{ padding: '10px 14px', borderRadius: 10, background: nextSlab ? '#ECFDF5' : '#EFF4FF', color: nextSlab ? '#065F46' : '#1E40AF', fontSize: 12.5, fontWeight: 500 }}>
          {nextSlab
            ? `+${remaining} ${remaining === 1 ? 'sale' : 'sales'} unlocks ₹${nextSlab.rate.toLocaleString('en-IN')}/car retroactively · +₹${jump.toLocaleString('en-IN')} jump`
            : 'Top tier active — ₹8,000/car applied across all units.'}
        </div>
      </div>
    </div>
  );
}
