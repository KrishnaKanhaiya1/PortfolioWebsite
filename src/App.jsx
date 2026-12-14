import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Check } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkGrid from './components/WorkGrid';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import CommandPalette from './components/CommandPalette';
import { PROFILE } from './data/portfolio';

function readInitialTheme() {
  try {
    const saved = localStorage.getItem('kk-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(readInitialTheme);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.dataset.theme = theme;
    try {
      localStorage.setItem('kk-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#FAFAFA' : '#08090B');
    }
  }, [theme]);

  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => {
      window.removeEventListener('keydown', handleGlobalKey);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setEmailCopied(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setEmailCopied(false), 2400);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="studio-backdrop" aria-hidden="true" />
      <div className="page-shell">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main>
          <Hero
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
            onOpenCaseStudy={setSelectedProject}
            onOpenPalette={() => setPaletteOpen(true)}
          />

          <WorkGrid onOpenCaseStudy={setSelectedProject} />

          <ExperienceSection />
        </main>

        <Footer onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenCaseStudy={setSelectedProject}
        />
      )}

      {emailCopied && (
        <div className="toast-pill" role="status" aria-live="polite">
          <Check size={14} aria-hidden="true" />
          <span>Copied {PROFILE.email}</span>
        </div>
      )}
    </MotionConfig>
  );
}
