import { useCallback, useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { prewarmUrl } from '../utils/prewarm';
import { playDrawer, playTick } from '../utils/sound';

const DIAL_WORLDS = {
  'arvo-frontdesk': {
    watermark: 'Arvo',
    eyebrow: 'SAAS',
    badge: '01 / 05 · SAAS & CONCURRENCY',
    problem:
      "Stops two support agents from overwriting each other's replies to the same customer.",
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #163366 0%, #070C17 72%)',
    cardBg: 'linear-gradient(155deg, #2563EB 0%, #1D4ED8 55%, #17379E 100%)',
    glow: 'rgba(37, 99, 235, 0.45)',
  },
  smarttour: {
    watermark: 'SmartTour',
    eyebrow: 'TRAVEL AI',
    badge: '02 / 05 · OFFLINE TRAVEL & AI',
    problem: 'AI trip plans that stay instant and usable even when mountain networks drop.',
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #0D4A38 0%, #05130F 72%)',
    cardBg: 'linear-gradient(155deg, #10B981 0%, #059669 55%, #065F46 100%)',
    glow: 'rgba(16, 185, 129, 0.40)',
  },
  'smart-incentive-calculator': {
    watermark: 'Incentive',
    eyebrow: 'FINOPS',
    badge: '03 / 05 · RETROACTIVE FINOPS',
    problem:
      'Turns complex dealership bonus slabs into a live earnings target reps actually understand.',
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #372372 0%, #0B0818 72%)',
    cardBg: 'linear-gradient(155deg, #6366F1 0%, #4F46E5 55%, #3730A3 100%)',
    glow: 'rgba(99, 102, 241, 0.45)',
  },
  'coastguard-ai': {
    watermark: 'CoastGuard',
    eyebrow: 'CLIMATE',
    badge: '04 / 05 · COASTAL FLOOD RADAR',
    problem:
      'Shows Kochi residents real-time flood risk and the fastest dry walking route to shelter.',
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #0D4254 0%, #051017 72%)',
    cardBg: 'linear-gradient(155deg, #0EA5E9 0%, #0284C7 55%, #075985 100%)',
    glow: 'rgba(14, 165, 233, 0.44)',
  },
  'ecu-server': {
    watermark: 'ECU TCP',
    eyebrow: 'C++ SYSTEMS',
    badge: '05 / 05 · SYSTEMS & TELEMETRY',
    problem:
      'Reassembles fragmented vehicle sensor streams in C++ without dropping a single byte.',
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #4A2B10 0%, #0B0907 72%)',
    cardBg: 'linear-gradient(155deg, #F59E0B 0%, #D97706 55%, #92400E 100%)',
    glow: 'rgba(245, 158, 11, 0.40)',
  },
};

function DialArtwork({ id }) {
  switch (id) {
    case 'arvo-frontdesk':
      return (
        <div className="dial-art-frame" aria-hidden="true">
          <div className="dial-art-arvo-card back">
            <span className="dial-art-line short" />
            <span className="dial-art-line" />
          </div>
          <div className="dial-art-arvo-card front">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
              <span className="font-mono" style={{ fontSize: 10, fontWeight: 600, color: '#FFFFFF' }}>
                v1 → v2
              </span>
              <span className="dial-art-shield font-mono">409</span>
            </div>
            <div className="dial-art-lock-pill">
              <Lock size={10} />
              <span className="font-mono">CAS Locked</span>
            </div>
          </div>
        </div>
      );

    case 'smarttour':
      return (
        <div className="dial-art-frame" aria-hidden="true">
          <svg viewBox="0 0 156 108" width="156" height="108" fill="none" style={{ filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.28))' }}>
            <path
              d="M18 82 C46 32, 86 78, 134 26"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M18 82 C46 32, 86 78, 134 26"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="18" cy="82" r="5.5" fill="#FFFFFF" />
            <circle cx="76" cy="54" r="4.5" fill="#A7F3D0" stroke="#065F46" strokeWidth="1.5" />
            <circle cx="134" cy="26" r="7" fill="#FFFFFF" fillOpacity="0.28" />
            <circle cx="134" cy="26" r="4.2" fill="#FFFFFF" />
          </svg>
          <div className="dial-art-glass-pill font-mono">0ms Offline</div>
        </div>
      );

    case 'smart-incentive-calculator':
      return (
        <div className="dial-art-frame" aria-hidden="true">
          <div className="dial-art-bars">
            {[28, 46, 68, 92].map((h, idx) => (
              <div
                key={idx}
                className={`dial-art-bar ${idx === 2 ? 'lit' : ''}`}
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
          <div className="dial-art-float-tag font-mono">₹40k</div>
        </div>
      );

    case 'coastguard-ai':
      return (
        <div className="dial-art-frame" aria-hidden="true">
          <svg viewBox="0 0 132 132" width="132" height="132" fill="none" style={{ filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.28))' }}>
            <circle cx="66" cy="66" r="52" stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="66" cy="66" r="36" stroke="rgba(255,255,255,0.36)" strokeWidth="1.6" />
            <circle cx="66" cy="66" r="20" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" />
            <path d="M66 66 L108 38 A52 52 0 0 1 116 74 Z" fill="rgba(255,255,255,0.18)" />
            <circle cx="88" cy="48" r="4.5" fill="#6EE7B7" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
          <div className="dial-art-glass-pill font-mono">0.29 · Calm</div>
        </div>
      );

    default:
      return (
        <div className="dial-art-frame" aria-hidden="true" style={{ gap: 12 }}>
          <svg viewBox="0 0 148 64" width="148" height="64" fill="none" style={{ filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.28))' }}>
            <path
              d="M4 34 C18 12, 32 54, 48 30 C64 8, 78 52, 94 28 C110 6, 126 52, 144 30"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M4 44 C20 28, 36 58, 54 42 C72 26, 88 56, 108 40 C124 28, 134 46, 144 40"
              stroke="rgba(255,255,255,0.52)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <div className="dial-art-ecu-segs font-mono">
            <span>C1</span>
            <span>C2</span>
            <span>C3</span>
          </div>
        </div>
      );
  }
}

function getCircularOffset(index, center, total) {
  let d = index - center;
  const half = Math.floor(total / 2);
  if (d > half) d -= total;
  if (d < -half) d += total;
  return d;
}

export default function ProductDial({ onOpenCaseStudy }) {
  const [dialState, setDialState] = useState({ index: 0, prevIndex: 0 });
  const [stepX, setStepX] = useState(258);
  const [dragOffset, setDragOffset] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 28 });

  const sectionRef = useRef(null);
  const pointerDownX = useRef(null);
  const draggedRef = useRef(false);

  const total = PROJECTS.length;
  const activeProject = PROJECTS[dialState.index];
  const activeWorld = DIAL_WORLDS[activeProject.id];

  useEffect(() => {
    const updateStep = () => {
      setStepX(window.innerWidth < 768 ? 182 : 258);
    };
    updateStep();
    window.addEventListener('resize', updateStep);
    return () => window.removeEventListener('resize', updateStep);
  }, []);

  const stepTo = useCallback(
    (nextIndex) => {
      const normalized = ((nextIndex % total) + total) % total;
      setTilt({ rx: 0, ry: 0, gx: 50, gy: 28 });
      setDialState((prev) => {
        if (prev.index === normalized) return prev;
        playTick();
        return { index: normalized, prevIndex: prev.index };
      });
    },
    [total]
  );

  const stepBy = useCallback(
    (delta) => {
      setTilt({ rx: 0, ry: 0, gx: 50, gy: 28 });
      setDialState((prev) => {
        const next = ((prev.index + delta) % total + total) % total;
        playTick();
        return { index: next, prevIndex: prev.index };
      });
    },
    [total]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;

      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const visible = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      if (!visible) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBy(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepBy]);

  const jumpToPrototype = (projId) => {
    playTick();
    const target = document.getElementById(projId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerDownX.current = e.clientX;
    draggedRef.current = false;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (pointerDownX.current === null) return;
    const dx = e.clientX - pointerDownX.current;
    if (Math.abs(dx) > 8) draggedRef.current = true;
    setDragOffset(Math.max(-90, Math.min(90, dx * 0.45)));
  };

  const handlePointerEnd = (e) => {
    if (pointerDownX.current === null) return;
    const dx = e.clientX - pointerDownX.current;
    pointerDownX.current = null;
    setDragOffset(0);
    if (dx <= -42) {
      stepBy(1);
    } else if (dx >= 42) {
      stepBy(-1);
    }
  };

  const handleCardPointerMove = (e, isCenter) => {
    if (!isCenter || e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    setTilt({
      rx: Number((-ny * 14).toFixed(2)),
      ry: Number((nx * 14).toFixed(2)),
      gx: Math.round((nx + 0.5) * 100),
      gy: Math.round((ny + 0.5) * 100),
    });
  };

  const handleCardPointerLeave = (isCenter) => {
    if (!isCenter) return;
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 28 });
  };

  return (
    <section
      id="playground"
      ref={sectionRef}
      data-nav-theme="dark"
      className="dial-section"
      aria-label="Interactive shipped product dial"
    >
      {/* 5 Dynamic Color-Morphing Gradient Aura Layers */}
      {PROJECTS.map((proj) => {
        const w = DIAL_WORLDS[proj.id];
        const isCurrent = proj.id === activeProject.id;
        return (
          <div
            key={proj.id}
            aria-hidden="true"
            className="dial-aura-layer"
            style={{
              background: w.aura,
              opacity: isCurrent ? 1 : 0,
            }}
          />
        );
      })}

      {/* Giant Kinetic Outlined Background Watermark */}
      <div className="dial-watermark-stage" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <Motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="dial-watermark-text"
          >
            {activeWorld.watermark}
          </Motion.div>
        </AnimatePresence>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 4 }}>
        <div className="dial-header-row">
          <div>
            <div className="font-mono dial-eyebrow">— INTERACTIVE PLAYGROUND</div>
            <h2 className="dial-heading">Systems I&apos;ve shipped</h2>
          </div>

          <p className="dial-hint">
            Drag, click, or use ← → keys to turn the dial. Click the center card to test it live.
          </p>
        </div>

        {/* Spatial Machined Glass 3D Arc Wheel */}
        <div
          className="dial-wheel-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        >
          <div className="dial-cards-origin" style={{ perspective: '1100px' }}>
            {PROJECTS.map((proj, idx) => {
              const world = DIAL_WORLDS[proj.id];
              const d = getCircularOffset(idx, dialState.index, total);
              const prevD = getCircularOffset(idx, dialState.prevIndex, total);
              const isWrap = Math.abs(d - prevD) > 1;
              const isCenter = d === 0;

              const x = d * stepX + dragOffset * (isCenter ? 0.65 : 0.4);
              const y = Math.pow(Math.abs(d), 1.85) * 34;
              const rotate = d * 10.5;
              const scale = isCenter ? 1.06 : Math.max(0.84, 1 - Math.abs(d) * 0.08);
              const opacity = isCenter ? 1 : Math.max(0.42, 1 - Math.abs(d) * 0.26);
              const zIndex = isCenter ? 30 : Math.abs(d) === 1 ? 20 : 10;

              return (
                <Motion.button
                  key={proj.id}
                  type="button"
                  data-testid={`dial-card-${proj.id}`}
                  data-center={isCenter ? 'true' : 'false'}
                  aria-label={
                    isCenter
                      ? `${proj.name} centered — test live prototype below`
                      : `Spin dial to ${proj.name}`
                  }
                  onPointerMove={(e) => handleCardPointerMove(e, isCenter)}
                  onPointerLeave={() => handleCardPointerLeave(isCenter)}
                  onClick={() => {
                    if (draggedRef.current) return;
                    if (isCenter) jumpToPrototype(proj.id);
                    else stepTo(idx);
                  }}
                  initial={false}
                  animate={{
                    x,
                    y,
                    rotate,
                    rotateX: isCenter ? tilt.rx : 0,
                    rotateY: isCenter ? tilt.ry : 0,
                    scale,
                    opacity,
                  }}
                  transition={
                    isWrap
                      ? {
                          x: { duration: 0 },
                          y: { duration: 0 },
                          rotate: { duration: 0 },
                          rotateX: { duration: 0 },
                          rotateY: { duration: 0 },
                          scale: { duration: 0 },
                          opacity: { duration: 0.24 },
                        }
                      : {
                          type: 'spring',
                          stiffness: 260,
                          damping: 28,
                          rotateX: { type: 'spring', stiffness: 420, damping: 28 },
                          rotateY: { type: 'spring', stiffness: 420, damping: 28 },
                        }
                  }
                  className={`dial-card ${isCenter ? 'centered' : ''}`}
                  style={{
                    zIndex,
                    background: world.cardBg,
                    '--gx': isCenter ? `${tilt.gx}%` : '50%',
                    '--gy': isCenter ? `${tilt.gy}%` : '25%',
                    boxShadow: isCenter
                      ? `0 28px 64px -12px rgba(0,0,0,0.65), 0 0 54px -6px ${world.glow}, inset 0 1.5px 1px rgba(255,255,255,0.42), inset 0 -1px 1px rgba(0,0,0,0.35)`
                      : '0 20px 44px -14px rgba(0,0,0,0.52), inset 0 1.5px 1px rgba(255,255,255,0.28), inset 0 -1px 1px rgba(0,0,0,0.3)',
                  }}
                >
                  {/* Specular Glass Refraction Sheen + Anti-Banding Grain */}
                  <span className="dial-card-sheen" aria-hidden="true" />
                  <span className="dial-card-noise" aria-hidden="true" />

                  <div className="dial-card-top" style={{ position: 'relative', zIndex: 2 }}>
                    <span className="font-mono dial-card-eyebrow">{world.eyebrow}</span>
                    <span className="font-mono dial-card-index">{proj.index}</span>
                  </div>

                  <div className="dial-card-art-stage" style={{ position: 'relative', zIndex: 2 }}>
                    <DialArtwork id={proj.id} />
                  </div>

                  <div className="dial-card-bottom" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="dial-card-title">{proj.name}</div>
                  </div>
                </Motion.button>
              );
            })}
          </div>
        </div>

        {/* Circular Glass Prev/Next Controls + Dot Indicator */}
        <div className="dial-nav-row">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous project on dial"
            data-testid="dial-prev"
            className="dial-arrow-btn pressable"
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>

          <div className="dial-step-dots" role="tablist" aria-label="Select project on dial">
            {PROJECTS.map((proj, idx) => {
              const active = idx === dialState.index;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Select ${proj.index} ${proj.name}`}
                  onClick={() => stepTo(idx)}
                  className={`dial-dot-pill pressable ${active ? 'active' : ''}`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project on dial"
            data-testid="dial-next"
            className="dial-arrow-btn pressable"
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Locked-Height Zero-Flash Active Readout */}
        <div className="dial-readout-wrap">
          <AnimatePresence mode="wait" initial={false}>
            <Motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="dial-readout-inner"
            >
              <div className="font-mono dial-readout-badge">{activeWorld.badge}</div>
              <h3 className="dial-readout-title">{activeProject.name}</h3>
              <p className="dial-readout-problem">{activeWorld.problem}</p>
            </Motion.div>
          </AnimatePresence>

          <div className="dial-actions-bar">
            <button
              type="button"
              onClick={() => jumpToPrototype(activeProject.id)}
              className="dial-primary-pill pressable"
            >
              <span>Test Live Prototype</span>
              <ArrowDown size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                playDrawer();
                onOpenCaseStudy(activeProject);
              }}
              className="dial-ghost-pill pressable"
            >
              <span>Case Study</span>
            </button>

            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => prewarmUrl(activeProject.liveUrl)}
                onFocus={() => prewarmUrl(activeProject.liveUrl)}
                className="dial-ghost-pill pressable"
              >
                <span>Live App</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}

            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dial-ghost-pill pressable"
            >
              <span>Source</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
