import { ArrowUpRight } from 'lucide-react';

export default function Navbar({ isDarkNav, onOpenSummary, onOpenCmd, onNavigateSection, resumeHref }) {
  return (
    <header
      className={`site-nav ${isDarkNav ? 'is-dark' : ''}`}
      data-testid="site-nav"
      data-dark-active={isDarkNav ? 'true' : 'false'}
    >
      <div className="swiss-rail nav-inner">
        <a
          href="#top"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('top');
          }}
        >
          <span className="nav-name">Krishna Kanhaiya</span>
          <span className="nav-role">/ Product Engineer</span>
        </a>

        <nav aria-label="Primary" className="nav-links">
          <a
            className="nav-link"
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('work');
            }}
          >
            Work
          </a>
          <a
            className="nav-link"
            href="#principles"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('principles');
            }}
          >
            Principles
          </a>
          <a
            className="nav-link"
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('experience');
            }}
          >
            Experience
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-kbd"
            onClick={onOpenCmd}
            aria-label="Open command palette"
            data-testid="nav-cmd-btn"
          >
            ⌘K
          </button>

          <button
            type="button"
            className="nav-summary-btn"
            onClick={onOpenSummary}
            data-testid="nav-summary-btn"
          >
            Summary
          </button>

          <a
            className="nav-resume-btn"
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-resume-link"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
