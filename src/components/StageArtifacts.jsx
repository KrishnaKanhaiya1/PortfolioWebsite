import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence, useInView } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Minus,
  Pause,
  Plane,
  Play,
  Plus,
  RotateCcw,
  Shield,
  Wifi,
} from 'lucide-react';
import { playConfirm, playTick } from '../utils/sound';

/* ============================================================================
   01. ARVO FRONTDESK — Bright Daylight Linear Support Workspace
============================================================================ */
export function ArvoStageArtifact() {
  const [raceState, setRaceState] = useState('idle'); // 'idle' | 'claiming' | 'settled'
  const [slaMode, setSlaMode] = useState('active'); // 'active' | 'paused'
  const timersRef = useRef([]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const triggerClaim = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (raceState === 'settled') {
      playTick();
      setRaceState('idle');
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      playConfirm();
      setRaceState('settled');
      return;
    }
    playTick();
    setRaceState('claiming');
    timersRef.current.push(
      setTimeout(() => {
        playConfirm();
        setRaceState('settled');
      }, 260)
    );
  };

  const queueItems = [
    { id: '#402', title: 'Enterprise Billing', tag: 'Urgent', active: true },
    { id: '#401', title: 'API Webhook Retry', tag: 'Open', active: false },
    { id: '#399', title: 'Invoice Export', tag: 'Pending', active: false },
  ];

  return (
    <div className="arvo-workspace-shell" style={{ maxWidth: '940px', width: '100%' }}>
      {/* Left Queue Sidebar (>= 680px) */}
      <aside className="arvo-sidebar" aria-label="Ticket inbox">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <span style={{ fontSize: '12.5px', fontWeight: 600, color: '#0D0E12' }}>Inbox</span>
          <span
            className="font-mono"
            style={{
              fontSize: '11px',
              padding: '2px 7px',
              borderRadius: '999px',
              background: '#ECEEF2',
              color: '#525660',
            }}
          >
            3
          </span>
        </div>

        <div style={{ display: 'grid', gap: '5px' }}>
          {queueItems.map((item) => (
            <div
              key={item.id}
              style={{
                padding: '9px 10px',
                borderRadius: '10px',
                background: item.active ? '#EFF4FF' : 'transparent',
                border: `1px solid ${item.active ? '#BFDBFE' : 'transparent'}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '2px',
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '11px',
                    color: item.active ? '#2563EB' : '#7C808B',
                    fontWeight: 500,
                  }}
                >
                  {item.id}
                </span>
                <span style={{ fontSize: '10.5px', color: '#7C808B' }}>{item.tag}</span>
              </div>
              <div
                style={{
                  fontSize: '12.5px',
                  fontWeight: item.active ? 600 : 500,
                  color: '#0D0E12',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {item.title}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: '14px',
            borderTop: '1px solid rgba(13, 14, 18, 0.08)',
          }}
        >
          <div className="font-mono" style={{ fontSize: '10.5px', color: '#7C808B' }}>
            SLA SCHEDULE
          </div>
          <div style={{ fontSize: '12px', fontWeight: 500, color: '#0D0E12', marginTop: '2px' }}>
            Mon–Fri 09:30–18:30 IST
          </div>
        </div>
      </aside>

      {/* Main Ticket Canvas */}
      <div className="arvo-main">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            paddingBottom: '14px',
            borderBottom: '1px solid rgba(13, 14, 18, 0.08)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '15px', fontWeight: 600, color: '#0D0E12' }}>
              #402 · Enterprise Billing
            </span>
            <span
              className="font-mono"
              style={{
                fontSize: '11px',
                padding: '3px 9px',
                borderRadius: '999px',
                background: raceState === 'idle' ? '#EFF6FF' : '#ECFDF5',
                color: raceState === 'idle' ? '#1D4ED8' : '#047857',
                border: `1px solid ${raceState === 'idle' ? '#BFDBFE' : '#A7F3D0'}`,
                fontWeight: 500,
              }}
            >
              {raceState === 'idle' ? 'v1 · Open' : 'v2 · Owned by Meera'}
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <span
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '11.5px',
                color: slaMode === 'active' ? '#047857' : '#B45309',
              }}
            >
              <Clock size={12.5} aria-hidden="true" />
              {slaMode === 'active' ? '02h 00m left' : 'Paused to Mon 09:30'}
            </span>

            <div className="light-seg" role="group" aria-label="IST SLA clock toggle">
              {[
                { id: 'active', label: 'Fri 16:30 Active' },
                { id: 'paused', label: 'Fri 18:30 Paused' },
              ].map((opt) => {
                const active = slaMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playTick();
                      setSlaMode(opt.id);
                    }}
                    className={`light-seg-btn pressable ${active ? 'active' : ''}`}
                  >
                    {active && (
                      <Motion.span
                        layoutId="arvo-light-sla"
                        className="light-seg-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      />
                    )}
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: '12px',
            background: '#F8F9FB',
            border: '1px solid rgba(13, 14, 18, 0.08)',
          }}
        >
          <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#525660', marginBottom: '3px' }}>
            Customer · Enterprise Account
          </div>
          <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.5, color: '#0D0E12' }}>
            &ldquo;Double charge appeared on our Q4 renewal invoice—need refund confirmation before
            5 PM.&rdquo;
          </p>
        </div>

        <div style={{ display: 'grid', gap: '8px' }} aria-live="polite">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '10px 12px',
              borderRadius: '12px',
              background: raceState !== 'idle' ? '#ECFDF5' : '#FFFFFF',
              border: `1px solid ${raceState !== 'idle' ? '#A7F3D0' : 'rgba(13, 14, 18, 0.1)'}`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '999px',
                  display: 'grid',
                  placeItems: 'center',
                  background: '#D1FAE5',
                  color: '#065F46',
                  fontSize: '11px',
                  fontWeight: 600,
                }}
              >
                MK
              </span>
              <span style={{ fontSize: '13.5px', fontWeight: 500, color: '#0D0E12' }}>
                Meera Nair <span style={{ color: '#7C808B', fontSize: '12px' }}>· t=0ms</span>
              </span>
            </div>

            <span
              className="font-mono"
              style={{
                fontSize: '11.5px',
                fontWeight: 500,
                color: raceState !== 'idle' ? '#047857' : '#525660',
              }}
            >
              {raceState === 'idle' ? 'Ready to claim' : 'v1 -> v2 Locked'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '10px 12px',
              borderRadius: '12px',
              background: raceState === 'settled' ? '#FFFBEB' : '#FFFFFF',
              border: `1px solid ${
                raceState === 'settled' ? '#FDE68A' : 'rgba(13, 14, 18, 0.1)'
              }`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '999px',
                  display: 'grid',
                  placeItems: 'center',
                  background: '#FEF3C7',
                  color: '#92400E',
                  fontSize: '11px',
                  fontWeight: 600,
                }}
              >
                RS
              </span>
              <span style={{ fontSize: '13.5px', fontWeight: 500, color: '#0D0E12' }}>
                Rahul Sharma <span style={{ color: '#7C808B', fontSize: '12px' }}>· t=+40ms</span>
              </span>
            </div>

            <span
              className="font-mono"
              style={{
                fontSize: '11px',
                padding: '2px 8px',
                borderRadius: '999px',
                background: raceState === 'settled' ? '#FEF3C7' : '#F3F4F6',
                color: raceState === 'settled' ? '#92400E' : '#525660',
                fontWeight: 500,
              }}
            >
              {raceState === 'settled' ? 'HTTP 409 · CAS Protected' : 'Ready to claim'}
            </span>
          </div>

          {raceState === 'settled' && (
            <Motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 12px',
                borderRadius: '10px',
                background: '#FFFBEB',
                border: '1px solid #FDE68A',
                fontSize: '12.5px',
                color: '#78350F',
              }}
            >
              <Info size={14} style={{ flexShrink: 0, color: '#B45309' }} aria-hidden="true" />
              <span>
                Meera claimed this 40ms ago — view her reply draft instead of sending a duplicate.
              </span>
            </Motion.div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            paddingTop: '6px',
          }}
        >
          <button
            type="button"
            onClick={triggerClaim}
            data-testid="arvo-simulate-btn"
            className="btn-obsidian pressable"
            style={{ minHeight: '40px' }}
          >
            {raceState === 'settled' ? (
              <>
                <RotateCcw size={13.5} aria-hidden="true" />
                <span>Reset Workspace</span>
              </>
            ) : (
              <>
                <Play size={12.5} aria-hidden="true" />
                <span>Simulate Simultaneous Claim</span>
              </>
            )}
          </button>

          <span style={{ fontSize: '12px', color: '#7C808B' }}>
            Compare-And-Swap ticket locking
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   02. SMARTTOUR — TravelAnimator-Grade Kerala Route Scrubber + Flighty Card
============================================================================ */
const KERALA_DAYS = {
  1: {
    routeTitle: 'Kochi → Munnar',
    totalKm: 128,
    elevStart: 12,
    elevEnd: 1532,
    duration: '4h 10m',
    activePathD: 'M 52 74 Q 94 46 136 58 Q 190 74 242 76',
    stops: [
      { time: '08:30', name: 'Kochi Coastal Start', status: 'Route Ready' },
      { time: '12:15', name: 'Athirappilly Falls', status: 'Weather Synced' },
      { time: '16:00', name: 'Munnar Tea Estates', status: 'Cached Offline' },
    ],
  },
  2: {
    routeTitle: 'Munnar → Alleppey',
    totalKm: 172,
    elevStart: 1532,
    elevEnd: 4,
    duration: '4h 45m',
    activePathD: 'M 242 76 C 232 132 184 168 116 178',
    stops: [
      { time: '08:30', name: 'High Range Descent', status: 'Route Ready' },
      { time: '12:15', name: 'Kuttanad Backwaters', status: 'Weather Synced' },
      { time: '16:00', name: 'Alleppey Jetty', status: 'Cached Offline' },
    ],
  },
};

export function SmartTourStageArtifact() {
  const [day, setDay] = useState(1);
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0.35);
  const [pathLength, setPathLength] = useState(210);
  const [navMarker, setNavMarker] = useState({ x: 52, y: 74, angle: 0 });

  const mapCardRef = useRef(null);
  const routePathRef = useRef(null);
  const inView = useInView(mapCardRef, { amount: 0.2 });
  const data = KERALA_DAYS[day];

  // Measure active SVG route path length cleanly when switching days
  useLayoutEffect(() => {
    const pathEl = routePathRef.current;
    if (!pathEl) return;
    const len = pathEl.getTotalLength();
    setPathLength(len);
  }, [day]);

  // Smooth 4.5s loop with requestAnimationFrame (respects prefers-reduced-motion)
  useEffect(() => {
    if (!playing || !inView) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let rafId = 0;
    let last = performance.now();
    const cycleMs = 4500;

    const tick = (now) => {
      const dt = now - last;
      last = now;
      setProgress((prev) => {
        const next = prev + dt / cycleMs;
        return next > 1 ? next - 1 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, inView]);

  // Compute exact SVG getPointAtLength() coordinates & heading angle for directional marker
  useEffect(() => {
    const pathEl = routePathRef.current;
    if (!pathEl || pathLength <= 0) return;

    const dist = Math.max(0, Math.min(pathLength, progress * pathLength));
    const p1 = pathEl.getPointAtLength(dist);
    const lookDist = dist + 2 <= pathLength ? dist + 2 : Math.max(0, dist - 2);
    const p2 = pathEl.getPointAtLength(lookDist);
    const dx = dist + 2 <= pathLength ? p2.x - p1.x : p1.x - p2.x;
    const dy = dist + 2 <= pathLength ? p2.y - p1.y : p1.y - p2.y;
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

    setNavMarker({ x: p1.x, y: p1.y, angle });
  }, [progress, pathLength, day]);

  const currentKm = Math.round(progress * data.totalKm);
  const currentElev = Math.round(data.elevStart + progress * (data.elevEnd - data.elevStart));

  const handleScrub = (e) => {
    const pct = Number(e.target.value);
    setPlaying(false);
    setProgress(pct / 100);
  };

  return (
    <div className="smarttour-split-grid" style={{ maxWidth: '980px', width: '100%' }}>
      {/* Left: Interactive Kerala Topographic Route Replay Canvas */}
      <div ref={mapCardRef} className="smarttour-map-card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            marginBottom: '10px',
          }}
        >
          <span
            data-testid="smarttour-hud"
            className="font-mono tabular-nums"
            style={{
              fontSize: '11.5px',
              fontWeight: 600,
              padding: '4px 10px',
              borderRadius: '999px',
              background: '#E8F3EB',
              color: '#14532D',
              border: '1px solid rgba(21, 128, 61, 0.18)',
            }}
          >
            {data.routeTitle} · {currentKm} / {data.totalKm} km · Elev {currentElev.toLocaleString('en-IN')}m
          </span>

          <span
            style={{
              fontSize: '11px',
              padding: '3px 9px',
              borderRadius: '999px',
              background: '#DCFCE7',
              color: '#166534',
              fontWeight: 500,
            }}
          >
            Western Ghats
          </span>
        </div>

        <svg
          viewBox="0 0 320 205"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          aria-label="Kerala interactive route replay across Kochi, Athirappilly, Munnar, and Alleppey"
        >
          <defs>
            <radialGradient id="munnarHillWash" cx="76%" cy="38%" r="48%">
              <stop offset="0%" stopColor="rgba(22, 163, 74, 0.16)" />
              <stop offset="100%" stopColor="rgba(22, 163, 74, 0)" />
            </radialGradient>
            <linearGradient id="arabianSeaWash" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(14, 116, 144, 0.12)" />
              <stop offset="100%" stopColor="rgba(14, 116, 144, 0)" />
            </linearGradient>
          </defs>

          {/* Subtle Arabian Sea Shoreline Tint */}
          <path
            d="M 0 0 L 58 0 C 50 58, 64 112, 82 156 C 92 178, 108 194, 126 205 L 0 205 Z"
            fill="url(#arabianSeaWash)"
          />
          <circle cx="242" cy="76" r="82" fill="url(#munnarHillWash)" />

          {/* Western Ghats Elevation Contours */}
          <g fill="none" stroke="rgba(16, 85, 56, 0.12)" strokeWidth="1.15">
            <path d="M16,182 C70,152 88,108 134,84 C180,62 246,88 308,42" />
            <path d="M26,198 C88,166 112,122 162,100 C212,78 258,100 314,64" />
            <path d="M166,18 C222,34 264,66 302,118" />
            <path d="M196,12 C242,28 278,58 312,96" />
            <path d="M20,72 C56,90 80,118 86,158" />
          </g>

          {/* Coastline Stroke */}
          <path
            d="M 48 16 C 44 64, 58 112, 74 156 C 84 180, 100 194, 118 202"
            fill="none"
            stroke="rgba(14, 116, 144, 0.24)"
            strokeWidth="2.2"
          />

          {/* Full Dashed Trail */}
          <path
            d="M 52 74 Q 94 46 136 58 Q 190 74 242 76 C 232 132 184 168 116 178"
            fill="none"
            stroke="rgba(16, 62, 42, 0.22)"
            strokeWidth="2.4"
            strokeDasharray="4 4"
          />

          {/* Active Route Driven by Exact Path Length + Progress */}
          <path
            ref={routePathRef}
            data-testid="smarttour-route-path"
            d={data.activePathD}
            fill="none"
            stroke="#15803D"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray={pathLength}
            strokeDashoffset={pathLength * (1 - progress)}
          />

          {/* Station Pins */}
          {[
            { label: 'Kochi', x: 52, y: 74, lx: 44, ly: 60 },
            { label: 'Athirappilly', x: 136, y: 58, lx: 120, ly: 43 },
            { label: 'Munnar', x: 242, y: 76, lx: 252, ly: 78 },
            { label: 'Alleppey', x: 116, y: 178, lx: 130, ly: 182 },
          ].map((pin) => (
            <g key={pin.label}>
              <circle cx={pin.x} cy={pin.y} r="4.5" fill="#FFFFFF" stroke="#15803D" strokeWidth="2.2" />
              <text
                x={pin.lx}
                y={pin.ly}
                fontSize="10.5"
                fontWeight="600"
                fill="#1E3A2F"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {pin.label}
              </text>
            </g>
          ))}

          {/* Directional Navigation Chevron Tracked along SVG Path */}
          <g
            data-testid="smarttour-chevron"
            data-x={navMarker.x.toFixed(1)}
            data-y={navMarker.y.toFixed(1)}
            transform={`translate(${navMarker.x}, ${navMarker.y}) rotate(${navMarker.angle})`}
          >
            <circle r="11" fill="rgba(22, 163, 74, 0.22)" />
            <circle r="7.5" fill="#15803D" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M -2.5 -3 L 3.8 0 L -2.5 3 L -1 0 Z" fill="#FFFFFF" />
          </g>
        </svg>

        {/* Bottom Interactive Scrubber Controls */}
        <div
          style={{
            marginTop: '10px',
            paddingTop: '10px',
            borderTop: '1px solid rgba(16, 62, 42, 0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <button
            type="button"
            onClick={() => {
              playTick();
              setPlaying((p) => !p);
            }}
            aria-label={playing ? 'Pause route replay' : 'Play route replay'}
            data-testid="smarttour-play-toggle"
            className="pressable"
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '999px',
              background: '#14532D',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
          </button>

          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(progress * 100)}
            onChange={handleScrub}
            aria-label="Scrub Kerala route timeline"
            data-testid="smarttour-scrubber"
            className="smarttour-scrubber"
          />

          <span
            className="font-mono tabular-nums"
            style={{ fontSize: '11px', color: '#14532D', minWidth: '34px', textAlign: 'right', fontWeight: 600 }}
          >
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>

      {/* Right: Tactile Flighty-Style White Itinerary Card */}
      <div className="smarttour-itinerary-card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            paddingBottom: '12px',
            borderBottom: '1px solid rgba(13, 14, 18, 0.08)',
          }}
        >
          <span
            data-testid="smarttour-status-pill"
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              padding: '4px 10px',
              borderRadius: '999px',
              background: airplaneMode ? '#FEF3C7' : '#ECFDF5',
              color: airplaneMode ? '#92400E' : '#047857',
              fontWeight: 500,
              whiteSpace: 'nowrap',
            }}
          >
            {airplaneMode ? <Plane size={12} aria-hidden="true" /> : <Wifi size={12} aria-hidden="true" />}
            {airplaneMode ? 'Offline · IndexedDB (0ms)' : 'Online · Zod Validated'}
          </span>

          {/* Tactile iOS Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={airplaneMode}
            data-testid="smarttour-airplane-switch"
            onClick={() => {
              playTick();
              setAirplaneMode((v) => !v);
            }}
            className="pressable"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px 4px 4px 10px',
              borderRadius: '999px',
              border: '1px solid rgba(13, 14, 18, 0.12)',
              background: '#F8F9FB',
              fontSize: '12px',
              fontWeight: 500,
              color: '#0D0E12',
            }}
          >
            <span>Airplane Mode</span>
            <span
              aria-hidden="true"
              style={{
                position: 'relative',
                width: '36px',
                height: '20px',
                borderRadius: '999px',
                background: airplaneMode ? '#D97706' : 'rgba(13, 14, 18, 0.18)',
                transition: 'background-color 180ms ease',
              }}
            >
              <Motion.span
                animate={{ x: airplaneMode ? 16 : 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                style={{
                  position: 'absolute',
                  top: '2px',
                  left: '2px',
                  width: '16px',
                  height: '16px',
                  borderRadius: '999px',
                  background: '#FFFFFF',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.22)',
                }}
              />
            </span>
          </button>
        </div>

        {airplaneMode && (
          <div
            data-testid="smarttour-offline-banner"
            className="font-mono"
            style={{
              padding: '7px 11px',
              borderRadius: '10px',
              background: '#FFFBEB',
              border: '1px solid #FDE68A',
              color: '#92400E',
              fontSize: '11.5px',
            }}
          >
            Serving cached route locally (0ms)
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div className="light-seg" role="group" aria-label="SmartTour route day toggle">
            {[
              { id: 1, label: 'Day 01' },
              { id: 2, label: 'Day 02' },
            ].map((item) => {
              const active = day === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playTick();
                    setDay(item.id);
                    setProgress(0.28);
                  }}
                  className={`light-seg-btn pressable ${active ? 'active' : ''}`}
                >
                  {active && (
                    <Motion.span
                      layoutId="smarttour-light-day"
                      className="light-seg-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono" style={{ fontSize: '11px', color: '#7C808B' }}>
            {data.duration}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <Motion.div
            key={day}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            style={{ display: 'grid', gap: '7px' }}
          >
            {data.stops.map((stop) => (
              <div
                key={stop.time}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '6px 10px',
                  padding: '9px 11px',
                  borderRadius: '11px',
                  background: '#F8F9FB',
                  border: '1px solid rgba(13, 14, 18, 0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={12.5} style={{ color: '#15803D', flexShrink: 0 }} aria-hidden="true" />
                  <span className="font-mono" style={{ fontSize: '11.5px', color: '#525660' }}>
                    {stop.time}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 500, color: '#0D0E12' }}>
                    {stop.name}
                  </span>
                </div>
                <span className="font-mono" style={{ fontSize: '11px', color: '#525660' }}>
                  {stop.status}
                </span>
              </div>
            ))}
          </Motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
   03. SMART INCENTIVE CALCULATOR — Sculpted Stone Studio
============================================================================ */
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
    <div className="incentive-daylight-card">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '13px', fontWeight: 600, color: '#0D0E12' }}>
          Sales Rep Payout Simulator
        </span>
        <span
          className="font-mono"
          style={{
            fontSize: '11px',
            padding: '3px 9px',
            borderRadius: '999px',
            background: '#F4F3EE',
            color: '#525660',
            border: '1px solid rgba(13, 14, 18, 0.08)',
          }}
        >
          Product Concept
        </span>
      </div>

      <div>
        <div
          data-testid="incentive-payout"
          className="font-mono tabular-nums"
          style={{
            fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: '#0D0E12',
            lineHeight: 1.1,
          }}
        >
          ₹{payout.toLocaleString('en-IN')}
        </div>
        <div style={{ fontSize: '13px', color: '#525660', marginTop: '4px' }}>
          {currentSlab.label} Cars Tier · ₹{currentSlab.rate.toLocaleString('en-IN')} / car retroactive
        </div>
      </div>

      {/* 4 Crisp Vertical Cobalt Slab Bars */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          alignItems: 'end',
          gap: '10px',
          height: '128px',
          paddingTop: '10px',
        }}
      >
        {SLABS.map((slab) => {
          const active = slab.id === currentSlab.id;
          return (
            <button
              key={slab.id}
              type="button"
              onClick={() => {
                playTick();
                setUnits(slab.min);
              }}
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
                  height: active ? slab.h + 8 : slab.h,
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                style={{
                  width: '100%',
                  borderRadius: '10px 10px 6px 6px',
                  background: active
                    ? 'linear-gradient(180deg, #4F6BFF 0%, #2546F5 100%)'
                    : '#E8EBF4',
                  boxShadow: active ? '0 10px 24px -6px rgba(37, 70, 245, 0.38)' : 'none',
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
                    color: active ? '#FFFFFF' : '#525660',
                  }}
                >
                  ₹{(slab.rate / 1000).toFixed(slab.rate % 1000 ? 1 : 0)}k
                </span>
              </Motion.div>
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  color: active ? '#0D0E12' : '#7C808B',
                  fontWeight: active ? 600 : 400,
                }}
              >
                {slab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stepper + Slider Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          type="button"
          onClick={() => {
            playTick();
            setUnits((u) => Math.max(1, u - 1));
          }}
          aria-label="Decrease units sold"
          className="pressable"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '999px',
            border: '1px solid rgba(13, 14, 18, 0.14)',
            background: '#F8F9FB',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
            color: '#0D0E12',
          }}
        >
          <Minus size={14} />
        </button>

        <input
          aria-label="Monthly Units Sold"
          type="range"
          min={1}
          max={15}
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="daylight-range-slider"
        />

        <button
          type="button"
          onClick={() => {
            playTick();
            setUnits((u) => Math.min(15, u + 1));
          }}
          aria-label="Increase units sold"
          data-testid="incentive-plus"
          className="pressable"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '999px',
            border: '1px solid rgba(13, 14, 18, 0.14)',
            background: '#F8F9FB',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
            color: '#0D0E12',
          }}
        >
          <Plus size={14} />
        </button>

        <span
          className="font-mono tabular-nums"
          style={{ fontSize: '12.5px', fontWeight: 600, color: '#0D0E12', minWidth: '58px', textAlign: 'right' }}
        >
          {units} cars
        </span>
      </div>

      {/* Human Motivation Nudge Bar */}
      <div
        style={{
          padding: '10px 14px',
          borderRadius: '12px',
          background: nextSlab ? '#ECFDF5' : '#EFF4FF',
          color: nextSlab ? '#065F46' : '#1E40AF',
          fontSize: '12.5px',
          fontWeight: 500,
        }}
      >
        {nextSlab
          ? `${remaining} more ${remaining === 1 ? 'sale' : 'sales'} triggers ₹${nextSlab.rate.toLocaleString('en-IN')}/car retroactively — +₹${jump.toLocaleString('en-IN')} instant jump.`
          : 'Top slab unlocked — maximum ₹8,000/car applied across all deliveries.'}
      </div>
    </div>
  );
}

/* ============================================================================
   04. COASTGUARD AI — Concentric Coastal Surge Radar + 20-Tick LED Bar
============================================================================ */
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
  const r = 34;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference * (1 - score);
  const accentColor = elevated ? '#F59E0B' : '#2DD4BF';
  const litTicks = Math.round(score * 20);

  return (
    <div style={{ width: '100%', display: 'grid', gap: '14px', position: 'relative', zIndex: 2 }}>
      {/* Crisp Precision Vector Kochi Radar Frame */}
      <div
        style={{
          position: 'relative',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          background: '#070E16',
          padding: '12px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '6px',
          }}
        >
          <span className="font-mono" style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.62)' }}>
            KOCHI SHORELINE · 10.0°N, 76.22°E
          </span>
          <span
            className="font-mono"
            style={{
              fontSize: '10.5px',
              padding: '2px 8px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.08)',
              color: accentColor,
            }}
          >
            1.2 m/s · Haversine Route
          </span>
        </div>

        <svg viewBox="0 0 360 155" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <radialGradient id="surgeHeatCoral" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(249, 115, 22, 0.42)" />
              <stop offset="55%" stopColor="rgba(245, 158, 11, 0.18)" />
              <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
            </radialGradient>
            <radialGradient id="surgeHeatTeal" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(45, 212, 191, 0.36)" />
              <stop offset="55%" stopColor="rgba(16, 185, 129, 0.14)" />
              <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
            </radialGradient>
          </defs>

          {/* Subtle Coordinate Grid */}
          <g stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1">
            <line x1="0" y1="38" x2="360" y2="38" />
            <line x1="0" y1="78" x2="360" y2="78" />
            <line x1="0" y1="118" x2="360" y2="118" />
            <line x1="90" y1="0" x2="90" y2="155" />
            <line x1="180" y1="0" x2="180" y2="155" />
            <line x1="270" y1="0" x2="270" y2="155" />
          </g>

          {/* Stylized Kochi Coastline & Backwater Channels */}
          <path
            d="M 110 0 C 122 36, 134 74, 152 108 C 162 128, 178 142, 198 155 L 360 155 L 360 0 Z"
            fill="rgba(30, 41, 59, 0.45)"
          />
          <path
            d="M 110 0 C 122 36, 134 74, 152 108 C 162 128, 178 142, 198 155"
            fill="none"
            stroke="rgba(148, 163, 184, 0.35)"
            strokeWidth="2"
          />

          {/* Radar Sweep Rings */}
          <circle cx="136" cy="78" r="38" fill="none" stroke="rgba(148, 163, 184, 0.16)" />
          <circle cx="136" cy="78" r="68" fill="none" stroke="rgba(148, 163, 184, 0.09)" />
          <g className="radar-sweep-group" style={{ transformOrigin: '136px 78px' }}>
            <line
              x1="136"
              y1="78"
              x2="202"
              y2="52"
              stroke={accentColor}
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          {/* Precision Concentric Coastal Surge Heat-Ring (Contracts smoothly toward coastline) */}
          <Motion.g
            animate={{ scale: bioshield ? 0.46 : 1 }}
            transition={{ type: 'spring', stiffness: 190, damping: 24 }}
            style={{ transformOrigin: '132px 78px' }}
          >
            <circle
              cx="132"
              cy="78"
              r="58"
              fill={bioshield ? 'url(#surgeHeatTeal)' : 'url(#surgeHeatCoral)'}
            />
            <circle
              cx="132"
              cy="78"
              r="42"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.42"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <circle
              cx="132"
              cy="78"
              r="24"
              fill={bioshield ? 'rgba(45, 212, 191, 0.16)' : 'rgba(249, 115, 22, 0.2)'}
              stroke={accentColor}
              strokeOpacity="0.72"
              strokeWidth="1.4"
            />
          </Motion.g>

          {/* Evacuation Haversine Route */}
          <path
            d="M 132 78 L 254 58"
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="svg-route-dash"
          />

          <circle cx="132" cy="78" r="5" fill={accentColor} stroke="#070E16" strokeWidth="2" />
          <text x="58" y="138" fontSize="10" fill="rgba(255,255,255,0.68)" fontFamily="JetBrains Mono, monospace">
            SURGE RING
          </text>

          <circle cx="254" cy="58" r="5" fill="#6EE7B7" stroke="#070E16" strokeWidth="2" />
          <text x="264" y="62" fontSize="10" fill="#6EE7B7" fontFamily="JetBrains Mono, monospace">
            SAFE SHELTER
          </text>
        </svg>
      </div>

      {/* Bottom Risk HUD Overlay + 20-Tick Segmented LED Bar */}
      <div className="floating-glass-artifact" style={{ padding: '18px 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ position: 'relative', width: '80px', height: '80px', flexShrink: 0 }}>
              <svg viewBox="0 0 82 82" style={{ width: '80px', height: '80px', transform: 'rotate(-90deg)' }}>
                <circle cx="41" cy="41" r={r} fill="none" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="7" />
                <Motion.circle
                  cx="41"
                  cy="41"
                  r={r}
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="7"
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
                <span
                  data-testid="coastguard-score"
                  className="font-mono tabular-nums"
                  style={{ fontSize: '16.5px', fontWeight: 600, color: '#FFFFFF' }}
                >
                  {score.toFixed(2)}
                </span>
                <span className="font-mono" style={{ fontSize: '9.5px', color: 'rgba(255,255,255,0.6)' }}>
                  / 1.00
                </span>
              </div>
            </div>

            <div>
              <div className="font-mono" style={{ fontSize: '11px', fontWeight: 600, color: accentColor }}>
                {elevated ? 'HIGH RISK · 2.1m TIDE' : 'MODERATE · BIOSHIELD ACTIVE'}
              </div>
              <div style={{ fontSize: '13.5px', fontWeight: 500, color: '#FFFFFF', marginTop: '2px' }}>
                {bioshield ? '50m mangrove cut risk by -0.35' : '15m belt · 180mm rainfall'}
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'rgba(255,255,255,0.64)', marginTop: '3px' }}>
                <Shield size={12} style={{ color: accentColor }} aria-hidden="true" />
                <span>+5m alert delay included</span>
              </div>
            </div>
          </div>

          <div className="glass-seg" role="group" aria-label="Mangrove belt width toggle">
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
                    playTick();
                    setBioshield(opt.id);
                  }}
                  className={`glass-seg-btn pressable ${active ? 'active' : ''}`}
                >
                  {active && (
                    <Motion.span
                      layoutId="coastguard-radar-pill"
                      className="glass-seg-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  )}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 20-Tick Precision Segmented LED Risk Bar */}
        <div
          data-testid="coastguard-led-bar"
          className="coastguard-led-bar"
          role="img"
          aria-label={`Flood severity meter: ${litTicks} of 20 LED segments lit`}
        >
          {Array.from({ length: 20 }, (_, i) => {
            const lit = i < litTicks;
            return (
              <span
                key={i}
                data-lit={lit ? 'true' : 'false'}
                className={`coastguard-led-tick ${lit ? (elevated ? 'lit-coral' : 'lit-emerald') : ''}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   05. ECU TELEMETRY TCP SERVER — Instrument Diagnostics HUD
============================================================================ */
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

  const runSequence = (userTriggered = false) => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (userTriggered) playConfirm();
      setPhase(3);
      return;
    }
    if (userTriggered) playTick();
    setPhase(0);
    timersRef.current.push(setTimeout(() => setPhase(1), 120));
    timersRef.current.push(setTimeout(() => setPhase(2), 380));
    timersRef.current.push(
      setTimeout(() => {
        if (userTriggered) playConfirm();
        setPhase(3);
      }, 660)
    );
  };

  useEffect(() => {
    if (inView) {
      const id = setTimeout(() => runSequence(false), 100);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [inView]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const verified = phase === 3;

  return (
    <div ref={containerRef} className="floating-glass-artifact" style={{ maxWidth: '720px' }}>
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
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <CheckCircle2
              size={14}
              style={{ color: verified ? '#6EE7B7' : 'rgba(255,255,255,0.5)' }}
              aria-hidden="true"
            />
            <span
              data-testid="ecu-xor-status"
              className="font-mono"
              style={{ fontSize: '12px', fontWeight: 500, color: verified ? '#6EE7B7' : '#FFFFFF' }}
            >
              {verified ? 'XOR 0x3A Verified' : `Stream Chunk ${phase}/3...`}
            </span>
          </div>

          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '11px',
              color: 'rgba(255,255,255,0.68)',
            }}
          >
            <span>
              <i style={{ display: 'inline-block', width: 6, height: 6, borderRadius: 9, background: '#FBBF24', marginRight: 5 }} />
              RPM
            </span>
            <span>
              <i style={{ display: 'inline-block', width: 6, height: 6, borderRadius: 9, background: '#60A5FA', marginRight: 5 }} />
              COOLANT
            </span>
            <span>
              <i style={{ display: 'inline-block', width: 6, height: 6, borderRadius: 9, background: '#34D399', marginRight: 5 }} />
              VOLT
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => runSequence(true)}
          data-testid="ecu-replay-btn"
          className="glass-pill-btn pressable"
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>Replay Split Stream</span>
        </button>
      </div>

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
                padding: '7px 0',
                borderRadius: '8px',
                textAlign: 'center',
                background: arrived ? tone.bg : 'rgba(255, 255, 255, 0.04)',
                border: `1px solid ${arrived ? tone.border : 'rgba(255, 255, 255, 0.1)'}`,
                opacity: arrived ? 1 : 0.34,
                transform: arrived ? 'translateY(0)' : 'translateY(3px)',
                transition: 'opacity 180ms var(--ease-out), transform 180ms var(--ease-out)',
              }}
            >
              <div className="font-mono" style={{ fontSize: '12px', fontWeight: 500, color: '#FFFFFF' }}>
                {item.hex}
              </div>
              <div className="font-mono" style={{ fontSize: '9.5px', color: arrived ? tone.text : 'rgba(255,255,255,0.5)' }}>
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
          fontSize: '11px',
          color: 'rgba(255, 255, 255, 0.65)',
        }}
      >
        <span>C1 [0–4] · C2 [5–10] · C3 [11–15]</span>
        <span>8 Worker Threads · 50k Packets Verified</span>
      </div>
    </div>
  );
}
