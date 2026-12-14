import { useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Copy, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { QUICK_SUMMARY_TEXT, SWISS_SPRING, VERIFIED_HONORS } from '../data/editorial';

export default function QuickSummaryModal({ open, onClose, onCopySummary, resumeHref }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          className="modal-overlay"
          data-testid="quick-summary-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="summary-modal-title"
        >
          <Motion.div
            className="modal-card"
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={SWISS_SPRING}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--signal)', textTransform: 'uppercase' }}>
                  CANDIDATE SHEET
                </div>
                <h2 id="summary-modal-title" style={{ marginTop: 4, fontSize: 22, fontWeight: 600, letterSpacing: '-0.03em' }}>
                  {PROFILE.name} — {PROFILE.role}
                </h2>
                <div className="mono" style={{ marginTop: 4, fontSize: 12, color: 'var(--ink-2)' }}>
                  {PROFILE.education} · {PROFILE.location}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="drawer-close-btn"
                aria-label="Close summary modal"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--hairline)' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', marginBottom: 8 }}>
                Selected Systems
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {PROJECTS.map((p) => (
                  <li key={p.id} style={{ fontSize: 13.5, lineHeight: 1.45, color: 'var(--ink-2)' }}>
                    <strong style={{ fontWeight: 600, color: 'var(--ink-1)' }}>{p.name}:</strong>{' '}
                    {p.tagline}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--hairline)' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', marginBottom: 8 }}>
                Internships &amp; Recognition
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-2)' }}>
                Software Engineering Intern at Edu-Learning Spaze (May 2026 – Present); Backend Intern at Infosys (Sep–Nov 2025); Web Dev Intern at VaultofCodes (Jun–Jul 2025).
              </p>
              <p style={{ marginTop: 6, fontSize: 13, lineHeight: 1.5, color: 'var(--ink-2)' }}>
                {VERIFIED_HONORS.slice(0, 4).join(' · ')}
              </p>
            </div>

            <div style={{ marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--hairline)', display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                onClick={() => onCopySummary(QUICK_SUMMARY_TEXT)}
                data-testid="copy-slack-summary"
                className="btn-tactile btn-obsidian"
              >
                <Copy size={14} aria-hidden="true" />
                <span>Copy 5-Line Summary for Slack / WhatsApp</span>
              </button>

              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile btn-surface"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
