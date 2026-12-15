import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { playTick } from '../utils/sfx';

gsap.registerPlugin(ScrollTrigger);

const DOCK_ITEMS = [
  {
    idx: 0,
    label: '01 · Arvo Frontdesk',
    short: 'Arvo',
    bg: 'linear-gradient(155deg, #2563EB 0%, #0F172A 100%)',
    glyph: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="5.5" rx="2" stroke="#FFFFFF" strokeWidth="1.7" />
        <rect x="4" y="13.5" width="11" height="5.5" rx="2" stroke="#93C5FD" strokeWidth="1.7" />
        <circle cx="18" cy="16.25" r="2.2" fill="#34D399" />
      </svg>
    ),
  },
  {
    idx: 1,
    label: '02 · SmartTour AI',
    short: 'SmartTour',
    bg: 'linear-gradient(155deg, #059669 0%, #052E24 100%)',
    glyph: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
        <path d="M5 17C8.5 9.5 14 14 19 6.5" stroke="#A7F3D0" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="5" cy="17" r="2.2" fill="#FFFFFF" />
        <circle cx="12.5" cy="11.5" r="2" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="19" cy="6.5" r="2.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    idx: 2,
    label: '03 · Incentive Engine',
    short: 'Incentive',
    bg: 'linear-gradient(155deg, #4F46E5 0%, #1E1B4B 100%)',
    glyph: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
        <rect x="4" y="14" width="3" height="5" rx="1" fill="#A5B4FC" />
        <rect x="9" y="11" width="3" height="8" rx="1" fill="#C7D2FE" />
        <rect x="14" y="7" width="3" height="12" rx="1" fill="#FFFFFF" />
        <rect x="19" y="4" width="3" height="15" rx="1" fill="#818CF8" />
      </svg>
    ),
  },
  {
    idx: 3,
    label: '04 · CoastGuard AI',
    short: 'CoastGuard',
    bg: 'linear-gradient(155deg, #0284C7 0%, #082F49 100%)',
    glyph: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
        <path d="M4 17a8 8 0 0 1 16 0" stroke="#7DD3FC" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7.5 17a4.5 4.5 0 0 1 9 0" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="17" r="2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    idx: 4,
    label: '05 · ECU TCP Server',
    short: 'ECU TCP',
    bg: 'linear-gradient(155deg, #D97706 0%, #3B1806 100%)',
    glyph: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
        <path d="M3 12h3l2.2-5 3.6 10 2.7-6.5 2 1.5H21" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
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
  onWorldActive,
  resumeHref,
  revealSignal,
}) {
  const [istTime, setIstTime] = useState(() => formatKochiTime());
  const [dockTransforms, setDockTransforms] = useState(() =>
    Array.from({ length: 6 }, () => ({ scale: 1, lift: 0 }))
  );
  const [hoveredTile, setHoveredTile] = useState(null);

  const heroRef = useRef(null);
  const innerRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const dockTrayRef = useRef(null);
  const tileRefs = useRef([]);

  useEffect(() => {
    const id = setInterval(() => setIstTime(formatKochiTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return undefined;

    const stWorld = ScrollTrigger.create({
      trigger: heroEl,
      start: 'top 60%',
      end: 'bottom 45%',
      onEnter: () => onWorldActive?.('hero', '#5B7CFF'),
      onEnterBack: () => onWorldActive?.('hero', '#5B7CFF'),
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      return () => stWorld.kill();
    }

    const ctx = gsap.context(() => {
      const scrollConfig = {
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      };
      if (line1Ref.current) {
        gsap.fromTo(line1Ref.current, { x: 0 }, { x: -48, ease: 'none', scrollTrigger: scrollConfig });
      }
      if (line2Ref.current) {
        gsap.fromTo(line2Ref.current, { x: 0 }, { x: 48, ease: 'none', scrollTrigger: scrollConfig });
      }
      if (innerRef.current) {
        gsap.fromTo(
          innerRef.current,
          { scale: 1, opacity: 1 },
          { scale: 0.96, opacity: 0.15, ease: 'none', scrollTrigger: scrollConfig }
        );
      }
    }, heroRef);

    return () => {
      stWorld.kill();
      ctx.revert();
    };
  }, [onWorldActive]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      if (innerRef.current) {
        gsap.fromTo(
          innerRef.current,
          { scale: 1.05 },
          { scale: 1, duration: 0.72, ease: 'power4.out', clearProps: 'transform' }
        );
      }
      gsap.fromTo(
        '.hero-line-inner',
        { y: '105%' },
        { y: '0%', duration: 0.76, stagger: 0.09, ease: 'power4.out' }
      );
    }, heroRef);
    return () => ctx.revert();
  }, [revealSignal]);

  const handleDockPointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tray = dockTrayRef.current;
    if (!tray) return;
    const rect = tray.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    setDockTransforms(
      Array.from({ length: 6 }, (_, tileIdx) => {
        const el = tileRefs.current[tileIdx];
        if (!el) return { scale: 1, lift: 0 };
        const center = el.offsetLeft + el.offsetWidth * 0.5;
        const dist = Math.abs(mouseX - center);
        const scale = 1 + 0.50 * Math.exp(-Math.pow(dist / 85, 2));
        const lift = -9 * (scale - 1);
        return { scale, lift };
      })
    );
  };

  const handleDockPointerLeave = () => {
    setDockTransforms(Array.from({ length: 6 }, () => ({ scale: 1, lift: 0 })));
    setHoveredTile(null);
  };

  return (
    <section id="top" ref={heroRef} className="hero-section">
      <div ref={innerRef} className="hero-inner">
        <div className="hero-meta-row">
          <div className="hero-avail">
            <span className="hero-pulse-dot" aria-hidden="true" />
            <span>Kochi, India · Open for Product Engineering</span>
          </div>
          <div className="hero-edu">
            <span data-testid="hero-ist-clock" className="tabular-nums" style={{ color: '#C5CCE0' }}>
              KOCHI IST {istTime}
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
            Full-stack product engineer turning fragile workflows into fast, tactile interfaces—backed by deterministic backend and C++ systems.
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
                {emailCopied ? <Check size={14} color="#10B981" aria-hidden="true" /> : <Copy size={13.5} aria-hidden="true" />}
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

        {/* Real macOS Parabolic Magnification Dock */}
        <div className="hero-dock-wrap">
          <div
            ref={dockTrayRef}
            className="hero-dock-tray"
            data-testid="hero-dock-tray"
            onPointerMove={handleDockPointerMove}
            onPointerLeave={handleDockPointerLeave}
            role="navigation"
            aria-label="Project studio dock"
          >
            {DOCK_ITEMS.map((tile) => {
              const { scale, lift } = dockTransforms[tile.idx];
              return (
                <button
                  key={tile.idx}
                  ref={(el) => { tileRefs.current[tile.idx] = el; }}
                  type="button"
                  onClick={() => { playTick(); onJumpChapter(tile.idx); }}
                  onMouseEnter={() => setHoveredTile(tile.idx)}
                  onFocus={() => setHoveredTile(tile.idx)}
                  onBlur={() => setHoveredTile(null)}
                  data-testid={`dock-tile-${tile.idx}`}
                  data-scale={scale.toFixed(3)}
                  aria-label={`Jump to ${tile.label}`}
                  className="dock-tile-btn"
                  style={{
                    background: tile.bg,
                    transform: `translateY(${lift.toFixed(2)}px) scale(${scale.toFixed(3)})`,
                  }}
                >
                  {hoveredTile === tile.idx && <span className="dock-tooltip">{tile.label}</span>}
                  {tile.glyph}
                </button>
              );
            })}

            <div className="dock-divider" aria-hidden="true" />

            {(() => {
              const { scale, lift } = dockTransforms[5];
              return (
                <button
                  ref={(el) => { tileRefs.current[5] = el; }}
                  type="button"
                  onClick={() => { playTick(); onOpenBrief(); }}
                  onMouseEnter={() => setHoveredTile(5)}
                  onFocus={() => setHoveredTile(5)}
                  onBlur={() => setHoveredTile(null)}
                  data-testid="dock-brief-tile"
                  data-scale={scale.toFixed(3)}
                  aria-label="Open 10-Second Evaluator Brief"
                  className="dock-tile-btn"
                  style={{
                    background: 'linear-gradient(155deg, #272A36 0%, #11131C 100%)',
                    transform: `translateY(${lift.toFixed(2)}px) scale(${scale.toFixed(3)})`,
                  }}
                >
                  {hoveredTile === 5 && <span className="dock-tooltip">10s Brief</span>}
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                    <rect x="5" y="4" width="14" height="16" rx="2.5" stroke="#E8ECF4" strokeWidth="1.6" />
                    <path d="M8.5 9h7M8.5 13h7M8.5 17h4" stroke="#9AA2B5" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
