import { useState, useEffect, useCallback, useRef } from 'react';
import { Check } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RouteSpine from './components/RouteSpine';
import ProjectChapter from './components/ProjectChapter';
import EcuDetourSection from './components/EcuDetourSection';
import ExperienceLedger from './components/ExperienceLedger';
import StackMatrix from './components/StackMatrix';
import TerminusContact from './components/TerminusContact';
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
  const [emailCopied, setEmailCopied] = useState(false);
  const journeyRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('kk-route-theme', theme);
    } catch {
      // Ignore private mode storage restriction
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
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
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

        <div ref={journeyRef} className="journey-shell">
          <RouteSpine containerRef={journeyRef} />

          {CHAPTERS.map((chapter, idx) => (
            <ProjectChapter key={chapter.id} chapter={chapter} index={idx} />
          ))}

          <EcuDetourSection />
          <ExperienceLedger />
          <StackMatrix />
          <TerminusContact onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
        </div>
      </main>

      {emailCopied && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={15} />
          Copied {PROFILE.email}
        </div>
      )}
    </div>
  );
}
