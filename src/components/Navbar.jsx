import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Navbar({ onOpenPalette, onOpenBrief }) {
  const [scrolled, setScrolled] = useState(false);
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="nav-inner" aria-label="Primary navigation">
          <a href="#top" className="nav-wordmark pressable">
            {PROFILE.name}
          </a>

          <div className="nav-right">
            <div className="nav-links-group">
              <a href="#work" className="nav-text-link pressable">
                Work
              </a>
              <a href="#thinking" className="nav-text-link pressable">
                Thinking
              </a>
              <a href="#experience" className="nav-text-link pressable">
                Experience
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenPalette}
              className="nav-cmd-btn pressable"
              aria-label="Open command menu (Cmd or Ctrl + K)"
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={onOpenBrief}
              className="nav-brief-pill pressable"
            >
              Brief
            </button>

            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume-pill pressable"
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
