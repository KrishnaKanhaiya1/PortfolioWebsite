import { useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECT_EDITORIAL, SWISS_SPRING } from '../data/editorial';
import { prewarmUrl } from '../utils/prewarm';

export default function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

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
  }, [project, onClose]);

  const editorial = project ? PROJECT_EDITORIAL[project.id] : null;

  return (
    <AnimatePresence>
      {project && (
        <>
          <Motion.div
            key="drawer-backdrop"
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <Motion.aside
            key="drawer-panel"
            className="drawer-panel"
            data-testid="case-study-drawer"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={SWISS_SPRING}
          >
            <div className="drawer-header">
              <div style={{ minWidth: 0, flex: '1 1 auto' }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
                  {editorial?.eyebrow}
                </div>
                <h2
                  id="drawer-title"
                  style={{
                    marginTop: 4,
                    fontSize: 'clamp(1.25rem, 2.5vw, 1.55rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.03em',
                    color: 'var(--ink-1)',
                  }}
                >
                  {project.name}
                </h2>
              </div>

              <button
                type="button"
                className="drawer-close-btn"
                data-testid="drawer-close-btn"
                onClick={onClose}
                aria-label="Close technical deep dive"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="drawer-body">
              <div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
                  System Overview
                </div>
                <p style={{ marginTop: 6, fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-1)' }}>
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
                  Problem Framing
                </div>
                <p style={{ marginTop: 6, fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)' }}>
                  {project.userConstraint}
                </p>
              </div>

              <div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
                  Rejected Option &amp; Trade-Off
                </div>
                <p style={{ marginTop: 6, fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)' }}>
                  {project.rejectedTradeOff}
                </p>
              </div>

              <div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
                  What I&apos;d Change Next
                </div>
                <p style={{ marginTop: 6, fontSize: 14.5, lineHeight: 1.62, color: 'var(--ink-2)' }}>
                  {project.nextChange}
                </p>
              </div>

              <div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>
                  Verified Core Logic
                </div>
                <pre className="drawer-code">
                  <code>{project.architectureCode}</code>
                </pre>
              </div>

              <div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: 'var(--ink-3)', textTransform: 'uppercase', marginBottom: 8 }}>
                  Stack
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="mono"
                      style={{
                        fontSize: 11.5,
                        padding: '4px 9px',
                        borderRadius: 6,
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--hairline-strong)',
                        color: 'var(--ink-1)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="drawer-footer">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerEnter={() => prewarmUrl(project.liveUrl)}
                  onFocus={() => prewarmUrl(project.liveUrl)}
                  className="btn-tactile btn-obsidian"
                  data-testid="drawer-live-btn"
                >
                  <span>Open Live App</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile btn-surface"
                data-testid="drawer-source-btn"
              >
                <span>Source Code</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
