import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence, useInView } from 'motion/react';
import { MapPin, Pause, Plane, Play, Wifi } from 'lucide-react';
import { playTick } from '../../utils/sfx';

const KERALA_DAYS = {
  1: {
    routeTitle: 'Kochi → Munnar',
    totalKm: 128,
    elevStart: 12,
    elevEnd: 1532,
    duration: '4h 10m',
    activePathD: 'M 52 74 Q 94 46 136 58 Q 190 74 242 76',
    elevStrokeD: 'M 0,66 C 75,65 115,52 165,46 C 230,38 285,18 400,10',
    elevAreaD: 'M 0,66 C 75,65 115,52 165,46 C 230,38 285,18 400,10 L 400,72 L 0,72 Z',
    elevRangeLabel: '12m → 1,532m',
    waypoints: [
      { label: 'Kochi', x: 52, y: 74, at: 0.02 },
      { label: 'Athirappilly', x: 136, y: 58, at: 0.48 },
      { label: 'Munnar', x: 242, y: 76, at: 0.96 },
    ],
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
    elevStrokeD: 'M 0,10 C 85,14 145,36 225,52 C 295,64 345,67 400,68',
    elevAreaD: 'M 0,10 C 85,14 145,36 225,52 C 295,64 345,67 400,68 L 400,72 L 0,72 Z',
    elevRangeLabel: '1,532m → 4m',
    waypoints: [
      { label: 'Munnar', x: 242, y: 76, at: 0.02 },
      { label: 'Alleppey', x: 116, y: 178, at: 0.96 },
    ],
    stops: [
      { time: '08:30', name: 'High Range Descent', status: 'Route Ready' },
      { time: '12:15', name: 'Kuttanad Backwaters', status: 'Weather Synced' },
      { time: '16:00', name: 'Alleppey Jetty', status: 'Cached Offline' },
    ],
  },
};

export default function SmartTourPanel() {
  const uid = useId().replace(/:/g, '');
  const clipId = `smarttour-elev-clip-${uid}`;
  const gradId = `smarttour-elev-grad-${uid}`;

  const [day, setDay] = useState(1);
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [scanSweepKey, setScanSweepKey] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0.35);
  const [pathLength, setPathLength] = useState(210);
  const [navMarker, setNavMarker] = useState({ x: 52, y: 74, angle: 0 });

  const containerRef = useRef(null);
  const routePathRef = useRef(null);
  const inView = useInView(containerRef, { amount: 0.2 });
  const data = KERALA_DAYS[day];

  useLayoutEffect(() => {
    const pathEl = routePathRef.current;
    if (pathEl) setPathLength(pathEl.getTotalLength());
  }, [day]);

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

  useEffect(() => {
    const pathEl = routePathRef.current;
    if (!pathEl || pathLength <= 0) return;

    const dist = Math.max(0, Math.min(pathLength, progress * pathLength));
    const p1 = pathEl.getPointAtLength(dist);
    const lookDist = dist + 2 <= pathLength ? dist + 2 : Math.max(0, dist - 2);
    const p2 = pathEl.getPointAtLength(lookDist);
    const dx = dist + 2 <= pathLength ? p2.x - p1.x : p1.x - p2.x;
    const dy = dist + 2 <= pathLength ? p2.y - p1.y : p1.y - p2.y;
    setNavMarker({ x: p1.x, y: p1.y, angle: (Math.atan2(dy, dx) * 180) / Math.PI });
  }, [progress, pathLength, day]);

  const currentKm = Math.round(progress * data.totalKm);
  const currentElev = Math.round(data.elevStart + progress * (data.elevEnd - data.elevStart));

  const handleScrub = (e) => {
    setPlaying(false);
    setProgress(Number(e.target.value) / 100);
  };

  const handleToggleOffline = () => {
    playTick();
    setAirplaneMode((prev) => {
      const next = !prev;
      if (next) setScanSweepKey((k) => k + 1);
      return next;
    });
  };

  return (
    <div ref={containerRef} className="panel-inner panel-smarttour" data-cursor="SCRUB">
      <div className="smarttour-night-grid">
        <div className="smarttour-night-card">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
            <span
              data-testid="smarttour-hud"
              className="font-mono tabular-nums"
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'rgba(16, 185, 129, 0.16)',
                color: '#6EE7B7',
                border: '1px solid rgba(52, 211, 153, 0.28)',
                whiteSpace: 'nowrap',
              }}
            >
              {data.routeTitle} · {currentKm} / {data.totalKm} km · Elev {currentElev.toLocaleString('en-IN')}m
            </span>
          </div>

          <svg
            viewBox="0 0 320 198"
            style={{ width: '100%', maxHeight: 226, height: 'auto', display: 'block' }}
            aria-label="Kerala night topographic route replay"
          >
            <defs>
              <radialGradient id="nightHillGlow" cx="76%" cy="38%" r="48%">
                <stop offset="0%" stopColor="rgba(16, 185, 129, 0.22)" />
                <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
              </radialGradient>
              <linearGradient id="nightSeaGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(14, 165, 233, 0.18)" />
                <stop offset="100%" stopColor="rgba(14, 165, 233, 0)" />
              </linearGradient>
            </defs>

            <path d="M 0 0 L 58 0 C 50 58, 64 112, 82 152 C 92 174, 108 188, 126 198 L 0 198 Z" fill="url(#nightSeaGlow)" />
            <circle cx="242" cy="76" r="82" fill="url(#nightHillGlow)" />

            <g fill="none" stroke="rgba(52, 211, 153, 0.14)" strokeWidth="1.15">
              <path d="M16,176 C70,146 88,104 134,82 C180,60 246,84 308,40" />
              <path d="M26,192 C88,160 112,118 162,98 C212,76 258,98 314,62" />
              <path d="M166,16 C222,32 264,64 302,114" />
              <path d="M196,12 C242,26 278,56 312,92" />
            </g>

            <path d="M 52 74 Q 94 46 136 58 Q 190 74 242 76 C 232 132 184 168 116 178" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2.4" strokeDasharray="4 4" />

            <path
              ref={routePathRef}
              data-testid="smarttour-route-path"
              d={data.activePathD}
              fill="none"
              stroke="#34D399"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={pathLength * (1 - progress)}
            />

            {/* Synchronized Waypoint Sonar Ripples */}
            {data.waypoints.map((wp) => {
              const delta = Math.abs(progress - wp.at);
              const passed = progress >= wp.at && delta < 0.14;
              const ringScale = passed ? 0.5 + (delta / 0.14) * 2.2 : 0;
              const ringOpacity = passed ? (1 - delta / 0.14) * 0.75 : 0;
              return passed ? (
                <circle
                  key={`ripple-${wp.label}`}
                  cx={wp.x}
                  cy={wp.y}
                  r={8 * ringScale}
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="1.5"
                  opacity={ringOpacity}
                />
              ) : null;
            })}

            {[
              { label: 'Kochi', x: 52, y: 74, lx: 44, ly: 60 },
              { label: 'Athirappilly', x: 136, y: 58, lx: 120, ly: 43 },
              { label: 'Munnar', x: 242, y: 76, lx: 252, ly: 78 },
              { label: 'Alleppey', x: 116, y: 178, lx: 130, ly: 182 },
            ].map((pin) => (
              <g key={pin.label}>
                <circle cx={pin.x} cy={pin.y} r="4.5" fill="#071813" stroke="#34D399" strokeWidth="2.2" />
                <text x={pin.lx} y={pin.ly} fontSize="10.5" fontWeight="600" fill="#D1FAE5" fontFamily="Geist, sans-serif">
                  {pin.label}
                </text>
              </g>
            ))}

            <g
              data-testid="smarttour-chevron"
              data-x={navMarker.x.toFixed(1)}
              data-y={navMarker.y.toFixed(1)}
              transform={`translate(${navMarker.x}, ${navMarker.y}) rotate(${navMarker.angle})`}
            >
              <circle r="11" fill="rgba(52, 211, 153, 0.24)" />
              <circle r="7.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.8" />
              <path d="M -2.5 -3 L 3.8 0 L -2.5 3 L -1 0 Z" fill="#FFFFFF" />
            </g>
          </svg>

          {/* Live Synchronized Elevation Profile Curve */}
          <div style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(52,211,153,0.12)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
              <span className="font-mono" style={{ fontSize: 10, letterSpacing: '0.06em', color: 'rgba(167,243,208,0.68)' }}>
                ELEVATION PROFILE · {data.elevRangeLabel}
              </span>
              <span
                className="font-mono tabular-nums"
                data-testid="smarttour-elev-pill"
                style={{
                  fontSize: 10.5,
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: 'rgba(16, 185, 129, 0.18)',
                  color: '#A7F3D0',
                  border: '1px solid rgba(52, 211, 153, 0.30)',
                }}
              >
                {currentElev.toLocaleString('en-IN')}m
              </span>
            </div>

            <svg
              viewBox="0 0 400 72"
              style={{ width: '100%', height: 68, display: 'block' }}
              data-testid="smarttour-elevation-svg"
              aria-label="Synchronized Kerala route elevation profile"
            >
              <defs>
                <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.36" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </linearGradient>
                <clipPath id={clipId}>
                  <rect
                    data-testid="smarttour-elev-clip-rect"
                    x="0"
                    y="0"
                    width={Math.max(0, Math.min(400, progress * 400))}
                    height="72"
                  />
                </clipPath>
              </defs>

              <path d={data.elevStrokeD} fill="none" stroke="rgba(52, 211, 153, 0.22)" strokeWidth="1.5" />

              <g clipPath={`url(#${clipId})`}>
                <path d={data.elevAreaD} fill={`url(#${gradId})`} />
                <path d={data.elevStrokeD} fill="none" stroke="#34D399" strokeWidth="2" />
              </g>

              <line
                data-testid="smarttour-elev-scanner"
                x1={Math.max(0, Math.min(400, progress * 400))}
                y1="4"
                x2={Math.max(0, Math.min(400, progress * 400))}
                y2="70"
                stroke="#A7F3D0"
                strokeOpacity="0.72"
                strokeWidth="1"
              />
            </svg>
          </div>

          <div style={{ marginTop: 6, paddingTop: 8, borderTop: '1px solid rgba(52,211,153,0.16)', display: 'flex', alignItems: 'center', gap: 10, position: 'relative', zIndex: 10 }}>
            <button
              type="button"
              onClick={() => { playTick(); setPlaying((p) => !p); }}
              aria-label={playing ? 'Pause route replay' : 'Play route replay'}
              data-testid="smarttour-play-toggle"
              className="pressable"
              style={{ width: 30, height: 30, borderRadius: 999, background: '#10B981', color: '#071813', display: 'grid', placeItems: 'center', flexShrink: 0 }}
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
              className="night-scrubber"
            />

            <span className="font-mono tabular-nums" style={{ fontSize: 11, color: '#6EE7B7', minWidth: 34, textAlign: 'right' }}>
              {Math.round(progress * 100)}%
            </span>
          </div>
        </div>

        <div
          className="smarttour-night-card"
          style={{ gap: 12, justifyContent: 'flex-start', position: 'relative', overflow: 'hidden' }}
        >
          {/* Amber Offline Cache Scanline Sweep */}
          <AnimatePresence>
            {airplaneMode && scanSweepKey > 0 && (
              <Motion.div
                key={scanSweepKey}
                initial={{ y: '-20%', opacity: 0.9 }}
                animate={{ y: '140%', opacity: 0 }}
                transition={{ duration: 0.52, ease: 'easeOut' }}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: 44,
                  background: 'linear-gradient(180deg, transparent, rgba(245, 158, 11, 0.24), transparent)',
                  pointerEvents: 'none',
                  zIndex: 4,
                }}
              />
            )}
          </AnimatePresence>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingBottom: 12, borderBottom: '1px solid rgba(52,211,153,0.16)', position: 'relative', zIndex: 10 }}>
            <span
              data-testid="smarttour-status-pill"
              className="font-mono"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                fontSize: 11, padding: '4px 10px', borderRadius: 999,
                background: airplaneMode ? 'rgba(245, 158, 11, 0.18)' : 'rgba(16, 185, 129, 0.18)',
                color: airplaneMode ? '#FCD34D' : '#6EE7B7',
                border: `1px solid ${airplaneMode ? 'rgba(245,158,11,0.35)' : 'rgba(16,185,129,0.35)'}`,
              }}
            >
              {airplaneMode ? <Plane size={12} aria-hidden="true" /> : <Wifi size={12} aria-hidden="true" />}
              {airplaneMode ? 'Offline · IndexedDB (0ms)' : 'Online · Zod OK'}
            </span>

            <button
              type="button"
              role="switch"
              aria-checked={airplaneMode}
              data-testid="smarttour-airplane-switch"
              onClick={handleToggleOffline}
              className="pressable"
              style={{
                position: 'relative',
                zIndex: 10,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '4px 4px 4px 10px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.16)',
                background: 'rgba(255,255,255,0.05)',
                fontSize: 12,
                color: '#FFFFFF',
              }}
            >
              <span>Offline</span>
              <span aria-hidden="true" style={{ position: 'relative', width: 34, height: 18, borderRadius: 999, background: airplaneMode ? '#F59E0B' : 'rgba(255,255,255,0.2)' }}>
                <Motion.span
                  animate={{ x: airplaneMode ? 16 : 0 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  style={{ position: 'absolute', top: 2, left: 2, width: 14, height: 14, borderRadius: 999, background: '#FFFFFF' }}
                />
              </span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, position: 'relative', zIndex: 10 }}>
            <div className="seg-dark" role="group" aria-label="SmartTour day toggle">
              {[1, 2].map((d) => {
                const active = day === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      playTick();
                      setDay(d);
                      setProgress(0.28);
                    }}
                    className={`seg-dark-btn pressable ${active ? 'active' : ''}`}
                  >
                    {active && (
                      <Motion.span
                        layoutId="smarttour-night-day"
                        className="seg-dark-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    Day 0{d}
                  </button>
                );
              })}
            </div>

            <span className="font-mono" style={{ fontSize: 11, color: 'rgba(209,250,229,0.72)' }}>{data.duration}</span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <Motion.div
              key={day}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
              style={{ display: 'grid', gap: 8 }}
            >
              {data.stops.map((stop) => (
                <div
                  key={stop.time}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                    padding: '9px 11px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(52,211,153,0.14)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                    <MapPin size={12.5} color="#34D399" aria-hidden="true" style={{ flexShrink: 0 }} />
                    <span className="font-mono" style={{ fontSize: 11, color: '#A7F3D0', flexShrink: 0 }}>{stop.time}</span>
                    <span style={{ fontSize: 12.5, fontWeight: 500, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{stop.name}</span>
                  </div>
                  <span className="font-mono" style={{ fontSize: 10.5, color: airplaneMode ? '#FCD34D' : '#6EE7B7', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {airplaneMode ? 'Dexie Cached' : stop.status}
                  </span>
                </div>
              ))}
            </Motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
