import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ShaderBackdrop } from './ShaderCanvas';

export default function Footer({ onCopyEmail, emailCopied }) {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  const links = [
    { label: 'GitHub', href: PROFILE.github },
    { label: 'LinkedIn', href: PROFILE.linkedin },
    { label: 'Codeforces', href: PROFILE.codeforces },
    { label: 'LeetCode', href: PROFILE.leetcode },
  ];

  return (
    <footer id="contact" className="cinema-footer">
      <ShaderBackdrop variant="obsidian-silk" opacity={0.55} />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(9, 10, 14, 0.45) 0%, rgba(9, 10, 14, 0.78) 100%)',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <h2 className="footer-headline">Let&apos;s build something unforgettable.</h2>

        <p
          style={{
            margin: '0 0 34px',
            maxWidth: '46ch',
            fontSize: '16.5px',
            lineHeight: 1.6,
            color: 'rgba(255, 255, 255, 0.74)',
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
            gap: '12px 18px',
          }}
        >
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
              color: '#0D0E12',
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
                  color: 'rgba(255, 255, 255, 0.78)',
                }}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={13.5} aria-hidden="true" />
              </a>
            ))}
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
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            fontSize: '13.5px',
            color: 'rgba(255, 255, 255, 0.56)',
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
