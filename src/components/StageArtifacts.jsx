import { useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence, useInView } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Minus,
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
        {/* Top Bar: Ticket Title + Version + IST Clock Switch */}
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

        {/* Realistic Customer Message Bubble */}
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

        {/* Simultaneous Agents & Optimistic Outcome */}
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

        {/* Action Footer Inside Workspace */}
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
          <button type="button" onClick={triggerClaim} className="btn-obsidian pressable" style={{ minHeight: '40px' }}>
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
   02. SMARTTOUR — Sunlit Kerala Topographic Map + Flighty White Itinerary
============================================================================ */
const KERALA_DAYS = {
  1: {
    routeTitle: 'Kochi -> Munnar · 128 km',
    telemetry: '128 km · 4h 10m',
    marker: { cx: 196, cy: 76 },
    pathProgress: 0.66,
    activePathD: 'M 54 68 Q 92 48 122 58 Q 162 72 196 76',
    stops: [
      { time: '08:30', name: 'Kochi Coastal Start', status: 'Route Ready' },
      { time: '12:15', name: 'Athirappilly Falls', status: 'Weather Synced' },
      { time: '16:00', name: 'Munnar Tea Estates', status: 'Cached Offline' },
    ],
  },
  2: {
    routeTitle: 'Munnar -> Alleppey · 172 km',
    telemetry: '172 km · 4h 45m',
    marker: { cx: 118, cy: 176 },
    pathProgress: 1,
    activePathD: 'M 196 76 Q 178 134 118 176',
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
  const data = KERALA_DAYS[day];

  return (
    <div className="smarttour-split-grid" style={{ maxWidth: '980px', width: '100%' }}>
      {/* Left 55%: Animated Vector Kerala Topographic Route Map */}
      <div className="smarttour-map-card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          <span
            className="font-mono"
            style={{ fontSize: '11.5px', fontWeight: 500, color: '#14532D' }}
          >
            {data.routeTitle}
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
            Western Ghats Corridor
          </span>
        </div>

        <svg
          viewBox="0 0 280 210"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          aria-label="Kerala route map across Kochi, Athirappilly, Munnar, and Alleppey"
        >
          <defs>
            <radialGradient id="munnarHillWash" cx="72%" cy="38%" r="48%">
              <stop offset="0%" stopColor="rgba(22, 163, 74, 0.16)" />
              <stop offset="100%" stopColor="rgba(22, 163, 74, 0)" />
            </radialGradient>
            <linearGradient id="arabianSeaWash" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(14, 116, 144, 0.14)" />
              <stop offset="100%" stopColor="rgba(14, 116, 144, 0)" />
            </linearGradient>
          </defs>

          {/* Arabian Sea Coastline Wash on West */}
          <path
            d="M 0 0 L 52 0 C 46 58, 60 112, 74 156 C 82 180, 96 196, 114 210 L 0 210 Z"
            fill="url(#arabianSeaWash)"
          />

          {/* Soft Munnar Western Ghats Highland Wash */}
          <circle cx="196" cy="78" r="78" fill="url(#munnarHillWash)" />

          {/* Topographic Elevation Contours */}
          <g fill="none" stroke="rgba(16, 85, 56, 0.14)" strokeWidth="1.1">
            <path d="M12,185 C62,155 78,108 118,86 C158,64 218,88 268,42" />
            <path d="M22,202 C82,168 102,124 148,102 C192,80 232,102 274,64" />
            <path d="M142,20 C192,34 228,68 262,118" />
            <path d="M168,14 C210,28 242,58 272,96" />
            <path d="M18,74 C54,90 78,118 82,158" />
          </g>

          {/* Arabian Sea Coastline Stroke */}
          <path
            d="M 48 16 C 44 64, 58 112, 72 156 C 80 180, 96 196, 114 205"
            fill="none"
            stroke="rgba(14, 116, 144, 0.24)"
            strokeWidth="2.4"
          />

          {/* Base Dashed Trail: Kochi -> Athirappilly -> Munnar -> Alleppey */}
          <path
            d="M 54 68 Q 92 48 122 58 Q 162 72 196 76 Q 178 134 118 176"
            fill="none"
            stroke="rgba(16, 62, 42, 0.24)"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />

          {/* Active Animated Route Segment */}
          <Motion.path
            d="M 54 68 Q 92 48 122 58 Q 162 72 196 76 Q 178 134 118 176"
            fill="none"
            stroke="#15803D"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0.4 }}
            animate={{ pathLength: data.pathProgress }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          />

          {/* Station Pins */}
          {[
            { label: 'Kochi', x: 54, y: 68, lx: 46, ly: 55 },
            { label: 'Athirappilly', x: 122, y: 58, lx: 112, ly: 43 },
            { label: 'Munnar', x: 196, y: 76, lx: 205, ly: 78 },
            { label: 'Alleppey', x: 118, y: 176, lx: 132, ly: 180 },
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

          {/* Gliding Glowing Traveler Marker along active route */}
          <circle r="10" fill="rgba(22, 163, 74, 0.24)">
            <animateMotion dur="3.8s" repeatCount="indefinite" path={data.activePathD} />
          </circle>
          <circle r="5" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2">
            <animateMotion dur="3.8s" repeatCount="indefinite" path={data.activePathD} />
          </circle>

          {/* Active Destination Highlight Marker */}
          <Motion.circle
            cx={data.marker.cx}
            cy={data.marker.cy}
            animate={{ cx: data.marker.cx, cy: data.marker.cy }}
            transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
            r="6.5"
            fill="#15803D"
            stroke="#FFFFFF"
            strokeWidth="2.4"
          />
        </svg>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '8px',
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: '11px',
              padding: '3px 9px',
              borderRadius: '999px',
              background: '#EEF5F0',
              color: '#166534',
              border: '1px solid rgba(21, 128, 61, 0.16)',
            }}
          >
            {data.telemetry}
          </span>
          <span className="font-mono" style={{ fontSize: '10.5px', color: '#4B6358' }}>
            Elev. 1,600m
          </span>
        </div>
      </div>

      {/* Right 45%: Daylight Apple/Flighty White Itinerary Card */}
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
            {airplaneMode ? 'Offline · IndexedDB (0ms)' : 'Online · Schema Valid'}
          </span>

          <button
            type="button"
            onClick={() => {
              playTick();
              setAirplaneMode((v) => !v);
            }}
            className="pressable"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              minHeight: '32px',
              padding: '0 11px',
              borderRadius: '999px',
              border: '1px solid rgba(13, 14, 18, 0.12)',
              background: airplaneMode ? '#0D0E12' : '#FFFFFF',
              color: airplaneMode ? '#FFFFFF' : '#0D0E12',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            <Plane size={12} aria-hidden="true" />
            <span>{airplaneMode ? 'Airplane On' : 'Airplane Mode'}</span>
          </button>
        </div>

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

          <span style={{ fontSize: '12px', color: '#7C808B' }}>Dexie Offline Store</span>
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
   03. SMART INCENTIVE CALCULATOR — Crisp Fintech Daylight Studio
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
   04. COASTGUARD AI — Crisp Kochi Shoreline & Vembanad Vector Radar Stage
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

  return (
    <div style={{ width: '100%', display: 'grid', gap: '16px', position: 'relative', zIndex: 2 }}>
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

          {/* Radar Sweep Rings + Sweeping Scan Line centered near coastline impact zone */}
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

          {/* Contracting Flood-Inundation Contour Polygon */}
          <Motion.polygon
            points="66,46 154,32 184,78 156,126 78,114"
            animate={{
              scale: bioshield ? 0.44 : 1,
              fill: bioshield ? 'rgba(45, 212, 191, 0.22)' : 'rgba(245, 158, 11, 0.28)',
              stroke: accentColor,
            }}
            transition={{ type: 'spring', stiffness: 190, damping: 24 }}
            style={{ transformOrigin: '126px 79px' }}
            strokeWidth="1.5"
          />

          {/* Evacuation Haversine Route from Coastal Point to Inland Shelter */}
          <path
            d="M 126 79 L 254 58"
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="svg-route-dash"
          />

          {/* Coastal Sensor Pin */}
          <circle cx="126" cy="79" r="5" fill={accentColor} stroke="#070E16" strokeWidth="2" />
          <text x="58" y="138" fontSize="10" fill="rgba(255,255,255,0.68)" fontFamily="JetBrains Mono, monospace">
            SURGE ZONE
          </text>

          {/* Inland Evacuation Shelter Pin */}
          <circle cx="254" cy="58" r="5" fill="#6EE7B7" stroke="#070E16" strokeWidth="2" />
          <text x="264" y="62" fontSize="10" fill="#6EE7B7" fontFamily="JetBrains Mono, monospace">
            SAFE SHELTER
          </text>
        </svg>
      </div>

      {/* Bottom Risk HUD Overlay */}
      <div className="floating-glass-artifact" style={{ padding: '18px 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ position: 'relative', width: '82px', height: '82px', flexShrink: 0 }}>
              <svg viewBox="0 0 82 82" style={{ width: '82px', height: '82px', transform: 'rotate(-90deg)' }}>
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
                <span className="font-mono tabular-nums" style={{ fontSize: '16.5px', fontWeight: 600, color: '#FFFFFF' }}>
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
              { id: false, label: '15m Mangrove' },
              { id: true, label: '50m Bioshield' },
            ].map((opt) => {
              const active = bioshield === opt.id;
              return (
                <button
                  key={opt.label}
                  type="button"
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
      {/* Automotive Channel Legend + Replay Control */}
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

        <button type="button" onClick={() => runSequence(true)} className="glass-pill-btn pressable">
          <RotateCcw size={13} aria-hidden="true" />
          <span>Replay Split Stream</span>
        </button>
      </div>

      {/* 16-Byte Fragment Wire Bar */}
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
