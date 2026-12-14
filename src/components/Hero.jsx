import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROJECT_EDITORIAL } from '../data/editorial';

const STRIP_NAME_OVERRIDES = {
  'smart-incentive-calculator': 'Incentive Calc',
  'ecu-server': 'ECU TCP Server',
};

export default function Hero({
  projects,
  onJumpProject,
  onExploreWork,
  onCopyEmail,
  emailCopied,
  onOpenSummary,
  resumeHref,
}) {
  return (
    <section id="top" className="swiss-rail" aria-label="Introduction">
      <div className="hero-spec-row">
        <div className="hero-status">
          <span className="signal-dot" aria-hidden="true" />
          <span>KOCHI, INDIA · AVAILABLE FOR PRODUCT ENGINEERING &amp; INTERNSHIPS</span>
        </div>
        <div className="hero-edu">CUSAT B.TECH CSE &apos;27 · 8.938 CGPA</div>
      </div>

      <div className="hero-composition">
        <div className="hero-left">
          <h1 className="hero-title">
            Software that feels obvious, even when the system isn&apos;t.
          </h1>

          <div className="hero-actions">
            <button
              type="button"
              onClick={onExploreWork}
              className="btn-tactile btn-obsidian"
            >
              <span>Explore Selected Work</span>
              <ArrowDown size={14} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onCopyEmail}
              className="btn-tactile btn-surface"
              data-testid="hero-copy-email"
            >
              {emailCopied ? (
                <Check size={14} color="#0E9F6E" aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              <span>{emailCopied ? 'Copied' : 'Copy Email'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenSummary}
              className="btn-tactile btn-hairline"
              data-testid="hero-summary-btn"
            >
              Quick Summary
            </button>

            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link-quiet"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-right">
          <p className="hero-intro">
            I&apos;m Krishna Kanhaiya—a full-stack product engineer building resilient web apps,
            offline-first AI tools, and C++ systems. I care equally about database locks and the
            40-millisecond feel of a button.
          </p>
        </div>
      </div>

      <nav className="hero-index-strip" aria-label="Project index">
        {projects.map((project) => {
          const meta = PROJECT_EDITORIAL[project.id];
          const displayName = STRIP_NAME_OVERRIDES[project.id] || project.name;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onJumpProject(project.id)}
              className="hero-index-cell"
              data-testid={`hero-index-${project.id}`}
            >
              <div className="hero-index-top">
                <span>{project.index}</span>
                <span className="hero-index-arrow" aria-hidden="true">↗</span>
              </div>
              <div>
                <div className="hero-index-name">{displayName}</div>
                <div className="hero-index-sub">{meta?.indexLabel}</div>
              </div>
            </button>
          );
        })}
      </nav>
    </section>
  );
}
