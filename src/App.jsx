import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Check } from 'lucide-react';
import { PROFILE, PROJECTS } from './data/portfolio';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkShowcase from './components/WorkShowcase';
import PrinciplesSection from './components/PrinciplesSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import QuickSummaryModal from './components/QuickSummaryModal';
import CommandPalette from './components/CommandPalette';

const RESUME_HREF = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

export default function App() {
  const [roleFilter, setRoleFilter] = useState('all');
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [isDarkNav, setIsDarkNav] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState('');

  const lenisRef = useRef(null);
  const toastTimerRef = useRef(null);
  const emailTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2400);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setEmailCopied(true);
    showToast(`Copied ${PROFILE.email}`);
    if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
    emailTimerRef.current = setTimeout(() => setEmailCopied(false), 2000);
  }, [showToast]);

  const handleCopySummary = useCallback(
    (text) => {
      navigator.clipboard?.writeText(text).catch(() => {});
      showToast('Copied 5-line summary to clipboard');
    },
    [showToast]
  );

  // Smooth scrolling via Lenis (disabled automatically under prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 0.75,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Adaptive navbar observer watching Matte Obsidian Footer ([data-nav-theme="dark"])
  useEffect(() => {
    const darkBand = document.querySelector('[data-nav-theme="dark"]');
    if (!darkBand) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsDarkNav(Boolean(entry?.isIntersecting));
      },
      {
        rootMargin: '0px 0px -94% 0px',
        threshold: 0,
      }
    );

    observer.observe(darkBand);
    return () => observer.disconnect();
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Pause Lenis background scroll while any overlay is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (activeCaseStudy || summaryOpen || cmdOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [activeCaseStudy, summaryOpen, cmdOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
    };
  }, []);

  const scrollToElement = useCallback((el, offset = -60) => {
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: 'auto' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (id) => {
      if (id === 'top') {
        if (lenisRef.current) lenisRef.current.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      const el = document.getElementById(id);
      scrollToElement(el, -60);
    },
    [scrollToElement]
  );

  const handleJumpProject = useCallback(
    (projectId) => {
      setRoleFilter('all');
      requestAnimationFrame(() => {
        const el = document.getElementById(`project-${projectId}`);
        scrollToElement(el, -60);
      });
    },
    [scrollToElement]
  );

  return (
    <div className="app-shell">
      <div className="paper-grain" aria-hidden="true" />

      <Navbar
        isDarkNav={isDarkNav}
        onOpenSummary={() => setSummaryOpen(true)}
        onOpenCmd={() => setCmdOpen(true)}
        onNavigateSection={handleNavigateSection}
        resumeHref={RESUME_HREF}
      />

      <main>
        <Hero
          projects={PROJECTS}
          onJumpProject={handleJumpProject}
          onExploreWork={() => handleNavigateSection('work')}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenSummary={() => setSummaryOpen(true)}
          resumeHref={RESUME_HREF}
        />

        <WorkShowcase
          projects={PROJECTS}
          roleFilter={roleFilter}
          onRoleFilterChange={setRoleFilter}
          onOpenCaseStudy={setActiveCaseStudy}
        />

        <PrinciplesSection />
        <ExperienceSection />
      </main>

      <Footer
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
        onOpenSummary={() => setSummaryOpen(true)}
        onOpenCmd={() => setCmdOpen(true)}
        resumeHref={RESUME_HREF}
      />

      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      <QuickSummaryModal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        onCopySummary={handleCopySummary}
        resumeHref={RESUME_HREF}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onJumpProject={handleJumpProject}
        onOpenCaseStudy={setActiveCaseStudy}
        onOpenSummary={() => setSummaryOpen(true)}
        onCopyEmail={handleCopyEmail}
        resumeHref={RESUME_HREF}
      />

      {toast && (
        <div className="toast-float" role="status" aria-live="polite" data-testid="toast">
          <Check size={14} color="#6EE7B7" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
