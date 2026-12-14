import { useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, Copy, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const BRIEF_SUMMARY_TEXT = [
  `${PROFILE.name} — ${PROFILE.role} (${PROFILE.location})`,
  `${PROFILE.education}`,
  `Builds: Arvo Frontdesk (SaaS helpdesk), SmartTour (offline AI travel), Smart Incentive Calculator (concept), CoastGuard AI (Zyfer 1st Place), ECU TCP Server (C++17).`,
  `Experience: Edu-Learning Spaze (SWE Intern), Infosys (Backend Intern), VaultofCodes (Web Dev Intern) · HackAthena & Zyfer Winner · Google Big Code '26 Semi-Finalist.`,
  `Portfolio: https://krishnakanhaiya1.github.io/PortfolioWebsite/ | Resume: https://krishnakanhaiya1.github.io/PortfolioWebsite/${PROFILE.resumeFile}`,
].join('\n');

export default function EvaluatorBriefModal({ open, onClose, onCopySummary, summaryCopied, onCopyEmail, resumeHref }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-title"
        >
          <Motion.div
            className="modal-daylight-card"
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 14, paddingBottom: 16, borderBottom: '1px solid var(--hairline-daylight)' }}>
              <div>
                <div className="font-mono" style={{ fontSize: 11, color: '#6A6D77', marginBottom: 4 }}>10-SECOND BRIEF</div>
                <h2 id="brief-title" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, letterSpacing: '-0.03em' }}>
                  {PROFILE.name}
                </h2>
                <p style={{ marginTop: 4, fontSize: 13.5, color: '#4A4D56' }}>{PROFILE.education}</p>
              </div>

              <button type="button" onClick={onClose} aria-label="Close brief" className="drawer-close-btn pressable">
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'grid', gap: 12, padding: '18px 0' }}>
              <p style={{ fontSize: 14.5, lineHeight: 1.56, color: '#101114' }}>
                <strong>01 · Shipped systems:</strong> Full-stack TypeScript/Next.js apps with PostgreSQL/Prisma CAS locking, Gemini multi-agent Zod guards, and Dexie offline caching.
              </p>
              <p style={{ fontSize: 14.5, lineHeight: 1.56, color: '#101114' }}>
                <strong>02 · Engineering execution:</strong> SWE Intern at Edu-Learning Spaze, Backend Intern at Infosys, and Web Dev Intern at VaultofCodes.
              </p>
              <p style={{ fontSize: 14.5, lineHeight: 1.56, color: '#101114' }}>
                <strong>03 · Verified credentials:</strong> 1st Place Zyfer &amp; HackAthena, Google The Big Code &apos;26 Semi-Finalist, Codeforces Specialist (1422), 500+ DSA solved.
              </p>
            </div>

            <div style={{ paddingTop: 16, borderTop: '1px solid var(--hairline-daylight)', display: 'grid', gap: 12 }}>
              <button
                type="button"
                onClick={onCopySummary}
                className="pressable"
                style={{
                  width: '100%',
                  height: 44,
                  borderRadius: 999,
                  background: '#101114',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                {summaryCopied ? <Check size={15} color="#10B981" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{summaryCopied ? 'Copied 5-Line Summary' : 'Copy 5-Line Summary for Slack / WhatsApp'}</span>
              </button>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 13.5, fontWeight: 500 }}>
                  <a href={resumeHref} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <FileText size={14} /> Resume PDF <ArrowUpRight size={13} />
                  </a>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    GitHub <ArrowUpRight size={13} />
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    LinkedIn <ArrowUpRight size={13} />
                  </a>
                </div>
                <button type="button" onClick={onCopyEmail} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 500 }}>
                  <Copy size={13} /> {PROFILE.email}
                </button>
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
