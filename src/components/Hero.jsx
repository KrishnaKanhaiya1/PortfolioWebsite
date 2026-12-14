import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_CHIPS = [
  { idx: 0, label: '01 Arvo' },
  { idx: 1, label: '02 SmartTour' },
  { idx: 2, label: '03 Incentive' },
  { idx: 3, label: '04 CoastGuard' },
  { idx: 4, label: '05 ECU' },
];

export default function Hero({ onCopyEmail, emailCopied, onOpenBrief, onJumpChapter, resumeHref }) {
  const heroRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const portalRef = useRef(null);
  const videoRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const videoSrc = `${import.meta.env.BASE_URL}videos/hero-reel.mp4`;
  const posterSrc = `${import.meta.env.BASE_URL}videos/posters/hero-reel.webp`;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        y: '105%',
        duration: 0.78,
        stagger: 0.09,
        ease: 'power4.out',
      });

      if (line1Ref.current && line2Ref.current) {
        gsap.to(line1Ref.current, {
          x: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
        gsap.to(line2Ref.current, {
          x: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (portalRef.current && videoRef.current) {
        if (window.innerWidth >= 768) {
          gsap.fromTo(
            portalRef.current,
            { width: '88%' },
            {
              width: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: portalRef.current,
                start: 'top 78%',
                end: 'center 28%',
                scrub: 0.6,
              },
            }
          );
        }

        gsap.fromTo(
          videoRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: portalRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handlePortalPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
      active: true,
    });
  };

  return (
    <section id="top" ref={heroRef} className="hero-section">
      <div className="container">
        <div className="hero-meta-row">
          <div className="hero-avail">
            <span className="hero-pulse-dot" aria-hidden="true" />
            <span>Kochi, India · Open for Product Engineering</span>
          </div>
          <div className="hero-edu">CUSAT B.Tech CSE &apos;27 · 8.938 CGPA</div>
        </div>

        <h1 className="hero-h1">
          <span className="hero-line-mask">
            <span ref={line1Ref} className="hero-line-inner">
              Software with
            </span>
          </span>
          <span className="hero-line-mask">
            <span ref={line2Ref} className="hero-line-inner">
              kinetic precision.
            </span>
          </span>
        </h1>

        <div className="hero-sub-row">
          <p className="hero-subcaption">
            Full-stack product engineer crafting resilient web apps, offline AI tools, and C++ systems.
          </p>

          <div className="hero-cta-row">
            <MagneticButton>
              <button
                type="button"
                onClick={() => onJumpChapter(0)}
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
                onClick={onOpenBrief}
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

        <div className="hero-portal-outer">
          <div
            ref={portalRef}
            className="hero-portal"
            data-cursor="PLAY"
            onPointerMove={handlePortalPointerMove}
            onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
          >
            <video
              ref={videoRef}
              className="hero-portal-video"
              src={videoSrc}
              poster={posterSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
            <div className="hero-portal-vignette" aria-hidden="true" />
            <div
              className="hero-portal-spotlight"
              aria-hidden="true"
              style={{
                opacity: spot.active ? 1 : 0,
                background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(99, 140, 255, 0.20), transparent 65%)`,
              }}
            />

            <div className="hero-portal-hud">
              <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.07em', color: 'rgba(246,247,250,0.78)' }}>
                5 PLAYABLE SYSTEMS BELOW
              </span>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {CHAPTER_CHIPS.map((chip) => (
                  <button
                    key={chip.idx}
                    type="button"
                    onClick={() => onJumpChapter(chip.idx)}
                    className="portal-chip pressable"
                    data-testid={`hero-chip-${chip.idx}`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
