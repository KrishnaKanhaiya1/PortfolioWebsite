import { useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence, useInView } from 'motion/react';
import { CheckCircle2, Clock, CloudOff, Play, RotateCcw, Shield, Wifi } from 'lucide-react';

/* 01. Arvo Frontdesk — Support Ticket Collision & IST Business Clock Window */
export function ArvoStageArtifact() {
  const [raceState, setRaceState] = useState('idle'); // 'idle' | 'claiming' | 'settled'
  const [slaMode, setSlaMode] = useState('active'); // 'active' | 'paused'
  const timersRef = useRef([]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const triggerRace = () => {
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

    setRaceState('claiming');
    timersRef.current.push(setTimeout(() => setRaceState('settled'), 280));
  };

  return (
    <div className="floating-glass-artifact" style={{ maxWidth: '660px' }}>
      {/* Window Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          paddingBottom: '16px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF' }}>
            Ticket #402 · Enterprise Billing
          </span>
        </div>

        <span
          className="font-mono"
          style={{
            fontSize: '11.5px',
            padding: '4px 10px',
            borderRadius: '999px',
            background:
              raceState === 'idle' ? 'rgba(96, 165, 250, 0.16)' : 'rgba(52, 211, 153, 0.16)',
            color: raceState === 'idle' ? '#93C5FD' : '#6EE7B7',
            border: `1px solid ${
              raceState === 'idle' ? 'rgba(96, 165, 250, 0.28)' : 'rgba(52, 211, 153, 0.3)'
            }`,
          }}
        >
          {raceState === 'idle' ? 'v1 · Open' : 'v2 · Claimed'}
        </span>
      </div>

      {/* Agent Collision Rows */}
      <div style={{ display: 'grid', gap: '10px', marginBottom: '18px' }} aria-live="polite">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            padding: '12px 14px',
            borderRadius: '14px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${
              raceState !== 'idle' ? 'rgba(52, 211, 153, 0.35)' : 'rgba(255, 255, 255, 0.09)'
            }`,
            transition: 'border-color 180ms var(--ease-out)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '999px',
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(16, 185, 129, 0.2)',
                border: '1px solid rgba(52, 211, 153, 0.4)',
                color: '#6EE7B7',
                fontSize: '11.5px',
                fontWeight: 600,
              }}
            >
              MN
            </span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: '#FFFFFF' }}>
                Meera Nair
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)' }}>
                Billing Queue · t=0ms
              </div>
            </div>
          </div>

          <span
            className="font-mono"
            style={{
              fontSize: '12px',
              padding: '4px 10px',
              borderRadius: '999px',
              background:
                raceState !== 'idle' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.08)',
              color: raceState !== 'idle' ? '#6EE7B7' : 'rgba(255, 255, 255, 0.72)',
            }}
          >
            {raceState === 'idle' ? 'Ready' : 'Claimed · 200 OK'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            padding: '12px 14px',
            borderRadius: '14px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${
              raceState === 'settled' ? 'rgba(245, 158, 11, 0.35)' : 'rgba(255, 255, 255, 0.09)'
            }`,
            transition: 'border-color 180ms var(--ease-out)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '999px',
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(245, 158, 11, 0.2)',
                border: '1px solid rgba(251, 191, 36, 0.4)',
                color: '#FCD34D',
                fontSize: '11.5px',
                fontWeight: 600,
              }}
            >
              RS
            </span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: '#FFFFFF' }}>
                Rahul Sharma
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)' }}>
                Support Queue · t=+40ms
              </div>
            </div>
          </div>

          <span
            className="font-mono"
            style={{
              fontSize: '12px',
              padding: '4px 10px',
              borderRadius: '999px',
              background:
                raceState === 'settled' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.08)',
              color: raceState === 'settled' ? '#FCD34D' : 'rgba(255, 255, 255, 0.72)',
            }}
          >
            {raceState === 'settled' ? 'Blocked · 409 Conflict' : 'Ready'}
          </span>
        </div>
      </div>

      {/* Bottom Controls: Race Simulation + IST Clock Toggle */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          paddingTop: '14px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <button type="button" onClick={triggerRace} className="glass-pill-btn pressable">
          {raceState === 'settled' ? (
            <>
              <RotateCcw size={13} aria-hidden="true" />
              <span>Reset Lock</span>
            </>
          ) : (
            <>
              <Play size={12} aria-hidden="true" />
              <span>Simulate Race Condition</span>
            </>
          )}
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>
            <Clock
              size={13}
              style={{ color: slaMode === 'active' ? '#6EE7B7' : '#FCD34D' }}
              aria-hidden="true"
            />
            <span className="font-mono">
              {slaMode === 'active' ? '02h 00m left' : 'Paused to Mon 09:30'}
            </span>
          </div>

          <div className="glass-seg" role="group" aria-label="IST SLA business clock">
            {[
              { id: 'active', label: 'Fri 16:30' },
              { id: 'paused', label: 'Fri 18:30' },
            ].map((item) => {
              const active = slaMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSlaMode(item.id)}
                  className={`glass-seg-btn pressable ${active ? 'active' : ''}`}
                >
                  {active && (
                    <Motion.span
                      layoutId="arvo-sla-pill"
                      className="glass-seg-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 02. SmartTour — Flighty / TravelAnimator Style Travel Card */
const TOUR_DAYS = {
  1: {
    subtitle: 'Tea Estates · 128 km',
    stops: [
      { time: '08:30', title: 'Depart Kochi Coast along NH 85', tag: 'Route Ready' },
      { time: '12:15', title: 'Cheeyappara Falls weather checkpoint', tag: 'Clear Sky' },
      { time: '16:00', title: 'Eravikulam Tea Ridge walk', tag: 'Itinerary Locked' },
    ],
  },
  2: {
    subtitle: 'High Range -> Backwaters',
    stops: [
      { time: '08:30', title: 'Mattupetty summit mist overlook', tag: 'Cached Route' },
      { time: '12:15', title: 'Local lunch & emergency directory', tag: 'Budget Synced' },
      { time: '16:00', title: 'Alleppey backwater check-in', tag: 'Offline Ready' },
    ],
  },
};

export function SmartTourStageArtifact() {
  const [day, setDay] = useState(1);
  const [offline, setOffline] = useState(false);
  const activeDay = TOUR_DAYS[day];

  return (
    <div className="floating-glass-artifact" style={{ maxWidth: '580px' }}>
      {/* Header + Animated Route Arc */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '14px',
        }}
      >
        <div>
          <div className="font-mono" style={{ fontSize: '12px', letterSpacing: '0.06em', color: '#93C5FD' }}>
            KOCHI &rarr; MUNNAR
          </div>
          <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.7)' }}>
            {activeDay.subtitle}
          </div>
        </div>

        <span
          className="font-mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11.5px',
            padding: '5px 11px',
            borderRadius: '999px',
            background: offline ? 'rgba(16, 185, 129, 0.2)' : 'rgba(96, 165, 250, 0.16)',
            color: offline ? '#6EE7B7' : '#93C5FD',
            border: `1px solid ${
              offline ? 'rgba(52, 211, 153, 0.35)' : 'rgba(96, 165, 250, 0.3)'
            }`,
          }}
        >
          {offline ? <CloudOff size={12} aria-hidden="true" /> : <Wifi size={12} aria-hidden="true" />}
          <span>{offline ? 'Offline · Cached Locally' : 'Online · Schema Validated'}</span>
        </span>
      </div>

      {/* Animated Curved SVG Travel Arc */}
      <div style={{ marginBottom: '16px' }}>
        <svg viewBox="0 0 480 46" style={{ width: '100%', height: '38px', overflow: 'visible' }} aria-hidden="true">
          <path
            d="M 12 36 Q 240 -6 468 36"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <Motion.path
            d="M 12 36 Q 240 -6 468 36"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={{ pathLength: 0.2 }}
            animate={{ pathLength: day === 1 ? 0.68 : 1 }}
            transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
          />
          <circle cx="12" cy="36" r="4" fill="#FFFFFF" />
          <Motion.circle
            cy={day === 1 ? 18 : 36}
            cx={day === 1 ? 310 : 468}
            animate={{ cx: day === 1 ? 310 : 468, cy: day === 1 ? 18 : 36 }}
            transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
            r="5"
            fill="#60A5FA"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Day Toggle & Timed Itinerary Rows */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          marginBottom: '14px',
        }}
      >
        <div className="glass-seg" role="group" aria-label="SmartTour itinerary day">
          {[
            { d: 1, label: 'Day 01' },
            { d: 2, label: 'Day 02' },
          ].map((item) => {
            const active = day === item.d;
            return (
              <button
                key={item.d}
                type="button"
                onClick={() => setDay(item.d)}
                className={`glass-seg-btn pressable ${active ? 'active' : ''}`}
              >
                {active && (
                  <Motion.span
                    layoutId="smarttour-day-pill"
                    className="glass-seg-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setOffline((v) => !v)}
          className="pressable"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            minHeight: '34px',
            padding: '0 13px',
            borderRadius: '999px',
            background: offline ? '#FFFFFF' : 'rgba(255, 255, 255, 0.1)',
            color: offline ? '#0D0E12' : '#FFFFFF',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            fontSize: '12.5px',
            fontWeight: 500,
          }}
        >
          <CloudOff size={13} aria-hidden="true" />
          <span>Offline Mode (Dexie · 0ms)</span>
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <Motion.div
          key={day}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          style={{ display: 'grid', gap: '8px' }}
        >
          {activeDay.stops.map((stop) => (
            <div
              key={stop.time}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: '8px 12px',
                padding: '10px 13px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.09)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                <span className="font-mono" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>
                  {stop.time}
                </span>
                <span style={{ fontSize: '13.5px', fontWeight: 500, color: '#FFFFFF' }}>
                  {stop.title}
                </span>
              </div>
              <span className="font-mono" style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.62)' }}>
                {stop.tag}
              </span>
            </div>
          ))}
        </Motion.div>
      </AnimatePresence>
    </div>
  );
}

/* 03. Smart Incentive Calculator — Vertical Glow Bars & Retroactive Calculator */
const SLABS = [
  { id: 1, label: '1–3', min: 1, max: 3, rate: 1000, h: 36 },
  { id: 2, label: '4–7', min: 4, max: 7, rate: 2500, h: 58 },
  { id: 3, label: '8–12', min: 8, max: 12, rate: 5000, h: 84 },
  { id: 4, label: '13–15', min: 13, max: 15, rate: 8000, h: 112 },
];

export function IncentiveStageArtifact() {
  const [units, setUnits] = useState(7);

  const currentSlab = SLABS.find((s) => units >= s.min && units <= s.max) || SLABS[SLABS.length - 1];
  const payout = units * currentSlab.rate;
  const nextSlab = SLABS.find((s) => s.min > units);
  const remaining = nextSlab ? nextSlab.min - units : 0;
  const jump = nextSlab ? nextSlab.min * nextSlab.rate - payout : 0;

  return (
    <div className="floating-glass-artifact" style={{ display: 'grid', gap: '18px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
        <div>
          <div style={{ fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.68)', marginBottom: '2px' }}>
            {currentSlab.label} Units Tier · ₹{currentSlab.rate.toLocaleString('en-IN')} / car
          </div>
          <div
            className="font-mono tabular-nums"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            ₹{payout.toLocaleString('en-IN')}
          </div>
        </div>

        <span
          className="font-mono"
          style={{
            fontSize: '11px',
            padding: '4px 10px',
            borderRadius: '999px',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            color: 'rgba(255, 255, 255, 0.78)',
          }}
        >
          Independent Product Concept
        </span>
      </div>

      {/* 4 Glowing Vertical Glass Bars */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          alignItems: 'end',
          gap: '10px',
          height: '124px',
          padding: '8px 4px 0',
        }}
      >
        {SLABS.map((slab) => {
          const active = slab.id === currentSlab.id;
          return (
            <button
              key={slab.id}
              type="button"
              onClick={() => setUnits(slab.min)}
              className="pressable"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                height: '100%',
                gap: '6px',
              }}
            >
              <Motion.div
                animate={{
                  height: active ? slab.h + 10 : slab.h,
                  opacity: active ? 1 : 0.45,
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                style={{
                  width: '100%',
                  borderRadius: '10px 10px 6px 6px',
                  background: active
                    ? 'linear-gradient(180deg, rgba(165, 180, 252, 0.92) 0%, rgba(99, 102, 241, 0.58) 100%)'
                    : 'rgba(255, 255, 255, 0.14)',
                  border: `1px solid ${active ? 'rgba(199, 210, 254, 0.65)' : 'rgba(255, 255, 255, 0.14)'}`,
                  boxShadow: active ? '0 0 24px rgba(129, 140, 248, 0.42)' : 'none',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  paddingBottom: '6px',
                }}
              >
                <span
                  className="font-mono tabular-nums"
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: active ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
                  }}
                >
                  ₹{(slab.rate / 1000).toFixed(slab.rate % 1000 ? 1 : 0)}k
                </span>
              </Motion.div>
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  color: active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.6)',
                }}
              >
                {slab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tactile Range Slider + Nudge Pill */}
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '12.5px',
            color: 'rgba(255, 255, 255, 0.72)',
            marginBottom: '8px',
          }}
        >
          <label htmlFor="stage-incentive-slider">Monthly Units Sold</label>
          <span className="font-mono tabular-nums">{units} units</span>
        </div>
        <input
          id="stage-incentive-slider"
          type="range"
          min={1}
          max={15}
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="stage-range-slider"
        />
      </div>

      <div
        style={{
          fontSize: '12.5px',
          padding: '8px 12px',
          borderRadius: '999px',
          background: nextSlab ? 'rgba(16, 185, 129, 0.16)' : 'rgba(255, 255, 255, 0.08)',
          border: `1px solid ${
            nextSlab ? 'rgba(52, 211, 153, 0.3)' : 'rgba(255, 255, 255, 0.14)'
          }`,
          color: nextSlab ? '#6EE7B7' : 'rgba(255, 255, 255, 0.78)',
          width: 'fit-content',
        }}
      >
        {nextSlab
          ? `Add ${remaining} ${remaining === 1 ? 'unit' : 'units'} to unlock ₹${nextSlab.rate.toLocaleString('en-IN')}/car (+₹${jump.toLocaleString('en-IN')} jump)`
          : 'Top bracket unlocked across all sales units.'}
      </div>
    </div>
  );
}

/* 04. CoastGuard AI — Animated Circular SVG Risk Ring & Haversine Telemetry */
function calcRisk({ storm, tide, rain, mangrove }) {
  const v =
    0.3 +
    storm +
    Math.min((tide / 3) * 0.2, 0.2) +
    Math.min((rain / 500) * 0.15, 0.15) -
    Math.min(mangrove / 100, 0.5);
  return Math.round(Math.max(0, Math.min(1, v)) * 100) / 100;
}

export function CoastGuardStageArtifact() {
  const [bioshield, setBioshield] = useState(false);

  const score = calcRisk({
    storm: 0.3,
    tide: 2.1,
    rain: 180,
    mangrove: bioshield ? 50 : 15,
  });

  const elevated = score >= 0.4;
  const r = 42;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference * (1 - score);
  const accentColor = elevated ? '#F59E0B' : '#2DD4BF';

  return (
    <div className="floating-glass-artifact" style={{ display: 'grid', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: '104px', height: '104px', flexShrink: 0 }}>
          <svg viewBox="0 0 104 104" style={{ width: '104px', height: '104px', transform: 'rotate(-90deg)' }}>
            <circle
              cx="52"
              cy="52"
              r={r}
              fill="none"
              stroke="rgba(255, 255, 255, 0.12)"
              strokeWidth="8"
            />
            <Motion.circle
              cx="52"
              cy="52"
              r={r}
              fill="none"
              stroke={accentColor}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span className="font-mono tabular-nums" style={{ fontSize: '20px', fontWeight: 600, color: '#FFFFFF' }}>
              {score.toFixed(2)}
            </span>
            <span className="font-mono" style={{ fontSize: '10px', color: 'rgba(255,255,255,0.62)' }}>
              / 1.00
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '6px', flex: '1 1 180px' }}>
          <span
            className="font-mono"
            style={{
              fontSize: '11.5px',
              fontWeight: 600,
              color: accentColor,
              letterSpacing: '0.04em',
            }}
          >
            {elevated ? 'HIGH RISK · MONSOON SURGE' : 'MODERATE · BIOSHIELD ACTIVE'}
          </span>
          <div style={{ fontSize: '15px', fontWeight: 500, color: '#FFFFFF' }}>
            Kochi Coastline Sector (10.0°N, 76.22°E)
          </div>
          <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.68)' }}>
            2.1m high tide · 180mm rainfall baseline
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <div className="glass-seg" role="group" aria-label="Mangrove belt selector">
          {[
            { id: false, label: '15m Mangrove' },
            { id: true, label: '50m Bioshield' },
          ].map((opt) => {
            const active = bioshield === opt.id;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => setBioshield(opt.id)}
                className={`glass-seg-btn pressable ${active ? 'active' : ''}`}
              >
                {active && (
                  <Motion.span
                    layoutId="coastguard-belt-pill"
                    className="glass-seg-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  />
                )}
                {opt.label}
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            fontSize: '12.5px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            color: 'rgba(255, 255, 255, 0.85)',
          }}
        >
          <Shield size={13} style={{ color: accentColor }} aria-hidden="true" />
          <span className="font-mono">Haversine · 1.2 m/s walk (+5m delay)</span>
        </div>
      </div>
    </div>
  );
}

/* 05. ECU Telemetry TCP Server — 16-Byte Split TCP Packet Bar */
const PACKET_CHUNKS = [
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

const CHUNK_META = {
  1: { border: 'rgba(251, 191, 36, 0.72)', bg: 'rgba(251, 191, 36, 0.14)', text: '#FCD34D' },
  2: { border: 'rgba(96, 165, 250, 0.72)', bg: 'rgba(96, 165, 250, 0.14)', text: '#93C5FD' },
  3: { border: 'rgba(52, 211, 153, 0.72)', bg: 'rgba(52, 211, 153, 0.14)', text: '#6EE7B7' },
};

export function EcuStageArtifact() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 0.35 });
  const [phase, setPhase] = useState(0);
  const timersRef = useRef([]);

  const runSequence = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase(3);
      return;
    }
    setPhase(0);
    timersRef.current.push(setTimeout(() => setPhase(1), 120));
    timersRef.current.push(setTimeout(() => setPhase(2), 380));
    timersRef.current.push(setTimeout(() => setPhase(3), 660));
  };

  useEffect(() => {
    if (inView) {
      const id = setTimeout(() => runSequence(), 100);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [inView]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const verified = phase === 3;

  return (
    <div ref={containerRef} className="floating-glass-artifact" style={{ maxWidth: '680px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2
            size={15}
            style={{ color: verified ? '#6EE7B7' : 'rgba(255,255,255,0.5)' }}
            aria-hidden="true"
          />
          <span
            className="font-mono"
            style={{
              fontSize: '12.5px',
              fontWeight: 500,
              color: verified ? '#6EE7B7' : 'rgba(255,255,255,0.8)',
            }}
          >
            {verified
              ? 'XOR 0x3A Verified · 16B Frame Locked'
              : `Reassembling TCP Fragment ${phase}/3...`}
          </span>
        </div>

        <button type="button" onClick={runSequence} className="glass-pill-btn pressable">
          <RotateCcw size={13} aria-hidden="true" />
          <span>Replay Split Stream</span>
        </button>
      </div>

      {/* 16-byte Wire Row grouped by arrival fragment */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
          gap: '6px',
          marginBottom: '12px',
        }}
        aria-label="16-byte split TCP reassembly visualizer"
      >
        {PACKET_CHUNKS.map((item, idx) => {
          const arrived = item.chunk <= phase;
          const tone = CHUNK_META[item.chunk];
          return (
            <div
              key={idx}
              style={{
                padding: '8px 0',
                borderRadius: '9px',
                textAlign: 'center',
                background: arrived ? tone.bg : 'rgba(255, 255, 255, 0.04)',
                border: `1px solid ${arrived ? tone.border : 'rgba(255, 255, 255, 0.1)'}`,
                opacity: arrived ? 1 : 0.35,
                transform: arrived ? 'translateY(0)' : 'translateY(3px)',
                transition: 'opacity 180ms var(--ease-out), transform 180ms var(--ease-out), border-color 180ms var(--ease-out)',
              }}
            >
              <div className="font-mono" style={{ fontSize: '12.5px', fontWeight: 500, color: '#FFFFFF' }}>
                {item.hex}
              </div>
              <div className="font-mono" style={{ fontSize: '10px', color: arrived ? tone.text : 'rgba(255,255,255,0.5)' }}>
                C{item.chunk}
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="font-mono"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '8px',
          fontSize: '11.5px',
          color: 'rgba(255, 255, 255, 0.65)',
        }}
      >
        <span>C1 [0–4] · C2 [5–10] · C3 [11–15]</span>
        <span>8 Worker Threads · 50k Packets Clean</span>
      </div>
    </div>
  );
}
