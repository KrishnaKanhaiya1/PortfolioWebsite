import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { playDrawer } from '../utils/sound';
import MagneticButton from './MagneticButton';

export default function Footer({ onCopyEmail, emailCopied, onOpenBrief }) {
  const videoRef = useRef(null);
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;
  const videoSrc = `${import.meta.env.BASE_URL}videos/hero-reel.mp4`;
  const posterSrc = `${import.meta.env.BASE_URL}videos/posters/hero-reel.webp`;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = 0.6;
  }, []);

  const links = [
    { label: 'GitHub', href: PROFILE.github },
    { label: 'LinkedIn', href: PROFILE.linkedin },
    { label: 'Codeforces', href: PROFILE.codeforces },
    { label: 'LeetCode', href: PROFILE.leetcode },
  ];

  return (
    <footer id="contact" data-nav-theme="dark" className="cinema-footer">
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.32,
          pointerEvents: 'none',
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(circle at 50% 0%, rgba(7, 8, 11, 0.3), #07080B 86%)',
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <h2 className="footer-headline">Let&apos;s build something people keep open.</h2>

        <p
          style={{
            margin: '0 0 34px',
            maxWidth: '46ch',
            fontSize: '16.5px',
            lineHeight: 1.6,
            color: 'rgba(255, 255, 255, 0.78)',
          }}
        >
          Open to freelance product sprints, full-stack internships, and engineering conversations in
          Kochi or remote.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '12px 14px',
          }}
        >
          <MagneticButton>
            <button
              type="button"
              onClick={onCopyEmail}
              className="pressable"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                minHeight: '46px',
                padding: '0 22px',
                borderRadius: '999px',
                background: '#FFFFFF',
                color: '#0B0C0E',
                fontSize: '14.5px',
                fontWeight: 600,
                letterSpacing: '-0.01em',
              }}
            >
              {emailCopied ? (
                <>
                  <Check size={15} style={{ color: '#16A34A' }} aria-hidden="true" />
                  <span>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </MagneticButton>

          <button
            type="button"
            onClick={() => {
              playDrawer();
              onOpenBrief();
            }}
            className="footer-ghost-btn pressable"
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>Evaluator Brief</span>
          </button>

          <MagneticButton>
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-ghost-btn pressable"
            >
              <FileText size={15} aria-hidden="true" />
              <span>Resume (PDF)</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </MagneticButton>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '18px',
              marginLeft: '6px',
            }}
          >
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  minHeight: '38px',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.82)',
                }}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={13.5} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px 24px',
            marginTop: '64px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            fontSize: '13.5px',
            color: 'rgba(255, 255, 255, 0.62)',
          }}
        >
          <span>{PROFILE.name} · B.Tech CSE, CUSAT Kochi</span>
          <span className="font-mono" style={{ fontSize: '12px' }}>
            Press ⌘K anywhere
          </span>
        </div>
      </div>
    </footer>
  );
}
