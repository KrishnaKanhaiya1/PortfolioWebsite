import { useState } from 'react';
import { Sun, Moon, Menu, X, FileText, Command } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#0A1230" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="#4C7DFF"
        strokeOpacity="0.38"
        strokeWidth="1.5"
      />
      <path
        d="M27.5 28L17.5 36.5L28.5 46"
        stroke="#EEF2F7"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16.5 18V46" stroke="#EEF2F7" strokeWidth="4.4" strokeLinecap="round" />
      <path
        d="M46.5 28L36.5 36.5L47.5 46"
        stroke="#9EB6F5"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M35.5 18V46" stroke="#EEF2F7" strokeWidth="4.4" strokeLinecap="round" />
      <circle cx="49" cy="18" r="3.6" fill="#FF6A3D" />
    </svg>
  );
}

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMenu = () => setMobileOpen(false);
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <a href="#top" className="brand-link">
          <BrandMark />
          <span className="brand-name">{PROFILE.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#route-view">The Route</a>
          <a href="#experience">Experience</a>
          <a href="#meta-design-study">Design Study</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-controls">
          <button
            type="button"
            className="cmd-trigger-btn"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K or Command+K)"
            title="Jump or run action (⌘K)"
          >
            <Command size={14} aria-hidden="true" />
            <span className="cmd-trigger-label">K</span>
          </button>

          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
          >
            <FileText size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="icon-btn nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-menu" aria-label="Mobile Navigation">
          <a href="#route-view" onClick={closeMenu}>
            The Route (Projects)
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience &amp; Honors
          </a>
          <a href="#stack" onClick={closeMenu}>
            Product Stack
          </a>
          <a href="#meta-design-study" onClick={closeMenu}>
            Portfolio Design Study
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
