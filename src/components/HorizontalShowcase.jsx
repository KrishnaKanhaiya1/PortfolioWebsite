import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { prewarmUrl } from '../utils/prewarm';
import ArvoPanel from './panels/ArvoPanel';
import SmartTourPanel from './panels/SmartTourPanel';
import IncentivePanel from './panels/IncentivePanel';
import CoastGuardPanel from './panels/CoastGuardPanel';
import EcuPanel from './panels/EcuPanel';

gsap.registerPlugin(ScrollTrigger);

const CHAMBERS = [
  {
    aura: 'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(37, 99, 235, 0.24) 0%, #06070A 72%)',
    accent: '#3B82F6',
  },
  {
    aura: 'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(16, 185, 129, 0.22) 0%, #050B09 72%)',
    accent: '#10B981',
  },
  {
    aura: 'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(99, 102, 241, 0.26) 0%, #070612 72%)',
    accent: '#818CF8',
  },
  {
    aura: 'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(14, 165, 233, 0.22) 0%, #050B12 72%)',
    accent: '#38BDF8',
  },
  {
    aura: 'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(245, 158, 11, 0.20) 0%, #0A0805 72%)',
    accent: '#F59E0B',
  },
];

const SHORT_TAGLINES = {
  'arvo-frontdesk': 'Collision-free support queues with optimistic row versioning and IST SLA pauses.',
  smarttour: 'Multi-agent Kerala itineraries validated with Zod and cached offline via IndexedDB.',
  'smart-incentive-calculator': 'Retroactive dealership commission brackets with overlap-free rules and PDF export.',
  'coastguard-ai': 'Hyperlocal Kochi flood risk radar and shortest-path walking routes to shelters.',
  'ecu-server': '16-byte split-TCP packet reassembly across 8 C++17 worker threads, race-free.',
};

const FILMSTRIP_LABELS = ['01 Arvo', '02 SmartTour', '03 Incentive', '04 CoastGuard', '05 ECU'];

const PANEL_COMPONENTS = {
  'arvo-frontdesk': ArvoPanel,
  smarttour: SmartTourPanel,
  'smart-incentive-calculator': IncentivePanel,
  'coastguard-ai': CoastGuardPanel,
  'ecu-server': EcuPanel,
};

const HorizontalShowcase = forwardRef(function HorizontalShowcase(
  { onOpenCaseStudy, onScrollTo, onAccentChange },
  ref
) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const stRef = useRef(null);

  useEffect(() => {
    onAccentChange?.(CHAMBERS[activeIndex].accent);
  }, [activeIndex, onAccentChange]);

  useEffect(() => {
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!pinEl || !track) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const slides = Array.from(track.querySelectorAll('.showcase-slide'));

      const applyPerspective = (progress) => {
        const continuous = progress * (slides.length - 1);
        slides.forEach((slide, index) => {
          const d = index - continuous;
          const absD = Math.min(Math.abs(d), 1);
          gsap.set(slide, {
            scale: 1 - absD * 0.085,
            rotateY: reduced ? 0 : gsap.utils.clamp(-8, 8, -d * 7.5),
            opacity: 1 - absD * 0.48,
          });
        });
      };

      applyPerspective(0);

      const getDistance = () => {
        const first = slides[0];
        if (!first) return 0;
        const style = getComputedStyle(track);
        const gap = parseFloat(style.columnGap || style.gap) || 36;
        return (first.offsetWidth + gap) * (PROJECTS.length - 1);
      };

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          pinType: 'transform',
          scrub: 0.65,
          start: 'top top',
          end: () => `+=${Math.max(400, getDistance())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(PROJECTS.length - 1, Math.max(0, Math.round(self.progress * (PROJECTS.length - 1))));
            setActiveIndex((prev) => (prev === idx ? prev : idx));
            applyPerspective(self.progress);
          },
        },
      });

      stRef.current = tween.scrollTrigger;
      return () => {
        stRef.current = null;
        gsap.set(slides, { clearProps: 'transform,opacity' });
      };
    });

    return () => mm.revert();
  }, []);

  const jumpTo = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(PROJECTS.length - 1, idx));
      setActiveIndex(clamped);

      if (window.innerWidth >= 1024 && stRef.current) {
        const st = stRef.current;
        const raw = st.start + (clamped / (PROJECTS.length - 1)) * (st.end - st.start);
        const targetTop = clamped === 0 ? Math.min(st.end, raw + 2) : raw;
        onScrollTo(targetTop);
      } else {
        const el = document.getElementById(PROJECTS[clamped].id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 76;
          onScrollTo(top);
        }
      }
    },
    [onScrollTo]
  );

  useImperativeHandle(ref, () => ({ jumpTo }), [jumpTo]);

  const activeProject = PROJECTS[activeIndex];
  const activeChamber = CHAMBERS[activeIndex];

  const handleSlidePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleSlidePointerLeave = (e) => {
    e.currentTarget.style.setProperty('--mx', '-999px');
    e.currentTarget.style.setProperty('--my', '-999px');
  };

  return (
    <section
      id="showcase"
      className="showcase-section"
      style={{ '--stage-accent': activeChamber.accent }}
      aria-label="Interactive Product Gallery"
    >
      <div ref={pinRef} className="showcase-pin-stage">
        <div
          className="showcase-aura"
          aria-hidden="true"
          data-testid="showcase-aura"
          style={{ background: activeChamber.aura }}
        />

        {/* Desktop Top Persistent Gallery Chrome */}
        <div className="container showcase-topbar">
          <div className="showcase-title-col">
            <div className="showcase-title-row">
              <span className="showcase-counter" data-testid="showcase-counter">
                {activeProject.index} / 05
              </span>
              <h2 className="showcase-title" data-testid="showcase-active-title">
                {activeProject.name}
              </h2>
            </div>
            <p className="showcase-tagline">{SHORT_TAGLINES[activeProject.id]}</p>
          </div>

          <div className="showcase-actions">
            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => prewarmUrl(activeProject.liveUrl)}
                onFocus={() => prewarmUrl(activeProject.liveUrl)}
                data-cursor="OPEN ↗"
                className="showcase-link-pill pressable"
              >
                <span>Live App</span>
                <ArrowUpRight size={13.5} aria-hidden="true" />
              </a>
            )}
            <a
              href={activeProject.githubUrl}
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
              onClick={() => onOpenCaseStudy(activeProject)}
              data-cursor="INSPECT ↗"
              data-testid={`desktop-deep-dive-${activeProject.id}`}
              className="showcase-dive-pill pressable"
            >
              <span>Deep Dive</span>
              <ArrowRight size={13.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Track Viewport */}
        <div className="showcase-viewport">
          <div ref={trackRef} className="showcase-track">
            {PROJECTS.map((proj) => {
              const Panel = PANEL_COMPONENTS[proj.id];
              return (
                <article
                  key={proj.id}
                  id={proj.id}
                  className="showcase-slide specular-card"
                  data-testid={`panel-${proj.id}`}
                  onPointerMove={handleSlidePointerMove}
                  onPointerLeave={handleSlidePointerLeave}
                >
                  <div className="showcase-slide-clip">
                    {/* Mobile Panel Header (< 1024px) */}
                    <div className="showcase-mobile-header">
                      <div style={{ minWidth: 0 }}>
                        <span className="font-mono" style={{ fontSize: 11, color: 'var(--stage-accent, var(--indigo))' }}>
                          {proj.index} / 05
                        </span>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, color: '#FFFFFF', marginTop: 2 }}>
                          {proj.name}
                        </h3>
                        <p style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 3 }}>
                          {SHORT_TAGLINES[proj.id]}
                        </p>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => prewarmUrl(proj.liveUrl)}
                            className="showcase-link-pill pressable"
                          >
                            <span>Live App</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(proj)}
                          data-testid={`mobile-deep-dive-${proj.id}`}
                          className="showcase-dive-pill pressable"
                        >
                          <span>Deep Dive</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {Panel && <Panel />}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Desktop Bottom 5-Chapter Filmstrip Scrub Bar */}
        <div className="container showcase-bottombar">
          <div className="filmstrip-nav" role="tablist" aria-label="Jump to project panel">
            {PROJECTS.map((proj, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => jumpTo(idx)}
                  data-testid={`filmstrip-chip-${idx}`}
                  className={`filmstrip-chip pressable ${active ? 'is-active' : ''}`}
                >
                  {FILMSTRIP_LABELS[idx]}
                </button>
              );
            })}
          </div>

          <div className="showcase-arrows">
            <button
              type="button"
              onClick={() => jumpTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous system"
              data-testid="showcase-prev"
              className="circle-arrow-btn pressable"
              style={{ opacity: activeIndex === 0 ? 0.35 : 1 }}
            >
              <ArrowLeft size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => jumpTo(activeIndex + 1)}
              disabled={activeIndex === PROJECTS.length - 1}
              aria-label="Next system"
              data-testid="showcase-next"
              className="circle-arrow-btn pressable"
              style={{ opacity: activeIndex === PROJECTS.length - 1 ? 0.35 : 1 }}
            >
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});

export default HorizontalShowcase;
