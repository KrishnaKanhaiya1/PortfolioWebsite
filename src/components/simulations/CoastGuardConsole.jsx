import { useState, useMemo } from 'react';
import { ShieldAlert, Navigation, Waves } from 'lucide-react';

// Exact parameters & Haversine evacuation timing from CoastGuardAI/config.py & routing.py
const EVAC_SPEED_MS = 1.2;
const EVAC_DELAY_MIN = 5;

const SHELTERS = [
  { name: 'Fort Kochi Relief School', distKm: 1.44, capacity: 420 },
  { name: 'Vypeen Community Hall', distKm: 2.35, capacity: 680 },
];

// Exact risk formula from CoastGuardAI/engine.py:calculate_hybrid_risk
function computeHybridRisk({ tideLevel, rainfallMm, mangroveWidth, seaState, windSpeed }) {
  const satelliteBase = 0.3;

  let indigenousScore = 0;
  if (seaState === 'Rough') indigenousScore += 0.4;
  else if (seaState === 'Choppy') indigenousScore += 0.2;

  if (windSpeed === 'Very High') indigenousScore += 0.2;
  else if (windSpeed === 'High') indigenousScore += 0.1;

  const tideContribution = Math.min((tideLevel / 3.0) * 0.2, 0.2);
  const rainfallContribution = Math.min((rainfallMm / 500.0) * 0.15, 0.15);
  const protectionFactor = Math.min(mangroveWidth / 100, 0.5);

  const raw =
    satelliteBase +
    indigenousScore +
    tideContribution +
    rainfallContribution -
    protectionFactor;

  const score = Math.round(Math.max(0.0, Math.min(1.0, raw)) * 100) / 100;

  let level = 'Safe';
  let tone = 'ok';
  let guidance = 'Routine coastal watch · mangrove belt absorbing baseline swell.';
  if (score >= 0.7) {
    level = 'Critical';
    tone = 'err';
    guidance = 'Evacuation advisory active · route low-lying streets toward primary shelter.';
  } else if (score >= 0.4) {
    level = 'Elevated';
    tone = 'warn';
    guidance = 'Surge + storm drain watch active across Kochi shoreline wards.';
  } else if (score >= 0.2) {
    level = 'Moderate';
    tone = 'neutral';
    guidance = 'Advisory posted for fishing jetties and harbour mouth.';
  }

  return {
    score,
    level,
    tone,
    guidance,
    tideContribution: tideContribution.toFixed(2),
    rainfallContribution: rainfallContribution.toFixed(2),
    protectionFactor: protectionFactor.toFixed(2),
  };
}

export default function CoastGuardConsole() {
  // Defaults produce exact ~0.64 / 1.0 Elevated coastal warning scenario
  const [tideLevel, setTideLevel] = useState(2.4);
  const [rainfallMm, setRainfallMm] = useState(270);
  const [mangroveWidth, setMangroveWidth] = useState(20);
  const [seaState, setSeaState] = useState('Choppy');
  const [windSpeed, setWindSpeed] = useState('High');

  const risk = useMemo(
    () =>
      computeHybridRisk({
        tideLevel,
        rainfallMm,
        mangroveWidth,
        seaState,
        windSpeed,
      }),
    [tideLevel, rainfallMm, mangroveWidth, seaState, windSpeed]
  );

  const primaryShelter = risk.score >= 0.7 ? SHELTERS[0] : SHELTERS[1];
  const walkMinutes = Math.round((primaryShelter.distKm * 1000) / EVAC_SPEED_MS / 60 + EVAC_DELAY_MIN);

  const radius = 38;
  const arcLen = Math.PI * radius; // semicircle
  const dashOffset = arcLen * (1 - risk.score);

  const strokeColor =
    risk.tone === 'err'
      ? 'var(--signal-orange)'
      : risk.tone === 'warn'
      ? 'var(--signal-orange)'
      : risk.tone === 'ok'
      ? 'var(--ok-text)'
      : 'var(--route-blue)';

  return (
    <div className="workbench-shell" aria-label="CoastGuard AI Kochi coastal risk console">
      <div className="workbench-topbar">
        <div className="workbench-title-group">
          <span className="workbench-dot" aria-hidden="true" />
          <span className="workbench-title">Kochi Coastal Risk Telemetry Console</span>
        </div>
        <span className="sim-badge">mirrors engine.py + routing.py</span>
      </div>

      <div className="flighty-body">
        <div className="cg-top-strip">
          <div className="cg-gauge-box">
            <svg width="104" height="62" viewBox="0 0 104 62" aria-hidden="true">
              <path
                d="M 14 54 A 38 38 0 0 1 90 54"
                fill="none"
                stroke="var(--border)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M 14 54 A 38 38 0 0 1 90 54"
                fill="none"
                stroke={strokeColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={arcLen}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 220ms var(--ease-out), stroke 220ms ease' }}
              />
            </svg>
            <div className="cg-score-meta">
              <div className="cg-score-val tabular-nums">{risk.score.toFixed(2)} / 1.0</div>
              <div className={`cg-level-pill tone-${risk.tone}`}>{risk.level} Risk</div>
            </div>
          </div>

          <div className="cg-shelter-box" aria-live="polite">
            <div className="sim-metric-label">Nearest Shelter Route (10.00°N, 76.22°E)</div>
            <div className="cg-shelter-row">
              <Navigation size={14} aria-hidden="true" />
              <strong>{primaryShelter.name}</strong>
            </div>
            <div className="cg-shelter-meta tabular-nums">
              Haversine {primaryShelter.distKm} km · ~{walkMinutes} min walk (incl. 5 min delay)
            </div>
          </div>
        </div>

        <div className="cg-sliders-grid">
          <div className="sim-pane">
            <div className="sim-pane-head">
              <label htmlFor="cg-tide">Tide Level</label>
              <span className="code-mono tabular-nums nowrap">{tideLevel.toFixed(1)} m</span>
            </div>
            <input
              id="cg-tide"
              type="range"
              min="0"
              max="3.0"
              step="0.1"
              value={tideLevel}
              onChange={(e) => setTideLevel(Number(e.target.value))}
              className="sim-slider"
            />
          </div>

          <div className="sim-pane">
            <div className="sim-pane-head">
              <label htmlFor="cg-rain">24h Rain</label>
              <span className="code-mono tabular-nums nowrap">{rainfallMm} mm</span>
            </div>
            <input
              id="cg-rain"
              type="range"
              min="0"
              max="500"
              step="10"
              value={rainfallMm}
              onChange={(e) => setRainfallMm(Number(e.target.value))}
              className="sim-slider"
            />
          </div>

          <div className="sim-pane">
            <div className="sim-pane-head">
              <label htmlFor="cg-mangrove">Mangroves</label>
              <span className="code-mono tabular-nums nowrap">{mangroveWidth} m</span>
            </div>
            <input
              id="cg-mangrove"
              type="range"
              min="0"
              max="100"
              step="5"
              value={mangroveWidth}
              onChange={(e) => setMangroveWidth(Number(e.target.value))}
              className="sim-slider"
            />
          </div>
        </div>

        <div className="cg-selectors-row">
          <div className="sim-controls-row" style={{ margin: 0 }} role="group" aria-label="Sea state">
            <Waves size={14} aria-hidden="true" />
            {['Calm', 'Choppy', 'Rough'].map((s) => (
              <button
                key={s}
                type="button"
                className={`sim-seg-btn ${seaState === s ? 'active' : ''}`}
                onClick={() => setSeaState(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="sim-controls-row" style={{ margin: 0 }} role="group" aria-label="Wind speed">
            <ShieldAlert size={14} aria-hidden="true" />
            {['Normal', 'High', 'Very High'].map((w) => (
              <button
                key={w}
                type="button"
                className={`sim-seg-btn ${windSpeed === w ? 'active' : ''}`}
                onClick={() => setWindSpeed(w)}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div className="sim-result-box code-mono" aria-live="polite">
          <div>
            engine.py: 0.30 base + {seaState}/{windSpeed} + {risk.tideContribution} tide +{' '}
            {risk.rainfallContribution} rain − {risk.protectionFactor} mangrove = {risk.score.toFixed(2)}
          </div>
          <div className={risk.tone === 'ok' ? 'sim-status-ok' : 'sim-status-err'}>
            {risk.guidance}
          </div>
        </div>
      </div>
    </div>
  );
}
