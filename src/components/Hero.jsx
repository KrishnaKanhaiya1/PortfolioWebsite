import { useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_BUILDS = [
  {
    id: 'arvo-frontdesk',
    tab: '01 Arvo',
    title: 'Arvo Frontdesk',
    outcome:
      'Optimistic ticket locking and deterministic IST SLA timers keep live multi-agent queues collision-free.',
  },
  {
    id: 'smarttour',
    tab: '02 SmartTour',
    title: 'SmartTour',
    outcome:
      'Six coordinated Gemini sub-agents behind strict schema validation and instant Dexie offline caching.',
  },
  {
    id: 'smart-incentive-calculator',
    tab: '03 Incentive',
    title: 'Smart Incentive Calculator',
    outcome:
      'Independent dealership product concept computing overlap-free retroactive commission brackets.',
  },
  {
    id: 'coastguard-ai',
    tab: '04 CoastGuard',
    title: 'CoastGuard AI',
    outcome:
      '1st Place hackathon flood-warning engine combining mangrove damping with Haversine evacuation routes.',
  },
  {
    id: 'ecu-server',
    tab: '05 ECU',
    title: 'ECU Telemetry TCP Server',
    outcome:
      'POSIX C++17 binary packet server reassembling fragmented TCP telemetry streams across eight worker threads.',
  },
];

export default function Hero({ onCopyEmail, emailCopied }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);

  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;
  const videoSrc = `${import.meta.env.BASE_URL}videos/hero-reel.mp4`;
  const posterSrc = `${import.meta.env.BASE_URL}videos/posters/hero-reel.webp`;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.from('.hero-line-inner', {
          y: '105%',
          duration: 0.85,
          stagger: 0.1,
          ease: 'power4.out',
        });

        if (stageRef.current && videoRef.current) {
          gsap.fromTo(
            stageRef.current,
            { scale: 1 },
            {
              scale: 1.028,
              ease: 'none',
              scrollTrigger: {
                trigger: stageRef.current,
                start: 'top 78%',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );

          gsap.fromTo(
            videoRef.current,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: stageRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SHOWCASE_BUILDS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SHOWCASE_BUILDS[activeIdx];

  return (
    <section id="top" ref={heroRef} className="hero-section">
      <div className="container">
        <div className="hero-availability">
          <span className="hero-dot" aria-hidden="true" />
          <span>{PROFILE.location} · Available for Product Engineering &amp; Internships</span>
        </div>

        <div className="hero-grid">
          <div className="hero-col-left">
            <h1 className="hero-h1">
              <span className="hero-line-mask">
                <span className="hero-line-inner">Building fast, tactile</span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner">software with systems rigor.</span>
              </span>
            </h1>
          </div>

          <div className="hero-col-right">
            <p className="hero-lead">
              Full-stack product engineer crafting resilient web apps, offline-first AI tools, and
              low-latency C++ systems.
            </p>

            <div className="hero-btn-row">
              <a href="#work" className="btn-obsidian pressable">
                <span>Selected Work</span>
                <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hairline pressable"
              >
                <span>Resume</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="btn-hairline pressable"
              >
                {emailCopied ? (
                  <>
                    <Check size={14} style={{ color: '#16A34A' }} aria-hidden="true" />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy size={13.5} style={{ color: 'var(--ink-secondary)' }} aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="hero-stage-outer">
          <div
            ref={stageRef}
            className="hero-cinema-stage"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <video
              ref={videoRef}
              className="hero-video-layer"
              src={videoSrc}
              poster={posterSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
            <div className="stage-vignette" aria-hidden="true" />

            <div className="stage-top-badge">SELECTED BUILDS · 2025–2026</div>

            <div className="hero-glass-dock">
              <div className="dock-left">
                <AnimatePresence mode="wait" initial={false}>
                  <Motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <h2 className="dock-title">{current.title}</h2>
                    <p className="dock-outcome">{current.outcome}</p>
                  </Motion.div>
                </AnimatePresence>

                <a href={`#${current.id}`} className="dock-jump-link pressable">
                  <span>Jump to project</span>
                  <ArrowDown size={13.5} aria-hidden="true" />
                </a>
              </div>

              <div className="dock-tabs" role="tablist" aria-label="Featured builds showcase">
                {SHOWCASE_BUILDS.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveIdx(idx);
                        setPaused(true);
                      }}
                      className={`dock-tab-btn pressable ${isActive ? 'active' : ''}`}
                    >
                      {isActive && (
                        <Motion.span
                          layoutId="hero-dock-pill"
                          className="dock-tab-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        />
                      )}
                      {item.tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
