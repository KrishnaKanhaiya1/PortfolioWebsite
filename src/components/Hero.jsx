import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import HeroVectorField from './HeroVectorField';
import MagneticButton from './MagneticButton';
import { playTick } from '../utils/sfx';

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_CHIPS = [
  { idx: 0, label: '01 Arvo' },
  { idx: 1, label: '02 SmartTour' },
  { idx: 2, label: '03 Incentive' },
  { idx: 3, label: '04 CoastGuard' },
  { idx: 4, label: '05 ECU' },
];

function formatKochiTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export default function Hero({
  onCopyEmail,
  emailCopied,
  onOpenBrief,
  onJumpChapter,
  resumeHref,
  revealSignal,
}) {
  const [istTime, setIstTime] = useState(() => formatKochiTime());

  const heroRef = useRef(null);
  const fgRef = useRef(null);
  const lightRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const videoRef = useRef(null);

  const videoSrc = `${import.meta.env.BASE_URL}videos/hero-reel.mp4`;
  const posterSrc = `${import.meta.env.BASE_URL}videos/posters/hero-reel.webp`;

  useEffect(() => {
    const id = setInterval(() => setIstTime(formatKochiTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      const scrollConfig = {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      };

      if (videoRef.current) {
        gsap.fromTo(
          videoRef.current,
          { scale: 1 },
          { scale: 1.14, ease: 'none', scrollTrigger: scrollConfig }
        );
      }
      if (line1Ref.current) {
        gsap.fromTo(
          line1Ref.current,
          { x: 0 },
          { x: -52, ease: 'none', scrollTrigger: scrollConfig }
        );
      }
      if (line2Ref.current) {
        gsap.fromTo(
          line2Ref.current,
          { x: 0 },
          { x: 52, ease: 'none', scrollTrigger: scrollConfig }
        );
      }
      if (fgRef.current) {
        gsap.fromTo(
          fgRef.current,
          { opacity: 1 },
          { opacity: 0.12, ease: 'none', scrollTrigger: scrollConfig }
        );
      }
    }, heroRef);

    // Smooth rAF cursor spotlight lerp (0.08)
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let rafId = 0;
    const target = { x: 50, y: 42 };
    const current = { x: 50, y: 42 };

    const updateSpotlight = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      if (lightRef.current) {
        lightRef.current.style.setProperty('--hx', `${current.x.toFixed(2)}%`);
        lightRef.current.style.setProperty('--hy', `${current.y.toFixed(2)}%`);
      }
      rafId = requestAnimationFrame(updateSpotlight);
    };

    const onPointerMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      target.x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      target.y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    };

    const onPointerLeave = () => {
      target.x = 50;
      target.y = 42;
    };

    const heroEl = heroRef.current;
    if (isFine && heroEl) {
      heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
      heroEl.addEventListener('pointerleave', onPointerLeave);
      rafId = requestAnimationFrame(updateSpotlight);
    }

    return () => {
      ctx.revert();
      if (rafId) cancelAnimationFrame(rafId);
      if (heroEl) {
        heroEl.removeEventListener('pointermove', onPointerMove);
        heroEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  // Crisp scale-in + staggered masked headline reveal synced with Intro split-shutter lift
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fgRef.current,
        { scale: 1.06 },
        { scale: 1, duration: 0.72, ease: 'power4.out', clearProps: 'transform' }
      );
      gsap.fromTo(
        '.hero-line-inner',
        { y: '105%' },
        { y: '0%', duration: 0.78, stagger: 0.09, ease: 'power4.out' }
      );
    }, heroRef);
    return () => ctx.revert();
  }, [revealSignal]);

  return (
    <section id="top" ref={heroRef} className="hero-section">
      {/* Layer 0: Full-bleed background reel */}
      <video
        ref={videoRef}
        className="hero-bg-video hero-portal-video"
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Layer 1A: Interactive Magnetic Vector-Tick Field */}
      <HeroVectorField containerRef={heroRef} />

      {/* Layer 1B: Interactive cursor light field */}
      <div ref={lightRef} className="hero-light-field" aria-hidden="true" />

      {/* Layer 2: Foreground editorial composition + docked chapter bar */}
      <div ref={fgRef} className="hero-fg">
        <div className="hero-meta-row">
          <div className="hero-avail">
            <span className="hero-pulse-dot" aria-hidden="true" />
            <span>Kochi, India · Open for Product Engineering</span>
          </div>
          <div className="hero-edu" style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 14px' }}>
            <span data-testid="hero-ist-clock" className="tabular-nums" style={{ color: '#9DA3B4' }}>
              KOCHI IST · {istTime}
            </span>
            <span aria-hidden="true" style={{ opacity: 0.4 }}>·</span>
            <span>CUSAT B.Tech CSE &apos;27 · 8.938 CGPA</span>
          </div>
        </div>

        <div className="hero-center-block">
          <h1 className="hero-h1">
            <span className="hero-line-mask">
              <span ref={line1Ref} className="hero-line-inner">
                Software with
              </span>
            </span>
            <span className="hero-line-mask">
              <span ref={line2Ref} className="hero-line-inner hero-kinetic-shimmer">
                kinetic precision.
              </span>
            </span>
          </h1>

          <p className="hero-subcaption">
            Full-stack product engineer crafting resilient web apps, offline AI tools, and C++ systems.
          </p>

          <div className="hero-cta-row">
            <MagneticButton>
              <button
                type="button"
                onClick={() => { playTick(); onJumpChapter(0); }}
                data-cursor="ENTER"
                className="btn-luminous pressable"
              >
                <span>Enter Showcase</span>
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={onCopyEmail}
                data-cursor="COPY"
                data-testid="hero-copy-email"
                className="btn-frosted pressable"
              >
                {emailCopied ? (
                  <Check size={14} color="#10B981" aria-hidden="true" />
                ) : (
                  <Copy size={13.5} aria-hidden="true" />
                )}
                <span>{emailCopied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => { playTick(); onOpenBrief(); }}
                className="btn-frosted pressable"
              >
                10s Brief
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="PDF ↗"
                className="btn-frosted pressable"
              >
                <span>Resume</span>
                <ArrowUpRight size={13.5} aria-hidden="true" />
              </a>
            </MagneticButton>
          </div>
        </div>

        <div className="hero-chapter-bar-wrap">
          <div className="hero-chapter-bar" role="navigation" aria-label="Jump to interactive project chamber">
            {CHAPTER_CHIPS.map((chip) => (
              <button
                key={chip.idx}
                type="button"
                onClick={() => { playTick(); onJumpChapter(chip.idx); }}
                className="portal-chip pressable"
                data-testid={`hero-chip-${chip.idx}`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.07em', color: 'rgba(246,247,250,0.62)' }}>
            SCROLL FOR 5 PLAYABLE CHAMBERS
          </span>
        </div>
      </div>
    </section>
  );
}
