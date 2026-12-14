import { useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, Copy, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const BRIEF_SUMMARY_TEXT = [
  `${PROFILE.name} — ${PROFILE.role} (${PROFILE.location})`,
  `${PROFILE.education}`,
  `Builds: Arvo Frontdesk (SaaS helpdesk), SmartTour (offline-ready AI travel), Smart Incentive Calculator (concept), CoastGuard AI (Zyfer 1st Place), ECU TCP Server (C++17).`,
  `Experience: Edu-Learning Spaze (SWE Intern), Infosys (Backend Intern), VaultofCodes (Web Dev Intern) · HackAthena & Zyfer Winner · Google Big Code '26 Semi-Finalist.`,
  `Portfolio: https://krishnakanhaiya1.github.io/PortfolioWebsite/ | Resume: https://krishnakanhaiya1.github.io/PortfolioWebsite/${PROFILE.resumeFile}`,
].join('\n');

export default function EvaluatorBriefModal({
  open,
  onClose,
  onCopySummary,
  summaryCopied,
  onCopyEmail,
}) {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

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
        <>
          <Motion.div
            key="brief-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="brief-backdrop"
            aria-hidden="true"
          />

          <Motion.div
            key="brief-wrapper"
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="brief-modal-container"
            role="dialog"
            aria-modal="true"
            aria-labelledby="brief-modal-title"
          >
            <div className="brief-modal-card" data-lenis-prevent data-testid="brief-modal-card" onClick={(e) => e.stopPropagation()}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '16px',
                  paddingBottom: '18px',
                  borderBottom: '1px solid var(--rule-light)',
                }}
              >
                <div>
                  <div
                    className="font-mono"
                    style={{ fontSize: '11.5px', color: 'var(--ink-muted)', marginBottom: '4px' }}
                  >
                    10-SECOND EVALUATOR BRIEF
                  </div>
                  <h2
                    id="brief-modal-title"
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: '24px',
                      fontWeight: 600,
                      letterSpacing: '-0.03em',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {PROFILE.name}
                  </h2>
                  <p style={{ margin: '4px 0 0', fontSize: '14px', color: 'var(--ink-secondary)' }}>
                    {PROFILE.education}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close evaluator brief"
                  className="pressable"
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    width: '38px',
                    height: '38px',
                    borderRadius: '999px',
                    border: '1px solid var(--rule-light)',
                    color: 'var(--ink-primary)',
                    flexShrink: 0,
                  }}
                >
                  <X size={17} strokeWidth={1.8} />
                </button>
              </div>

              <div style={{ display: 'grid', gap: '12px', padding: '18px 0' }}>
                <div className="brief-highlight-row">
                  <span className="font-mono brief-num">01</span>
                  <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.55, color: 'var(--ink-primary)' }}>
                    <strong>End-to-end shipped products:</strong> Built full-stack TypeScript/Next.js apps
                    with PostgreSQL/Prisma, Gemini multi-agent workflows, Zod schemas, and Dexie offline sync.
                  </p>
                </div>

                <div className="brief-highlight-row">
                  <span className="font-mono brief-num">02</span>
                  <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.55, color: 'var(--ink-primary)' }}>
                    <strong>Industry &amp; systems execution:</strong> SWE Intern at Edu-Learning Spaze
                    (Study Plan SQL &amp; UI, onboarding, SSR fixes), Infosys Backend Intern, and VaultofCodes.
                  </p>
                </div>

                <div className="brief-highlight-row">
                  <span className="font-mono brief-num">03</span>
                  <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.55, color: 'var(--ink-primary)' }}>
                    <strong>Verified rigor:</strong> 1st Place at Zyfer National Hackathon &amp; HackAthena,
                    Google The Big Code &apos;26 Semi-Finalist, Codeforces Specialist (1422), 500+ DSA solved.
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  paddingTop: '18px',
                  borderTop: '1px solid var(--rule-light)',
                }}
              >
                <button
                  type="button"
                  onClick={onCopySummary}
                  className="btn-obsidian pressable"
                  style={{ width: '100%' }}
                >
                  {summaryCopied ? (
                    <>
                      <Check size={15} style={{ color: '#4ADE80' }} aria-hidden="true" />
                      <span>Copied 5-Line Summary to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy 5-Line Summary for Slack / WhatsApp</span>
                    </>
                  )}
                </button>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px 14px',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="caption-link pressable"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <FileText size={14} aria-hidden="true" />
                      <span>Resume PDF</span>
                      <ArrowUpRight size={13.5} aria-hidden="true" />
                    </a>

                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="caption-link pressable"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={13.5} aria-hidden="true" />
                    </a>

                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="caption-link pressable"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight size={13.5} aria-hidden="true" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="caption-link pressable"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <Copy size={13.5} aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </button>
                </div>
              </div>
            </div>
          </Motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
