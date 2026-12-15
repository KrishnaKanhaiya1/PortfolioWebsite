import { useEffect, useState } from 'react';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { isSfxEnabled, playTick, subscribeSfx, toggleSfx } from '../utils/sfx';

export default function Navbar({ onOpenCmd, onOpenBrief, onNavigate, resumeHref }) {
  const [progress, setProgress] = useState(0);
  const [sfxOn, setSfxOn] = useState(() => isSfxEnabled());

  useEffect(() => subscribeSfx(setSfxOn), []);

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
              onClick={() => toggleSfx()}
              className={`nav-sfx-btn pressable ${sfxOn ? 'is-on' : ''}`}
              aria-label={sfxOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
              aria-pressed={sfxOn}
              data-testid="nav-sfx-btn"
            >
              {sfxOn ? <Volume2 size={13} aria-hidden="true" /> : <VolumeX size={13} aria-hidden="true" />}
              <span className="nav-sfx-label font-mono">SFX</span>
            </button>

            <button
              type="button"
              onClick={() => { playTick(); onOpenCmd(); }}
              className="nav-kbd pressable"
              aria-label="Open command palette"
              data-testid="nav-cmd-btn"
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={() => { playTick(); onOpenBrief(); }}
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
