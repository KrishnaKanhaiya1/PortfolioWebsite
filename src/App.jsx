import { useState, useEffect, useCallback, useRef } from 'react';
import { Check, Layers, Zap, Command } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RouteSpine from './components/RouteSpine';
import ScanView from './components/ScanView';
import ProjectChapter from './components/ProjectChapter';
import EcuDetourSection from './components/EcuDetourSection';
import ExperienceLedger from './components/ExperienceLedger';
import StackMatrix from './components/StackMatrix';
import MetaCaseStudy from './components/MetaCaseStudy';
import TerminusContact from './components/TerminusContact';
import CommandPalette from './components/CommandPalette';
import { CHAPTERS, PROFILE } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('kk-route-theme');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });
  const [viewMode, setViewMode] = useState('full'); // 'full' | 'scan'
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const journeyRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('kk-route-theme', theme);
    } catch {
      // Ignore private mode storage restriction
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigateStop = useCallback((stopId) => {
    setViewMode('full');
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById(stopId)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const input = document.createElement('input');
        input.value = PROFILE.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  return (
    <div>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content">
        <Hero
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onNavigateStop={handleNavigateStop}
        />

        {/* High-utility evaluator bar: 60-Second Scan vs Full View + quick stop index */}
        <section id="route-view" className="mode-bar-section" aria-label="Evaluation mode switcher">
          <div className="container mode-bar-inner">
            <div className="mode-segmented" role="group" aria-label="View density toggle">
              <button
                type="button"
                className={`mode-seg-btn ${viewMode === 'scan' ? 'active' : ''}`}
                aria-pressed={viewMode === 'scan'}
                onClick={() => setViewMode('scan')}
              >
                <Zap size={14} aria-hidden="true" />
                <span>60-Second Scan</span>
              </button>
              <button
                type="button"
                className={`mode-seg-btn ${viewMode === 'full' ? 'active' : ''}`}
                aria-pressed={viewMode === 'full'}
                onClick={() => setViewMode('full')}
              >
                <Layers size={14} aria-hidden="true" />
                <span className="hide-on-xs">Full Design &amp; Engineering</span>
                <span className="show-on-xs">Full View</span>
              </button>
            </div>

            <div className="quick-route-bar" aria-label="Quick stop links">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className="quick-stop-link"
                  onClick={() => handleNavigateStop(ch.id)}
                >
                  {ch.stopNumber} {ch.shortTitle}
                </button>
              ))}
              <button
                type="button"
                className="quick-stop-link cmd-hint-pill"
                onClick={() => setPaletteOpen(true)}
              >
                <Command size={12} aria-hidden="true" />
                <span>K Jump</span>
              </button>
            </div>
          </div>
        </section>

        <div ref={journeyRef} className="journey-shell">
          <RouteSpine containerRef={journeyRef} triggerKey={viewMode} />

          {viewMode === 'scan' ? (
            <ScanView onInspectStop={handleNavigateStop} />
          ) : (
            <>
              {CHAPTERS.map((chapter, idx) => (
                <ProjectChapter key={chapter.id} chapter={chapter} index={idx} />
              ))}
              <EcuDetourSection />
            </>
          )}

          <ExperienceLedger />
          <StackMatrix />
          <MetaCaseStudy />
          <TerminusContact onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
        </div>
      </main>

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          viewMode={viewMode}
          onSetViewMode={setViewMode}
          onNavigateStop={handleNavigateStop}
          onCopyEmail={handleCopyEmail}
        />
      )}

      {emailCopied && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={15} />
          Copied {PROFILE.email}
        </div>
      )}
    </div>
  );
}
