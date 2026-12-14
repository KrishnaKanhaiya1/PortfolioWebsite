import { useCallback, useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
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
    cardBg: 'linear-gradient(155deg, #2563EB 0%, #1D4ED8 100%)',
    glow: 'rgba(37, 99, 235, 0.42)',
  },
  smarttour: {
    watermark: 'SmartTour',
    eyebrow: 'TRAVEL AI',
    badge: '02 / 05 · OFFLINE TRAVEL & AI',
    problem: 'AI trip plans that stay instant and usable even when mountain networks drop.',
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #0D4A38 0%, #05130F 72%)',
    cardBg: 'linear-gradient(155deg, #10B981 0%, #047857 100%)',
    glow: 'rgba(16, 185, 129, 0.36)',
  },
  'smart-incentive-calculator': {
    watermark: 'Incentive',
    eyebrow: 'FINOPS',
    badge: '03 / 05 · RETROACTIVE FINOPS',
    problem:
      'Turns complex dealership bonus slabs into a live earnings target reps actually understand.',
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #372372 0%, #0B0818 72%)',
    cardBg: 'linear-gradient(155deg, #6366F1 0%, #4338CA 100%)',
    glow: 'rgba(99, 102, 241, 0.42)',
  },
  'coastguard-ai': {
    watermark: 'CoastGuard',
    eyebrow: 'CLIMATE',
    badge: '04 / 05 · COASTAL FLOOD RADAR',
    problem:
      'Shows Kochi residents real-time flood risk and the fastest dry walking route to shelter.',
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #0D4254 0%, #051017 72%)',
    cardBg: 'linear-gradient(155deg, #0EA5E9 0%, #0369A1 100%)',
    glow: 'rgba(14, 165, 233, 0.42)',
  },
  'ecu-server': {
    watermark: 'ECU TCP',
    eyebrow: 'C++ SYSTEMS',
    badge: '05 / 05 · SYSTEMS & TELEMETRY',
    problem:
      'Reassembles fragmented vehicle sensor streams in C++ without dropping a single byte.',
    aura: 'radial-gradient(ellipse 80% 70% at 50% 45%, #4A2B10 0%, #0B0907 72%)',
    cardBg: 'linear-gradient(155deg, #F59E0B 0%, #B45309 100%)',
    glow: 'rgba(245, 158, 11, 0.38)',
  },
};

function DialEmblem({ id }) {
  switch (id) {
    case 'arvo-frontdesk':
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <rect
            x="10"
            y="14"
            width="28"
            height="36"
            rx="8"
            fill="rgba(255,255,255,0.16)"
            stroke="rgba(255,255,255,0.88)"
            strokeWidth="2.4"
          />
          <rect
            x="26"
            y="20"
            width="28"
            height="30"
            rx="8"
            fill="rgba(255,255,255,0.24)"
            stroke="#FFFFFF"
            strokeWidth="2.4"
          />
          <circle cx="40" cy="35" r="5" fill="#FFFFFF" />
          <path d="M18 26H30M18 33H24" stroke="rgba(255,255,255,0.85)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'smarttour':
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="22" stroke="rgba(255,255,255,0.38)" strokeWidth="2" />
          <path
            d="M17 42C24 27 32 18 47 21C41 33 34 40 24 44"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="17" cy="42" r="3.8" fill="#FFFFFF" />
          <circle cx="47" cy="21" r="4.5" fill="#FFFFFF" />
          <circle cx="33" cy="27" r="2.5" fill="rgba(255,255,255,0.75)" />
        </svg>
      );
    case 'smart-incentive-calculator':
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <rect x="11" y="37" width="9" height="15" rx="3" fill="rgba(255,255,255,0.48)" />
          <rect x="23" y="29" width="9" height="23" rx="3" fill="rgba(255,255,255,0.7)" />
          <rect x="35" y="20" width="9" height="32" rx="3" fill="rgba(255,255,255,0.88)" />
          <rect x="47" y="12" width="9" height="40" rx="3" fill="#FFFFFF" />
          <path d="M14 27L28 21L41 13L51 9" stroke="rgba(255,255,255,0.9)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'coastguard-ai':
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="22" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="32" cy="32" r="14" stroke="rgba(255,255,255,0.68)" strokeWidth="2.2" />
          <path d="M13 40C19 36 25 43 32 39C39 35 45 42 51 38" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="32" cy="26" r="4.5" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <rect x="10" y="16" width="44" height="32" rx="8" stroke="rgba(255,255,255,0.55)" strokeWidth="2.2" />
          <path
            d="M16 34H22L26 24L32 41L37 28L41 34H48"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="22" r="2.6" fill="#FFFFFF" />
        </svg>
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
  const [stepX, setStepX] = useState(245);
  const [dragOffset, setDragOffset] = useState(0);

  const sectionRef = useRef(null);
  const pointerDownX = useRef(null);
  const draggedRef = useRef(false);

  const total = PROJECTS.length;
  const activeProject = PROJECTS[dialState.index];
  const activeWorld = DIAL_WORLDS[activeProject.id];

  useEffect(() => {
    const updateStep = () => {
      setStepX(window.innerWidth < 768 ? 172 : 245);
    };
    updateStep();
    window.addEventListener('resize', updateStep);
    return () => window.removeEventListener('resize', updateStep);
  }, []);

  const stepTo = useCallback(
    (nextIndex) => {
      const normalized = ((nextIndex % total) + total) % total;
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

  return (
    <section
      id="playground"
      ref={sectionRef}
      className="dial-section"
      aria-label="Interactive shipped product dial"
    >
      {/* 5 Dynamic Color-Morphing Gradient Aura Layers (GPU opacity crossfade) */}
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
        {/* Header Row */}
        <div className="dial-header-row">
          <div>
            <div className="font-mono dial-eyebrow">— INTERACTIVE PLAYGROUND</div>
            <h2 className="dial-heading">Systems I&apos;ve shipped</h2>
          </div>

          <p className="dial-hint">
            Drag, click, or use ← → keys to turn the dial. Click the center card to test it live.
          </p>
        </div>

        {/* Curved 3D Arc Card Wheel */}
        <div
          className="dial-wheel-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        >
          <div className="dial-cards-origin">
            {PROJECTS.map((proj, idx) => {
              const world = DIAL_WORLDS[proj.id];
              const d = getCircularOffset(idx, dialState.index, total);
              const prevD = getCircularOffset(idx, dialState.prevIndex, total);
              const isEdgeWrap = Math.abs(d - prevD) > 2;
              const isCenter = d === 0;

              const x = d * stepX + dragOffset * (isCenter ? 0.65 : 0.4);
              const y = Math.pow(Math.abs(d), 1.85) * 34;
              const rotate = d * 10.5;
              const scale = isCenter ? 1.06 : Math.max(0.84, 1 - Math.abs(d) * 0.08);
              const opacity = isCenter ? 1 : Math.max(0.38, 1 - Math.abs(d) * 0.28);
              const zIndex = 20 - Math.abs(d) * 4;

              return (
                <Motion.button
                  key={proj.id}
                  type="button"
                  aria-label={
                    isCenter
                      ? `${proj.name} centered — test live prototype below`
                      : `Spin dial to ${proj.name}`
                  }
                  onClick={() => {
                    if (draggedRef.current) return;
                    if (isCenter) jumpToPrototype(proj.id);
                    else stepTo(idx);
                  }}
                  initial={false}
                  animate={{ x, y, rotate, scale, opacity }}
                  transition={
                    isEdgeWrap
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 260, damping: 28 }
                  }
                  className={`dial-card ${isCenter ? 'centered' : ''}`}
                  style={{
                    zIndex,
                    background: world.cardBg,
                    boxShadow: isCenter
                      ? `0 28px 60px -12px rgba(0,0,0,0.62), 0 0 54px -6px ${world.glow}, inset 0 1px 1px rgba(255,255,255,0.42)`
                      : '0 20px 44px -14px rgba(0,0,0,0.52), inset 0 1px 1px rgba(255,255,255,0.28)',
                  }}
                >
                  <div className="dial-card-top">
                    <span className="font-mono dial-card-eyebrow">{world.eyebrow}</span>
                    <span className="font-mono dial-card-index">{proj.index}</span>
                  </div>

                  <div className="dial-card-emblem-well">
                    <DialEmblem id={proj.id} />
                  </div>

                  <div className="dial-card-bottom">
                    <div className="dial-card-title">{proj.name}</div>
                  </div>
                </Motion.button>
              );
            })}
          </div>
        </div>

        {/* Circular Glass Prev/Next Navigation Controls + Dot Indicator */}
        <div className="dial-nav-row">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous project on dial"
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
            className="dial-arrow-btn pressable"
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Fixed-Height Active Readout (Zero Jump) */}
        <div className="dial-readout-wrap">
          <AnimatePresence mode="wait" initial={false}>
            <Motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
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
