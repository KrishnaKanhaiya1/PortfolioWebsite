import { useState, useEffect, useCallback } from 'react';
import { Check } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import ExperienceSection from './components/ExperienceSection';
import StackSection from './components/StackSection';
import ContactFooter from './components/ContactFooter';
import { PROFILE } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('kk-theme');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('kk-theme', theme);
    } catch {
      // Ignore storage errors in private browsing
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
    <div className="app-shell">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
        <FeaturedProducts onSelectCaseStudy={setActiveCaseStudy} />
        <ExperienceSection />
        <StackSection />
      </main>

      <ContactFooter onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

      <CaseStudyDrawer
        product={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      {emailCopied && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={15} />
          Copied {PROFILE.email} to clipboard
        </div>
      )}
    </div>
  );
}
