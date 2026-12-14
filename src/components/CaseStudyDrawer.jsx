import { useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { prewarmUrl } from '../utils/prewarm';

export default function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <Motion.div
            key="case-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="drawer-backdrop"
            aria-hidden="true"
          />

          <Motion.aside
            key="case-sheet"
            data-testid="case-study-drawer"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-heading"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 32, mass: 0.85 }}
            className="drawer-sheet"
          >
            <div className="drawer-header">
              <div style={{ minWidth: 0, flex: '1 1 auto' }}>
                <div className="font-mono" style={{ fontSize: 11.5, color: '#6A6D77' }}>
                  {project.index} · {project.category}
                </div>
                <h2
                  id="drawer-heading"
                  style={{ margin: '2px 0 0', fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, letterSpacing: '-0.025em', color: '#101114' }}
                >
                  {project.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                data-testid="drawer-close-btn"
                aria-label="Close case study drawer"
                className="drawer-close-btn pressable"
              >
                <X size={17} strokeWidth={1.8} />
              </button>
            </div>

            <div className="drawer-body">
              <p style={{ fontSize: 15.5, lineHeight: 1.62, color: '#101114' }}>
                {project.summary}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono"
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: 11.5,
                      background: '#FFFFFF',
                      border: '1px solid var(--hairline-daylight)',
                      color: '#4A4D56',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <section style={{ paddingTop: 16, borderTop: '1px solid var(--hairline-daylight)' }}>
                <h3 className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#6A6D77', textTransform: 'uppercase', marginBottom: 6 }}>
                  User &amp; Hard Constraint
                </h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.62, color: '#4A4D56' }}>{project.userConstraint}</p>
              </section>

              <section style={{ paddingTop: 16, borderTop: '1px solid var(--hairline-daylight)' }}>
                <h3 className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#6A6D77', textTransform: 'uppercase', marginBottom: 6 }}>
                  Rejected Option &amp; Trade-Off Accepted
                </h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.62, color: '#4A4D56' }}>{project.rejectedTradeOff}</p>
              </section>

              <section style={{ paddingTop: 16, borderTop: '1px solid var(--hairline-daylight)' }}>
                <h3 className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#6A6D77', textTransform: 'uppercase', marginBottom: 6 }}>
                  What I&apos;d Change Next
                </h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.62, color: '#4A4D56' }}>{project.nextChange}</p>
              </section>

              {project.architectureCode && (
                <section style={{ paddingTop: 16, borderTop: '1px solid var(--hairline-daylight)' }}>
                  <h3 className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#6A6D77', textTransform: 'uppercase', marginBottom: 6 }}>
                    Verified Core Logic
                  </h3>
                  <pre className="drawer-code">
                    <code>{project.architectureCode}</code>
                  </pre>
                </section>
              )}
            </div>

            <div className="drawer-footer">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => prewarmUrl(project.liveUrl)}
                  onFocus={() => prewarmUrl(project.liveUrl)}
                  data-testid="drawer-live-btn"
                  style={{
                    flex: '1 1 160px',
                    height: 42,
                    padding: '0 18px',
                    borderRadius: 999,
                    background: '#101114',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    fontSize: 13.5,
                    fontWeight: 600,
                  }}
                >
                  <span>Open Live App</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="drawer-source-btn"
                style={{
                  flex: project.liveUrl ? undefined : '1 1 180px',
                  height: 42,
                  padding: '0 18px',
                  borderRadius: 999,
                  background: '#FFFFFF',
                  border: '1px solid var(--hairline-daylight)',
                  color: '#101114',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  fontSize: 13.5,
                  fontWeight: 500,
                }}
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
