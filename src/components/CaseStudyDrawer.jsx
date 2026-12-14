import { useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';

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
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-heading"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="drawer-sheet"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                padding: '20px 28px',
                borderBottom: '1px solid var(--rule-light)',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div className="font-mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {project.index} · {project.category}
                </div>
                <h2
                  id="drawer-heading"
                  style={{
                    margin: '2px 0 0',
                    fontFamily: 'var(--font-display)',
                    fontSize: '22px',
                    fontWeight: 600,
                    letterSpacing: '-0.025em',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {project.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="pressable"
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '999px',
                  border: '1px solid var(--rule-light)',
                  color: 'var(--ink-primary)',
                }}
              >
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>

            <div className="drawer-scroll-area">
              <div style={{ minWidth: 0 }}>
                <p
                  style={{
                    margin: '0 0 16px',
                    fontSize: '16px',
                    lineHeight: 1.62,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {project.summary}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono"
                      style={{
                        padding: '4px 10px',
                        borderRadius: '999px',
                        fontSize: '11.5px',
                        background: '#F6F5F1',
                        border: '1px solid var(--rule-light)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <section className="drawer-divider-block">
                <h3
                  style={{
                    margin: '0 0 8px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--ink-muted)',
                  }}
                >
                  User &amp; Hard Constraint
                </h3>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.64, color: 'var(--ink-secondary)' }}>
                  {project.userConstraint}
                </p>
              </section>

              <section className="drawer-divider-block">
                <h3
                  style={{
                    margin: '0 0 8px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--ink-muted)',
                  }}
                >
                  Rejected Option &amp; Trade-Off Accepted
                </h3>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.64, color: 'var(--ink-secondary)' }}>
                  {project.rejectedTradeOff}
                </p>
              </section>

              <section className="drawer-divider-block">
                <h3
                  style={{
                    margin: '0 0 8px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--ink-muted)',
                  }}
                >
                  What I&apos;d Change Next
                </h3>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.64, color: 'var(--ink-secondary)' }}>
                  {project.nextChange}
                </p>
              </section>

              {project.architectureCode && (
                <section className="drawer-divider-block">
                  <h3
                    style={{
                      margin: '0 0 10px',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--ink-muted)',
                    }}
                  >
                    Verified Core Logic
                  </h3>
                  <pre className="drawer-code">
                    <code>{project.architectureCode}</code>
                  </pre>
                </section>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '18px 28px',
                borderTop: '1px solid var(--rule-light)',
                background: '#F6F5F1',
              }}
            >
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian pressable"
                  style={{ flex: '1 1 160px' }}
                >
                  <span>Open Live App</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span style={{ fontSize: '13.5px', color: 'var(--ink-muted)' }}>
                  POSIX C++17 CLI System
                </span>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hairline pressable"
                style={!project.liveUrl ? { flex: '1 1 180px' } : undefined}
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
