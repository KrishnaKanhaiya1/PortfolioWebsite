import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer({ onCopyEmail, emailCopied }) {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  const socialLinks = [
    { label: 'GitHub', href: PROFILE.github },
    { label: 'LinkedIn', href: PROFILE.linkedin },
    { label: 'LeetCode', href: PROFILE.leetcode },
    { label: 'Codeforces', href: PROFILE.codeforces },
  ];

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <h2 className="footer-headline">
          Open to freelance product sprints and internships{' '}
          <span className="font-serif-italic">in Kochi or remote.</span>
        </h2>

        <p
          style={{
            margin: '0 0 26px',
            maxWidth: '48ch',
            fontSize: '0.9375rem',
            color: 'var(--ink-secondary)',
          }}
        >
          Reach out directly for engineering roles, product builds, or technical conversations.
        </p>

        <div className="hero-cta-row">
          <button type="button" onClick={onCopyEmail} className="btn-primary pressable">
            {emailCopied ? (
              <>
                <Check size={15} aria-hidden="true" />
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
            className="btn-secondary pressable"
          >
            <FileText size={14} aria-hidden="true" />
            <span>Resume (PDF)</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '16px',
              marginLeft: '4px',
            }}
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link pressable"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>{PROFILE.name} · B.Tech CSE, CUSAT Kochi</span>
          <span className="font-mono" style={{ fontSize: '0.75rem' }}>
            Press ⌘K anywhere to jump
          </span>
        </div>
      </div>
    </footer>
  );
}
