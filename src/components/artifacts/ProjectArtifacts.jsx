import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  CloudOff,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Wifi,
} from 'lucide-react';

/* 01. Arvo Frontdesk — Frameless Optimistic Concurrency CAS + IST SLA Clock */
export function ArvoArtifact() {
  const [raceState, setRaceState] = useState('idle'); // 'idle' | 'meera-won' | 'settled'
  const [slaWindow, setSlaWindow] = useState('open'); // 'open' | 'paused'
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const triggerCollision = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (raceState === 'settled') {
      setRaceState('idle');
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRaceState('settled');
      return;
    }

    setRaceState('meera-won');
    const t = setTimeout(() => {
      setRaceState('settled');
    }, 260);
    timersRef.current.push(t);
  };

  return (
    <div style={{ display: 'grid', gap: '18px' }}>
      {/* Sub-artifact A: Chronological Optimistic Locking */}
      <div style={{ display: 'grid', gap: '10px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--ink)' }}>
              Ticket #402
            </span>
            <span
              className="font-mono"
              style={{
                fontSize: '0.7rem',
                padding: '2px 7px',
                borderRadius: '6px',
                background:
                  raceState === 'idle' ? 'var(--accent-blue-soft)' : 'var(--accent-emerald-soft)',
                color: raceState === 'idle' ? 'var(--accent-blue)' : 'var(--accent-emerald)',
              }}
            >
              {raceState === 'idle' ? 'v1 · open' : 'v2 · claimed'}
            </span>
          </div>

          <button type="button" onClick={triggerCollision} className="micro-pill pressable">
            {raceState === 'settled' ? (
              <>
                <RotateCcw size={12} aria-hidden="true" />
                <span>Reset lock</span>
              </>
            ) : (
              <>
                <Play size={11} aria-hidden="true" />
                <span>Claim simultaneously</span>
              </>
            )}
          </button>
        </div>

        <div style={{ display: 'grid', gap: '6px' }} aria-live="polite">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '9px 12px',
              borderRadius: '9px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              opacity: raceState === 'idle' ? 0.72 : 1,
              transition: 'opacity 160ms var(--ease-out)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                t=0ms
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--ink)' }}>
                Meera · claim(v1)
              </span>
            </div>
            <span
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                color: raceState === 'idle' ? 'var(--ink-muted)' : 'var(--accent-emerald)',
                whiteSpace: 'nowrap',
              }}
            >
              {raceState === 'idle' ? 'ready' : '200 OK · v1 -> v2'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '9px 12px',
              borderRadius: '9px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              opacity: raceState === 'settled' ? 1 : 0.65,
              transition: 'opacity 160ms var(--ease-out)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                t=+40ms
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--ink)' }}>
                Rahul · claim(v1)
              </span>
            </div>
            <span
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                color: raceState === 'settled' ? 'var(--accent-amber)' : 'var(--ink-muted)',
                whiteSpace: 'nowrap',
              }}
            >
              {raceState === 'settled' ? '409 CONFLICT · stale v1' : 'waiting'}
            </span>
          </div>
        </div>
      </div>

      {/* Sub-artifact B: Hairline IST Business SLA Clock */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px 14px',
          paddingTop: '14px',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
          <Clock
            size={15}
            style={{
              color: slaWindow === 'open' ? 'var(--accent-emerald)' : 'var(--accent-amber)',
              flexShrink: 0,
            }}
            aria-hidden="true"
          />
          <div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--ink)' }}>
              {slaWindow === 'open'
                ? '02h 00m before 18:30 IST pause'
                : 'SLA paused · resumes Mon 09:30 IST'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
              Excludes weekends &amp; 21 gazetted holidays
            </div>
          </div>
        </div>

        <div className="seg-group" role="group" aria-label="IST business clock simulation">
          <button
            type="button"
            onClick={() => setSlaWindow('open')}
            className={`seg-btn pressable ${slaWindow === 'open' ? 'active' : ''}`}
          >
            Fri 16:30
          </button>
          <button
            type="button"
            onClick={() => setSlaWindow('paused')}
            className={`seg-btn pressable ${slaWindow === 'paused' ? 'active' : ''}`}
          >
            Fri 18:30
          </button>
        </div>
      </div>
    </div>
  );
}

/* 02. SmartTour — Frameless Offline-Capable Itinerary & Zod Validation Specimen */
const SAMPLE_DAYS = {
  1: {
    route: 'Sample Trip · Kochi -> Munnar',
    stops: [
      { time: '07:30', title: 'NH 85 transit & stops', note: '128 km' },
      { time: '11:45', title: 'Waterfall weather check', note: 'Clear' },
      { time: '14:15', title: 'High-range ridge route', note: 'Zod OK' },
    ],
  },
  2: {
    route: 'Sample Trip · Munnar -> Alleppey',
    stops: [
      { time: '08:00', title: 'Hillside descent leg', note: 'Cached' },
      { time: '13:30', title: 'Backwater boarding', note: 'Budget OK' },
      { time: '17:40', title: 'Harbor arrival notes', note: 'Dexie OK' },
    ],
  },
};

export function SmartTourArtifact() {
  const [day, setDay] = useState(1);
  const [offline, setOffline] = useState(false);
  const plan = SAMPLE_DAYS[day];

  return (
    <div style={{ display: 'grid', gap: '12px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <div className="seg-group" role="group" aria-label="Trip day selector">
          {[1, 2].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDay(d)}
              className={`seg-btn pressable ${day === d ? 'active' : ''}`}
            >
              Day 0{d}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOffline((v) => !v)}
          className="micro-pill pressable"
          style={{
            borderColor: offline ? 'var(--accent-emerald)' : undefined,
          }}
        >
          {offline ? (
            <>
              <CloudOff size={13} style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
              <span>Offline · Dexie 0ms</span>
            </>
          ) : (
            <>
              <Wifi size={13} style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
              <span>Online · Zod guard</span>
            </>
          )}
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '8px',
          fontSize: '0.8125rem',
          fontWeight: 500,
          color: 'var(--ink)',
        }}
      >
        <span>{plan.route}</span>
        <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
          {offline ? 'IndexedDB' : '6-agent schema'}
        </span>
      </div>

      <div style={{ display: 'grid', gap: '6px' }}>
        {plan.stops.map((stop) => (
          <div
            key={stop.time}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '8px 11px',
              borderRadius: '9px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              fontSize: '0.8rem',
            }}
          >
            <div style={{ display: 'flex', gap: '10px', minWidth: 0 }}>
              <span className="font-mono" style={{ color: 'var(--ink-muted)', flexShrink: 0 }}>
                {stop.time}
              </span>
              <span style={{ color: 'var(--ink)' }}>{stop.title}</span>
            </div>
            <span
              className="font-mono"
              style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', flexShrink: 0 }}
            >
              {stop.note}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 03. Smart Incentive Calculator — Exact calc.ts Retroactive Slab Simulator */
const SLAB_TIERS = [
  { id: 1, label: '1–3', min: 1, max: 3, rate: 1000 },
  { id: 2, label: '4–7', min: 4, max: 7, rate: 2500 },
  { id: 3, label: '8–12', min: 8, max: 12, rate: 5000 },
  { id: 4, label: '13–15', min: 13, max: 15, rate: 8000 },
];

export function IncentiveArtifact() {
  const [units, setUnits] = useState(7);

  const activeTier =
    SLAB_TIERS.find((t) => units >= t.min && units <= t.max) || SLAB_TIERS[SLAB_TIERS.length - 1];
  const payout = units * activeTier.rate;
  const nextTier = SLAB_TIERS.find((t) => t.min > units);
  const deltaUnits = nextTier ? nextTier.min - units : 0;
  const nextPayout = nextTier ? nextTier.min * nextTier.rate : 0;
  const jumpAmount = nextTier ? nextPayout - payout : 0;

  return (
    <div style={{ display: 'grid', gap: '14px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px 12px',
        }}
      >
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
            Retroactive Total ({units} × ₹{activeTier.rate.toLocaleString('en-IN')})
          </div>
          <div
            className="font-mono tabular-nums"
            style={{
              fontSize: '1.5rem',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              color: 'var(--ink)',
            }}
          >
            ₹{payout.toLocaleString('en-IN')}
          </div>
        </div>

        <span
          className="font-mono tabular-nums"
          style={{
            fontSize: '0.72rem',
            padding: '4px 10px',
            borderRadius: '7px',
            background: 'var(--accent-blue-soft)',
            color: 'var(--accent-blue)',
            whiteSpace: 'nowrap',
          }}
        >
          Tier {activeTier.id} · ₹{activeTier.rate.toLocaleString('en-IN')}/car
        </span>
      </div>

      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.75rem',
            color: 'var(--ink-secondary)',
            marginBottom: '7px',
          }}
        >
          <label htmlFor="incentive-units-slider">Monthly Units Sold</label>
          <span className="font-mono tabular-nums">{units} / 15 units</span>
        </div>
        <input
          id="incentive-units-slider"
          type="range"
          min={1}
          max={15}
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="tactile-range"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '6px' }}>
        {SLAB_TIERS.map((tier) => {
          const isCurrent = tier.id === activeTier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setUnits(tier.min)}
              className="pressable"
              style={{
                padding: '7px 6px',
                borderRadius: '8px',
                textAlign: 'center',
                background: isCurrent ? 'var(--surface-active)' : 'var(--surface)',
                border: `1px solid ${isCurrent ? 'var(--border-strong)' : 'var(--border)'}`,
                color: isCurrent ? 'var(--ink)' : 'var(--ink-muted)',
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.68rem' }}>
                {tier.label}
              </div>
              <div className="font-mono tabular-nums" style={{ fontSize: '0.72rem', fontWeight: 500 }}>
                ₹{(tier.rate / 1000).toFixed(tier.rate % 1000 ? 1 : 0)}k
              </div>
            </button>
          );
        })}
      </div>

      <div
        style={{
          fontSize: '0.78rem',
          color: nextTier ? 'var(--accent-emerald)' : 'var(--ink-muted)',
        }}
      >
        {nextTier
          ? `Add ${deltaUnits} ${deltaUnits === 1 ? 'unit' : 'units'} to unlock ₹${nextTier.rate.toLocaleString('en-IN')}/car (+₹${jumpAmount.toLocaleString('en-IN')} jump)`
          : 'Top bracket unlocked across every unit sold.'}
      </div>
    </div>
  );
}

/* 04. CoastGuard AI — Exact engine.py Risk Formula & config.py Parameters */
function computeCoastGuardRisk({ stormFactor, tideM, rainMm, mangroveM }) {
  const raw =
    0.3 +
    stormFactor +
    Math.min((tideM / 3) * 0.2, 0.2) +
    Math.min((rainMm / 500) * 0.15, 0.15) -
    Math.min(mangroveM / 100, 0.5);
  return Math.round(Math.max(0, Math.min(1, raw)) * 100) / 100;
}

export function CoastGuardArtifact() {
  const [mangroveRestored, setMangroveRestored] = useState(false);

  const score = computeCoastGuardRisk({
    stormFactor: 0.3,
    tideM: 2.1,
    rainMm: 180,
    mangroveM: mangroveRestored ? 50 : 15,
  });
  const elevated = score >= 0.4;

  return (
    <div style={{ display: 'grid', gap: '14px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {elevated ? (
            <ShieldAlert
              size={18}
              style={{ color: 'var(--accent-amber)', flexShrink: 0 }}
              aria-hidden="true"
            />
          ) : (
            <ShieldCheck
              size={18}
              style={{ color: 'var(--accent-emerald)', flexShrink: 0 }}
              aria-hidden="true"
            />
          )}
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
              Kochi Default (10.0°N, 76.22°E) · 2.1m tide · 180mm rain
            </div>
            <div className="font-mono tabular-nums" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
              <span style={{ color: elevated ? 'var(--accent-amber)' : 'var(--accent-emerald)' }}>
                {score.toFixed(2)}
              </span>{' '}
              <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>/ 1.00</span>{' '}
              <span
                style={{
                  fontSize: '0.72rem',
                  marginLeft: '6px',
                  color: elevated ? 'var(--accent-amber)' : 'var(--accent-emerald)',
                }}
              >
                {elevated ? 'HIGH RISK' : 'MODERATE'}
              </span>
            </div>
          </div>
        </div>

        <div className="seg-group" role="group" aria-label="Mangrove bioshield width">
          <button
            type="button"
            onClick={() => setMangroveRestored(false)}
            className={`seg-btn pressable ${!mangroveRestored ? 'active' : ''}`}
          >
            15m Belt
          </button>
          <button
            type="button"
            onClick={() => setMangroveRestored(true)}
            className={`seg-btn pressable ${mangroveRestored ? 'active' : ''}`}
          >
            50m Bioshield
          </button>
        </div>
      </div>

      {/* Smooth Gauge Track */}
      <div
        style={{
          height: '8px',
          borderRadius: '999px',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          overflow: 'hidden',
        }}
      >
        <Motion.div
          animate={{ width: `${score * 100}%` }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          style={{
            height: '100%',
            borderRadius: '999px',
            background: elevated ? 'var(--accent-amber)' : 'var(--accent-emerald)',
          }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '8px',
          fontSize: '0.78rem',
          color: 'var(--ink-secondary)',
          paddingTop: '4px',
        }}
      >
        <span>Haversine shelter routing</span>
        <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
          1.2 m/s walk · +5m delay
        </span>
      </div>
    </div>
  );
}

/* 05. ECU Telemetry TCP Server — Split 16-Byte TCP Reassembly Visualizer */
const ECU_BYTES = [
  { hex: 'A5', chunk: 1 },
  { hex: '5A', chunk: 1 },
  { hex: '01', chunk: 1 },
  { hex: '00', chunk: 1 },
  { hex: '4E', chunk: 1 },
  { hex: '20', chunk: 2 },
  { hex: '0C', chunk: 2 },
  { hex: '88', chunk: 2 },
  { hex: '03', chunk: 2 },
  { hex: 'E8', chunk: 2 },
  { hex: '1B', chunk: 2 },
  { hex: '59', chunk: 3 },
  { hex: '44', chunk: 3 },
  { hex: '00', chunk: 3 },
  { hex: '01', chunk: 3 },
  { hex: '3A', chunk: 3 },
];

const CHUNK_COLOR = {
  1: 'var(--accent-amber)',
  2: 'var(--accent-blue)',
  3: 'var(--accent-emerald)',
};

export function EcuArtifact() {
  const [step, setStep] = useState(3);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const replaySplitStream = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(3);
      return;
    }

    setStep(0);
    timersRef.current.push(setTimeout(() => setStep(1), 110));
    timersRef.current.push(setTimeout(() => setStep(2), 380));
    timersRef.current.push(setTimeout(() => setStep(3), 660));
  };

  const verified = step === 3;

  return (
    <div style={{ display: 'grid', gap: '12px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2
            size={14}
            style={{
              color: verified ? 'var(--accent-emerald)' : 'var(--ink-muted)',
            }}
            aria-hidden="true"
          />
          <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--ink)' }}>
            {verified
              ? '16B frame assembled · XOR 0x3A OK'
              : `recv() chunk ${step}/3 arriving...`}
          </span>
        </div>

        <button type="button" onClick={replaySplitStream} className="micro-pill pressable">
          <RotateCcw size={12} aria-hidden="true" />
          <span>Replay split stream</span>
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
          gap: '5px',
        }}
        aria-label="16-byte ECU packet frame"
      >
        {ECU_BYTES.map((b, i) => {
          const arrived = b.chunk <= step;
          return (
            <div
              key={i}
              style={{
                padding: '7px 0',
                borderRadius: '7px',
                textAlign: 'center',
                background: 'var(--surface)',
                border: `1px solid ${arrived ? CHUNK_COLOR[b.chunk] : 'var(--border)'}`,
                opacity: arrived ? 1 : 0.28,
                transition: 'opacity 160ms var(--ease-out), border-color 160ms var(--ease-out)',
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--ink)' }}>
                {b.hex}
              </div>
              <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--ink-muted)' }}>
                C{b.chunk}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '8px',
          fontSize: '0.75rem',
          color: 'var(--ink-muted)',
        }}
      >
        <span className="font-mono">Chunks: C1[0..4] · C2[5..10] · C3[11..15]</span>
        <span className="font-mono">50k pkts · TSan clean</span>
      </div>
    </div>
  );
}
