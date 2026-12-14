import { useState } from 'react';
import { Sun, Moon, Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#09090B" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.5"
      />
      <path
        d="M27.5 28L17.5 36.5L28.5 46"
        stroke="#FAFAFA"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 18V46"
        stroke="#FAFAFA"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d="M46.5 28L36.5 36.5L47.5 46"
        stroke="#D4D4D8"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 18V46"
        stroke="#FAFAFA"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <circle cx="49" cy="18" r="3.4" fill="#10B981" />
    </svg>
  );
}

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <a href="#top" className="brand-link" aria-label="Krishna Kanhaiya Home">
          <BrandMark />
          <span>{PROFILE.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#products">Products</a>
          <a href="#experience">Experience</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm nav-desktop-cta"
          >
            <FileText size={14} />
            Resume
          </a>

          <a href="#contact" className="btn btn-primary btn-sm nav-desktop-cta">
            Let&apos;s Talk
            <ArrowUpRight size={14} />
          </a>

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
          <a href="#products" onClick={closeMenu}>
            Products
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="#stack" onClick={closeMenu}>
            Stack
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            <FileText size={15} />
            Resume (PDF)
          </a>
        </nav>
      )}
    </header>
  );
}
