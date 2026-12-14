import { ArrowUpRight, Command, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  return (
    <header className="nav-wrap">
      <div className="container">
        <nav className="nav-pill" aria-label="Primary navigation">
          <a href="#top" className="brand-link pressable" aria-label="Krishna Kanhaiya — Back to top">
            <span className="brand-mark" aria-hidden="true">
              kk
            </span>
            <span className="brand-name">{PROFILE.name}</span>
          </a>

          <div className="nav-links">
            <a href="#work" className="nav-link pressable">
              Work
            </a>
            <a href="#experience" className="nav-link pressable">
              Experience
            </a>
            <a href="#contact" className="nav-link pressable">
              Contact
            </a>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              onClick={onOpenPalette}
              className="icon-btn nav-cmd-trigger pressable"
              aria-label="Open command menu (Cmd or Ctrl + K)"
              title="Command menu (⌘K)"
            >
              <span className="kbd-cap" aria-hidden="true">
                <Command size={12} strokeWidth={2} />K
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="icon-btn pressable"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            >
              {theme === 'dark' ? (
                <Sun size={16} strokeWidth={1.8} />
              ) : (
                <Moon size={16} strokeWidth={1.8} />
              )}
            </button>

            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume-btn pressable"
            >
              <span>Resume</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
