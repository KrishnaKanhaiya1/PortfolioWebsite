import { useEffect, useState } from 'react';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { isSoundEnabled, setSoundEnabled, subscribeSound, playTick, playDrawer } from '../utils/sound';

export default function Navbar({ onOpenPalette, onOpenBrief }) {
  const [scrolled, setScrolled] = useState(false);
  const [darkBand, setDarkBand] = useState(false);
  const [soundOn, setSoundOn] = useState(isSoundEnabled);
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  useEffect(() => {
    let rafId = 0;

    const evaluateNavTheme = () => {
      rafId = 0;
      setScrolled(window.scrollY > 24);
      const darkSections = document.querySelectorAll('[data-nav-theme="dark"]');
      let isOverDark = false;
      darkSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 34 && rect.bottom > 34) {
          isOverDark = true;
        }
      });
      setDarkBand(isOverDark);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(evaluateNavTheme);
    };

    evaluateNavTheme();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => subscribeSound(setSoundOn), []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    if (next) playTick();
  };

  return (
    <header
      className={`site-nav ${scrolled ? 'scrolled' : ''} ${darkBand ? 'is-dark' : ''}`}
      data-testid="site-nav"
      data-dark-active={darkBand ? 'true' : 'false'}
    >
      <div className="container">
        <nav className="nav-inner" aria-label="Primary navigation">
          <a href="#top" className="nav-wordmark pressable">
            {PROFILE.name.toUpperCase()}
          </a>

          <div className="nav-links-group">
            <a href="#playground" className="nav-text-link pressable">
              PLAYGROUND
            </a>
            <a href="#work" className="nav-text-link pressable">
              DEEP DIVES
            </a>
            <a href="#experience" className="nav-text-link pressable">
              EXPERIENCE
            </a>
          </div>

          <div className="nav-right">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Turn UI sound effects off' : 'Turn UI sound effects on'}
              className={`nav-sound-btn pressable ${soundOn ? 'on' : ''}`}
            >
              {soundOn ? <Volume2 size={13.5} aria-hidden="true" /> : <VolumeX size={13.5} aria-hidden="true" />}
              <span>Sound: {soundOn ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTick();
                onOpenPalette();
              }}
              data-testid="nav-cmd-btn"
              className="nav-cmd-btn pressable"
              aria-label="Open command menu (Cmd or Ctrl + K)"
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={() => {
                playDrawer();
                onOpenBrief();
              }}
              data-testid="nav-brief-btn"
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
              <ArrowUpRight size={13.5} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
