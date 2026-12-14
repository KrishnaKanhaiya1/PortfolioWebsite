import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Navbar({ onOpenCmd, onOpenBrief, onNavigate, resumeHref }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header className="site-nav" data-testid="site-nav">
        <div className="container nav-inner">
          <a
            href="#top"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('top');
            }}
          >
            {PROFILE.name.toUpperCase()}
          </a>

          <nav aria-label="Primary" className="nav-links">
            <a
              href="#showcase"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('showcase');
              }}
            >
              Showcase
            </a>
            <a
              href="#background"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('background');
              }}
            >
              Background
            </a>
            <a
              href="#contact"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
            >
              Contact
            </a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              onClick={onOpenCmd}
              className="nav-kbd pressable"
              aria-label="Open command palette"
              data-testid="nav-cmd-btn"
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={onOpenBrief}
              className="nav-brief-btn pressable"
              data-testid="nav-brief-btn"
            >
              10s Brief
            </button>

            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume-pill pressable"
              data-testid="nav-resume-link"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
