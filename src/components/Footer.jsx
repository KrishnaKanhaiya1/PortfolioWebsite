import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, FileText, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import MagneticButton from './MagneticButton';
import { playTick } from '../utils/sfx';

gsap.registerPlugin(ScrollTrigger);

export default function Footer({ onCopyEmail, emailCopied, onOpenBrief, onReplayIntro, onWorldActive, resumeHref }) {
  const footerRef = useRef(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return undefined;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 65%',
      end: 'bottom bottom',
      onEnter: () => onWorldActive?.('footer', '#5B7CFF'),
      onEnterBack: () => onWorldActive?.('footer', '#5B7CFF'),
    });
    return () => st.kill();
  }, [onWorldActive]);

  const links = [
    { label: 'GitHub', href: PROFILE.github },
    { label: 'LinkedIn', href: PROFILE.linkedin },
    { label: 'Codeforces', href: PROFILE.codeforces },
    { label: 'LeetCode', href: PROFILE.leetcode },
  ];

  return (
    <footer id="contact" ref={footerRef} className="cinema-footer">
      <div className="horizon-glow-divider" aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 48 }}>
        <div>
          <div className="font-mono" style={{ fontSize: 11.5, letterSpacing: '0.08em', color: '#8FA4FF', marginBottom: 14 }}>
            AVAILABLE FOR PRODUCT ENGINEERING &amp; INTERNSHIPS · KOCHI / REMOTE
          </div>
          <h2 className="footer-headline">Let&apos;s build something unforgettable.</h2>
          <p style={{ marginTop: 18, maxWidth: '48ch', fontSize: 16, lineHeight: 1.58, color: 'var(--ink-2)' }}>
            Open for full-stack product roles, founding-engineer internships, and technical conversations.
          </p>

          <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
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

            <button type="button" onClick={() => { playTick(); onOpenBrief(); }} className="btn-frosted pressable" style={{ height: 46 }}>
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
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 14, color: '#CBD5E1' }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={13.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ paddingTop: 22, borderTop: '1px solid var(--hairline)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, fontSize: 12.5, color: 'var(--ink-2)' }}>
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
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  color: '#E8ECF4',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                }}
              >
                <RotateCcw size={11} aria-hidden="true" />
                <span>Replay Intro</span>
              </button>
            )}
            <span className="font-mono" style={{ color: 'var(--ink-3)' }}>Press ⌘K anywhere</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
