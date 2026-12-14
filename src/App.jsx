import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ManifestoBand from './components/ManifestoBand';
import ProductDial from './components/ProductDial';
import WorkShowcase from './components/WorkShowcase';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import CommandPalette from './components/CommandPalette';
import EvaluatorBriefModal, { BRIEF_SUMMARY_TEXT } from './components/EvaluatorBriefModal';
import { PROFILE } from './data/portfolio';
import { playConfirm } from './utils/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);
  const toastTimerRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject || briefOpen || paletteOpen) lenis.stop();
    else lenis.start();
  }, [selectedProject, briefOpen, paletteOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
      setEmailCopied(false);
      setSummaryCopied(false);
    }, 2500);
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    playConfirm();
    setEmailCopied(true);
    setSummaryCopied(false);
    showToast('Copied email to clipboard');
  }, [showToast]);

  const handleCopySummary = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(BRIEF_SUMMARY_TEXT).catch(() => {});
    }
    playConfirm();
    setSummaryCopied(true);
    setEmailCopied(false);
    showToast('Copied 5-line candidate summary');
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />

      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenBrief={() => setBriefOpen(true)}
      />

      <main>
        <Hero
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenBrief={() => setBriefOpen(true)}
        />
        <ManifestoBand />
        <ProductDial onOpenCaseStudy={setSelectedProject} />
        <WorkShowcase onOpenCaseStudy={setSelectedProject} />
        <ExperienceSection />
      </main>

      <Footer
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
        onOpenBrief={() => setBriefOpen(true)}
      />

      <CaseStudyDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />

      <EvaluatorBriefModal
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        onCopySummary={handleCopySummary}
        summaryCopied={summaryCopied}
        onCopyEmail={handleCopyEmail}
      />

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenBrief={() => setBriefOpen(true)}
          onCopySummary={handleCopySummary}
          onOpenCaseStudy={setSelectedProject}
        />
      )}

      {toastMsg && (
        <div className="toast-pill" role="status" aria-live="polite">
          <Check size={15} style={{ color: '#4ADE80' }} aria-hidden="true" />
          <span>{toastMsg}</span>
        </div>
      )}
    </MotionConfig>
  );
}
