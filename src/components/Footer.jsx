import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer({ onCopyEmail, emailCopied, onOpenSummary, onOpenCmd, resumeHref }) {
  return (
    <footer
      data-nav-theme="dark"
      data-testid="obsidian-footer"
      className="obsidian-footer"
    >
      <div className="swiss-rail footer-inner">
        <div>
          <div className="hero-status" style={{ color: 'rgba(244, 243, 238, 0.72)' }}>
            <span className="signal-dot" aria-hidden="true" />
            <span>OPEN FOR PRODUCT ENGINEERING ROLES &amp; INTERNSHIPS · KOCHI / REMOTE</span>
          </div>

          <h2 className="footer-headline">
            Let&apos;s build software worth keeping open.
          </h2>

          <div className="footer-actions">
            <button
              type="button"
              onClick={onCopyEmail}
              className="btn-tactile btn-paper-pill"
              data-testid="footer-copy-email"
            >
              {emailCopied ? (
                <Check size={14} color="#065F46" aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              <span>{emailCopied ? 'Copied email' : PROFILE.email}</span>
            </button>

            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile btn-dark-pill"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenSummary}
              className="btn-tactile btn-dark-pill"
            >
              Quick Summary
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-quiet-link"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-quiet-link"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-quiet-link"
            >
              <span>Codeforces</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-quiet-link"
            >
              <span>LeetCode</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Krishna Kanhaiya · B.Tech CSE, CUSAT Kochi</span>
          <button
            type="button"
            onClick={onOpenCmd}
            style={{ color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit' }}
          >
            Press ⌘K anywhere
          </button>
        </div>
      </div>
    </footer>
  );
}
