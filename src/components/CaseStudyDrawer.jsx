import { useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { GitHubIcon } from './Icons';

export default function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <Motion.div
            key="drawer-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="overlay-scrim"
            aria-hidden="true"
          />

          <Motion.aside
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="drawer-panel"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                padding: '18px 24px',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  className="font-mono"
                  style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', marginBottom: '2px' }}
                >
                  {project.index} · {project.category}
                </div>
                <h2
                  id="drawer-project-title"
                  style={{
                    margin: 0,
                    fontSize: '1.25rem',
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    color: 'var(--ink)',
                  }}
                >
                  {project.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="icon-btn pressable"
                aria-label="Close case study drawer"
              >
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>

            <div className="drawer-scroll-body">
              <div style={{ minWidth: 0 }}>
                <p
                  style={{
                    margin: '0 0 14px',
                    fontSize: '0.96875rem',
                    lineHeight: 1.62,
                    color: 'var(--ink)',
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
                        padding: '4px 9px',
                        borderRadius: '7px',
                        fontSize: '0.72rem',
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <section className="drawer-section">
                <h3
                  style={{
                    margin: '0 0 8px',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    color: 'var(--ink-muted)',
                  }}
                >
                  User &amp; Hard Constraint
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.90625rem',
                    lineHeight: 1.64,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {project.userConstraint}
                </p>
              </section>

              <section className="drawer-section">
                <h3
                  style={{
                    margin: '0 0 8px',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    color: 'var(--ink-muted)',
                  }}
                >
                  Rejected Option &amp; Trade-Off Accepted
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.90625rem',
                    lineHeight: 1.64,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {project.rejectedTradeOff}
                </p>
              </section>

              <section className="drawer-section">
                <h3
                  style={{
                    margin: '0 0 8px',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    color: 'var(--ink-muted)',
                  }}
                >
                  What I&apos;d Change Next
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.90625rem',
                    lineHeight: 1.64,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {project.nextChange}
                </p>
              </section>

              {project.architectureCode && (
                <section className="drawer-section">
                  <h3
                    style={{
                      margin: '0 0 10px',
                      fontSize: '0.8125rem',
                      fontWeight: 500,
                      color: 'var(--ink-muted)',
                    }}
                  >
                    Verified Core Logic
                  </h3>
                  <pre className="code-pre">
                    <code>{project.architectureCode}</code>
                  </pre>
                </section>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '16px 24px',
                borderTop: '1px solid var(--border)',
                background: 'var(--bg-subtle)',
              }}
            >
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary pressable"
                  style={{ flex: 1 }}
                >
                  <span>Open Live App</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--ink-muted)',
                  }}
                >
                  POSIX C++ CLI Binary
                </span>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary pressable"
                style={!project.liveUrl ? { flex: 1 } : undefined}
              >
                <GitHubIcon size={15} />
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
