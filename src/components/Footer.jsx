import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import MagneticButton from './MagneticButton';
import { playTick } from '../utils/sfx';

export default function Footer({ onCopyEmail, emailCopied, onOpenBrief, onReplayIntro, resumeHref }) {
  const videoRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const videoSrc = `${import.meta.env.BASE_URL}videos/hero-reel.mp4`;
  const posterSrc = `${import.meta.env.BASE_URL}videos/posters/hero-reel.webp`;

  useEffect(() => {
    const v = videoRef.current;
    if (v) v.playbackRate = 0.6;
  }, []);

  const links = [
    { label: 'GitHub', href: PROFILE.github },
    { label: 'LinkedIn', href: PROFILE.linkedin },
    { label: 'Codeforces', href: PROFILE.codeforces },
    { label: 'LeetCode', href: PROFILE.leetcode },
  ];

  return (
    <footer
      id="contact"
      className="cinema-footer"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
          y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
          active: true,
        });
      }}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
    >
      <div className="horizon-glow-divider" aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 3 }} />
      <video
        ref={videoRef}
        className="footer-video"
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.34,
          pointerEvents: 'none',
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(circle at 50% 0%, rgba(5, 6, 8, 0.25), #050608 86%)',
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: spot.active ? 1 : 0,
          transition: 'opacity 240ms ease',
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(99, 140, 255, 0.16), transparent 65%)`,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 48 }}>
        <div>
          <h2 className="footer-headline">Let&apos;s build something unforgettable.</h2>
          <p style={{ marginTop: 18, maxWidth: '46ch', fontSize: 16, lineHeight: 1.58, color: 'var(--ink-2)' }}>
            Open for full-stack product engineering roles, internships, and technical conversations in Kochi or remote.
          </p>

          <div style={{ marginTop: 30, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <MagneticButton>
              <button
                type="button"
                onClick={onCopyEmail}
                data-cursor="COPY"
                data-testid="footer-copy-email"
                className="btn-luminous pressable"
                style={{ height: 46, padding: '0 22px', fontSize: 14.5 }}
              >
                {emailCopied ? <Check size={15} color="#10B981" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{emailCopied ? `Copied ${PROFILE.email}` : PROFILE.email}</span>
              </button>
            </MagneticButton>

            <button type="button" onClick={onOpenBrief} className="btn-frosted pressable" style={{ height: 46 }}>
              10s Brief
            </button>

            <MagneticButton>
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="PDF ↗"
                className="btn-frosted pressable"
                style={{ height: 46 }}
              >
                <FileText size={14.5} aria-hidden="true" />
                <span>Resume (PDF)</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </MagneticButton>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginLeft: 4 }}>
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 14, color: 'rgba(246,247,250,0.78)' }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={13.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ paddingTop: 22, borderTop: '1px solid var(--hairline)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, fontSize: 12.5, color: 'var(--ink-3)' }}>
          <span>{PROFILE.name} · B.Tech CSE, CUSAT Kochi</span>

          <div style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            {onReplayIntro && (
              <button
                type="button"
                onClick={() => { playTick(); onReplayIntro(); }}
                data-testid="footer-replay-intro"
                className="pressable"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 11px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  color: '#CBD5E1',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                }}
              >
                <RotateCcw size={11} aria-hidden="true" />
                <span>Replay Intro</span>
              </button>
            )}
            <span className="font-mono">Press ⌘K anywhere</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
