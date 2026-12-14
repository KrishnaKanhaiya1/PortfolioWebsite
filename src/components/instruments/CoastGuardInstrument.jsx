import { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { Navigation } from 'lucide-react';
import { SWISS_SPRING } from '../../data/editorial';

const TIDE_LEVEL = 2.1;
const RAINFALL_MM = 180;
const INDIGENOUS_SCORE = 0.30;

function computeCoastRisk(mangroveWidth) {
  const raw =
    0.3 +
    INDIGENOUS_SCORE +
    Math.min((TIDE_LEVEL / 3.0) * 0.2, 0.2) +
    Math.min((RAINFALL_MM / 500.0) * 0.15, 0.15) -
    Math.min(mangroveWidth / 100.0, 0.5);
  return Number(Math.max(0, Math.min(1, raw)).toFixed(2));
}

export default function CoastGuardInstrument() {
  const [bioshield, setBioshield] = useState(15);
  const riskScore = computeCoastRisk(bioshield);
  const isHighRisk = riskScore >= 0.5;
  const litTicks = Math.round(riskScore * 20);

  return (
    <div className="inst-hardware" data-testid="instrument-coastguard">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'rgba(244, 243, 238, 0.62)' }}>
          KOCHI COAST · 10.0°N, 76.22°E
        </span>

        <div
          style={{
            display: 'inline-flex',
            padding: 3,
            borderRadius: 8,
            background: '#1C1C1A',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            gap: 2,
          }}
        >
          {[15, 50].map((width) => {
            const active = bioshield === width;
            return (
              <button
                key={width}
                type="button"
                onClick={() => setBioshield(width)}
                data-testid={`coastguard-${width}m`}
                style={{
                  position: 'relative',
                  padding: '5px 10px',
                  borderRadius: 6,
                  fontSize: 11.5,
                  fontWeight: 500,
                  color: active ? '#131312' : 'rgba(244, 243, 238, 0.68)',
                  zIndex: 1,
                }}
              >
                {active && (
                  <Motion.span
                    layoutId="coastguard-bioshield-pill"
                    transition={SWISS_SPRING}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 6,
                      background: '#F4F3EE',
                      zIndex: -1,
                    }}
                  />
                )}
                {width}m {width === 15 ? 'Mangrove' : 'Bioshield'}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span
            data-testid="coastguard-score"
            className="mono"
            style={{
              fontSize: 'clamp(2.2rem, 3.6vw, 2.85rem)',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: '#F4F3EE',
            }}
          >
            {riskScore.toFixed(2)}
          </span>
          <span className="mono" style={{ fontSize: 13, color: 'rgba(244, 243, 238, 0.48)' }}>
            / 1.00
          </span>
        </div>

        <span
          data-testid="coastguard-badge"
          className="inst-pill"
          style={{
            background: isHighRisk ? 'rgba(249, 115, 22, 0.16)' : 'rgba(16, 185, 129, 0.16)',
            color: isHighRisk ? '#FB923C' : '#6EE7B7',
            border: isHighRisk
              ? '1px solid rgba(249, 115, 22, 0.35)'
              : '1px solid rgba(16, 185, 129, 0.35)',
          }}
        >
          {isHighRisk ? 'HIGH RISK' : 'MODERATE'}
        </span>
      </div>

      <div
        className="led-bar"
        data-testid="coastguard-led-bar"
        role="img"
        aria-label={`Flood risk meter showing ${litTicks} of 20 segments active`}
      >
        {Array.from({ length: 20 }, (_, idx) => {
          const isLit = idx < litTicks;
          const tickClass = isLit
            ? isHighRisk
              ? 'is-lit-high'
              : 'is-lit-mod'
            : '';
          return (
            <span
              key={idx}
              className={`led-tick ${tickClass}`}
              data-lit={isLit ? 'true' : 'false'}
            />
          );
        })}
      </div>

      <div
        style={{
          marginTop: 16,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          borderTop: '1px solid rgba(255, 255, 255, 0.09)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.09)',
          padding: '11px 0',
          gap: 10,
        }}
      >
        <div>
          <div className="mono" style={{ fontSize: 10, color: 'rgba(244, 243, 238, 0.48)' }}>TIDE LEVEL</div>
          <div className="mono" style={{ fontSize: 13.5, fontWeight: 500, marginTop: 3 }}>2.1m</div>
        </div>
        <div style={{ borderLeft: '1px solid rgba(255, 255, 255, 0.09)', paddingLeft: 12 }}>
          <div className="mono" style={{ fontSize: 10, color: 'rgba(244, 243, 238, 0.48)' }}>24H RAIN</div>
          <div className="mono" style={{ fontSize: 13.5, fontWeight: 500, marginTop: 3 }}>180mm</div>
        </div>
        <div style={{ borderLeft: '1px solid rgba(255, 255, 255, 0.09)', paddingLeft: 12 }}>
          <div className="mono" style={{ fontSize: 10, color: 'rgba(244, 243, 238, 0.48)' }}>BUFFER</div>
          <div className="mono" style={{ fontSize: 13.5, fontWeight: 500, marginTop: 3 }}>{bioshield}m</div>
        </div>
      </div>

      <div
        style={{
          marginTop: 14,
          padding: '12px 14px',
          borderRadius: 8,
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 500, color: '#F4F3EE' }}>
            <Navigation size={12} color="#E5481B" aria-hidden="true" />
            <span>Nearest Verified Shelter · Haversine Route</span>
          </span>
          <span className="mono" style={{ fontSize: 11, color: 'rgba(244, 243, 238, 0.56)' }}>
            1.2 m/s walking pace
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, fontSize: 12 }}>
          <span style={{ color: 'rgba(244, 243, 238, 0.72)' }}>St. Mary&apos;s Ward Shelter · 420m</span>
          <span
            data-testid="coastguard-delay"
            className="mono"
            style={{
              fontWeight: 500,
              color: isHighRisk ? '#FB923C' : '#6EE7B7',
            }}
          >
            {isHighRisk ? '+5m flood delay' : 'Clear path · 5m 50s'}
          </span>
        </div>
      </div>
    </div>
  );
}
