import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { prewarmUrl } from '../utils/prewarm';
import { playShutter, playTick } from '../utils/sfx';
import ArvoPanel from './panels/ArvoPanel';
import SmartTourPanel from './panels/SmartTourPanel';
import IncentivePanel from './panels/IncentivePanel';
import CoastGuardPanel from './panels/CoastGuardPanel';
import EcuPanel from './panels/EcuPanel';

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_META = {
  'arvo-frontdesk': {
    world: 'arvo',
    accent: '#3B82F6',
    kicker: '01 / 05 · SAAS & CONCURRENCY',
    sentence: 'Collision-free support queues with Postgres CAS locks and IST SLA pauses.',
  },
  smarttour: {
    world: 'smarttour',
    accent: '#10B981',
    kicker: '02 / 05 · OFFLINE AI TRAVEL',
    sentence: 'Multi-agent Kerala itineraries guarded by Zod and cached locally in IndexedDB.',
  },
  'smart-incentive-calculator': {
    world: 'incentive',
    accent: '#818CF8',
    kicker: '03 / 05 · FINOPS SIMULATOR',
    sentence: 'Retroactive dealership commission brackets with overlap-free rules and PDF statements.',
  },
  'coastguard-ai': {
    world: 'coastguard',
    accent: '#38BDF8',
    kicker: '04 / 05 · 1ST PLACE ZYFER HACKATHON',
    sentence: 'Hyperlocal Kochi flood scoring with mangrove damping and walking shelter ETAs.',
  },
  'ecu-server': {
    world: 'ecu',
    accent: '#F59E0B',
    kicker: '05 / 05 · C++17 SYSTEMS',
    sentence: '16-byte split-TCP telemetry reassembly across 8 worker threads with zero races.',
  },
};

const PANEL_COMPONENTS = {
  'arvo-frontdesk': ArvoPanel,
  smarttour: SmartTourPanel,
  'smart-incentive-calculator': IncentivePanel,
  'coastguard-ai': CoastGuardPanel,
  'ecu-server': EcuPanel,
};

const ApertureShowcase = forwardRef(function ApertureShowcase(
  { onOpenCaseStudy, onScrollTo, onWorldActive },
  ref
) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [railVisible, setRailVisible] = useState(false);
  const sectionRef = useRef(null);
  const chapterRefs = useRef([]);
  const stageRefs = useRef([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const triggers = [];

    const railTrigger = ScrollTrigger.create({
      trigger: sectionEl,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => setRailVisible(true),
      onLeave: () => setRailVisible(false),
      onEnterBack: () => setRailVisible(true),
      onLeaveBack: () => setRailVisible(false),
    });
    triggers.push(railTrigger);

    PROJECTS.forEach((proj, idx) => {
      const chEl = chapterRefs.current[idx];
      const stEl = stageRefs.current[idx];
      if (!chEl || !stEl) return;
      const meta = CHAPTER_META[proj.id];

      const worldTrigger = ScrollTrigger.create({
        trigger: chEl,
        start: 'top 58%',
        end: 'bottom 42%',
        onEnter: () => {
          setActiveIndex(idx);
          onWorldActive?.(meta.world, meta.accent);
        },
        onEnterBack: () => {
          setActiveIndex(idx);
          onWorldActive?.(meta.world, meta.accent);
        },
      });
      triggers.push(worldTrigger);

      if (!reduced) {
        const tween = gsap.fromTo(
          stEl,
          { scale: 0.93, y: 44, opacity: 0.35 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stEl,
              start: 'top 92%',
              end: 'center 56%',
              scrub: 0.5,
            },
          }
        );
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
      }
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [onWorldActive]);

  const jumpTo = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(PROJECTS.length - 1, idx));
      const chEl = chapterRefs.current[clamped];
      if (!chEl) return;
      const top = chEl.getBoundingClientRect().top + window.scrollY - 76;
      setActiveIndex(clamped);
      const meta = CHAPTER_META[PROJECTS[clamped].id];
      onWorldActive?.(meta.world, meta.accent);
      onScrollTo(top);
    },
    [onScrollTo, onWorldActive]
  );

  useImperativeHandle(ref, () => ({ jumpTo }), [jumpTo]);

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleCardPointerLeave = (e) => {
    e.currentTarget.style.setProperty('--mx', '-999px');
    e.currentTarget.style.setProperty('--my', '-999px');
  };

  return (
    <section id="showcase" ref={sectionRef} className="aperture-showcase" aria-label="Interactive Product Chambers">
      {/* Floating Right-Edge Chapter Navigation Pill (>= 1280px) */}
      <nav
        aria-label="Chapter quick jump"
        className={`chapter-rail ${railVisible ? '' : 'is-hidden'}`}
        data-testid="chapter-rail"
      >
        {PROJECTS.map((proj, idx) => (
          <button
            key={proj.id}
            type="button"
            onClick={() => { playTick(); jumpTo(idx); }}
            data-testid={`rail-chip-${idx}`}
            aria-label={`Jump to ${proj.name}`}
            className={`chapter-rail-btn pressable ${activeIndex === idx ? 'is-active' : ''}`}
          >
            {proj.index}
          </button>
        ))}
      </nav>

      {PROJECTS.map((proj, idx) => {
        const meta = CHAPTER_META[proj.id];
        const Panel = PANEL_COMPONENTS[proj.id];
        return (
          <article
            key={proj.id}
            id={proj.id}
            ref={(el) => { chapterRefs.current[idx] = el; }}
            className="aperture-chapter"
            data-testid={`chapter-${proj.id}`}
          >
            <header className="aperture-header">
              <div>
                <div className="aperture-meta" style={{ color: meta.accent }}>
                  {meta.kicker}
                </div>
                <h2 className="aperture-title">{proj.name}</h2>
                <p className="aperture-sentence">{meta.sentence}</p>
              </div>

              <div className="aperture-actions">
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => prewarmUrl(proj.liveUrl)}
                    onFocus={() => prewarmUrl(proj.liveUrl)}
                    data-cursor="OPEN ↗"
                    className="showcase-link-pill pressable"
                  >
                    <span>Live App</span>
                    <ArrowUpRight size={13.5} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="SOURCE ↗"
                  className="showcase-link-pill pressable"
                >
                  <span>Source</span>
                  <ArrowUpRight size={13.5} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => { playShutter(); onOpenCaseStudy(proj); }}
                  data-cursor="INSPECT ↗"
                  data-testid={`deep-dive-${proj.id}`}
                  className="showcase-dive-pill pressable"
                >
                  <span>Deep Dive</span>
                  <ArrowRight size={13.5} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div
              ref={(el) => { stageRefs.current[idx] = el; }}
              className="aperture-stage"
            >
              <div
                className="aperture-card specular-card"
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
              >
                <div className="aperture-card-clip">
                  {Panel && <Panel />}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
});

export default ApertureShowcase;
