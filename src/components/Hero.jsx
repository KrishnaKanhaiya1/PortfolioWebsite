import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { playDrawer } from '../utils/sound';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onCopyEmail, emailCopied, onOpenBrief }) {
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
          delay: 0.12,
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

  return (
    <section id="top" ref={heroRef} className="hero-section">
      <div className="container">
        {/* Top Meta Row */}
        <div className="hero-top-meta">
          <div className="hero-availability font-mono">
            <span className="hero-dot" aria-hidden="true" />
            <span>KOCHI, INDIA · OPEN FOR PRODUCT ENGINEERING &amp; INTERNSHIPS</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playDrawer();
              onOpenBrief();
            }}
            className="hero-skip-brief pressable"
          >
            <span>Skip to 10-Second Evaluator Brief</span>
            <ArrowRight size={13.5} aria-hidden="true" />
          </button>
        </div>

        {/* Monumental Display Headline with Embedded Live Video Pill Window */}
        <h1 className="hero-h1">
          <span className="hero-line-mask">
            <span className="hero-line-inner">I design &amp; ship</span>
          </span>
          <span className="hero-line-mask">
            <span className="hero-line-inner hero-line-with-pill">
              <span>high-utility</span>
              <span className="hero-inline-pill" aria-hidden="true">
                <video
                  src={videoSrc}
                  poster={posterSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                />
              </span>
              <span>software.</span>
            </span>
          </span>
        </h1>

        {/* Clean 12-Column Lower Split */}
        <div className="hero-lower-grid">
          <div className="hero-lead-col">
            <p className="hero-lead">
              Turning messy real-world workflows into fast, obvious interfaces—backed by
              deterministic backend and C++ systems.
            </p>
          </div>

          <div className="hero-actions-col">
            <MagneticButton>
              <a href="#playground" className="btn-obsidian pressable">
                <span>Explore the Dial</span>
                <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hairline pressable"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <button type="button" onClick={onCopyEmail} className="btn-hairline pressable">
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
            </MagneticButton>
          </div>
        </div>

        {/* Scroll-Expanding Hero Cinema Frame */}
        <div className="hero-stage-outer">
          <div ref={stageRef} className="hero-cinema-stage">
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

            <div className="hero-cinema-footer">
              <span className="hero-cinema-note">
                5 shipped systems · Interactive product studio below
              </span>
              <a href="#manifesto" className="hero-scroll-cue pressable">
                <span>Scroll to enter</span>
                <ArrowDown size={13.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
