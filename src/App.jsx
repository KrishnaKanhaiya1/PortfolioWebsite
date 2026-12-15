import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { PROFILE } from './data/portfolio';
import LiquidSilkCanvas from './components/LiquidSilkCanvas';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import IntroSequence from './components/IntroSequence';
import Hero from './components/Hero';
import ApertureShowcase from './components/ApertureShowcase';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import EvaluatorBriefModal, { BRIEF_SUMMARY_TEXT } from './components/EvaluatorBriefModal';
import CommandPalette from './components/CommandPalette';
import { playSuccess } from './utils/sfx';

gsap.registerPlugin(ScrollTrigger);

const RESUME_HREF = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return sessionStorage.getItem('kk_intro_v2') !== '1';
    } catch {
      return true;
    }
  });
  const [introRunKey, setIntroRunKey] = useState(0);
  const [introDoorsClosed, setIntroDoorsClosed] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return sessionStorage.getItem('kk_intro_v2') !== '1';
    } catch {
      return true;
    }
  });
  const [heroRevealSignal, setHeroRevealSignal] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeWorld, setActiveWorld] = useState('hero');
  const [stageAccent, setStageAccent] = useState('#5B7CFF');
  const [toastMsg, setToastMsg] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);

  const drawerOrBriefOpen = Boolean(selectedProject || briefOpen);

  const lenisRef = useRef(null);
  const showcaseRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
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
    if (selectedProject || briefOpen || cmdOpen) lenis.stop();
    else lenis.start();
  }, [selectedProject, briefOpen, cmdOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((p) => !p);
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
    }, 2400);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    playSuccess();
    setEmailCopied(true);
    setSummaryCopied(false);
    showToast(`Copied ${PROFILE.email}`);
  }, [showToast]);

  const handleCopySummary = useCallback(() => {
    navigator.clipboard?.writeText(BRIEF_SUMMARY_TEXT).catch(() => {});
    playSuccess();
    setSummaryCopied(true);
    setEmailCopied(false);
    showToast('Copied 5-line summary to clipboard');
  }, [showToast]);

  const scrollToY = useCallback((targetY) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'auto' });
    }
  }, []);

  const handleNavigate = useCallback(
    (id) => {
      if (id === 'top') {
        scrollToY(0);
        return;
      }
      const el = document.getElementById(id);
      if (!el) return;
      const offset = -64;
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      scrollToY(top);
    },
    [scrollToY]
  );

  const handleJumpChapter = useCallback((idx) => {
    showcaseRef.current?.jumpTo(idx);
  }, []);

  const handleWorldActive = useCallback((world, accent) => {
    setActiveWorld(world);
    if (accent) setStageAccent(accent);
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroDoorsClosed(true);
    setIntroRunKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Persistent 60fps Domain-Warped Specular Silk GLSL Background */}
      <LiquidSilkCanvas activeWorld={activeWorld} paused={introDoorsClosed} />

      <div className="cinema-grain" aria-hidden="true" />
      <CustomCursor />

      {showIntro && (
        <IntroSequence
          key={introRunKey}
          onShutterStart={() => {
            setIntroDoorsClosed(false);
            setHeroRevealSignal((s) => s + 1);
          }}
          onComplete={() => {
            setIntroDoorsClosed(false);
            setShowIntro(false);
          }}
        />
      )}

      <div
        className={`app-shell ${drawerOrBriefOpen ? 'is-scaled-back' : ''}`}
        data-testid="app-shell"
        style={{ '--stage-accent': stageAccent }}
      >
        <Navbar
          onOpenCmd={() => setCmdOpen(true)}
          onOpenBrief={() => setBriefOpen(true)}
          onNavigate={handleNavigate}
          resumeHref={RESUME_HREF}
        />

        <main>
          <Hero
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
            onOpenBrief={() => setBriefOpen(true)}
            onJumpChapter={handleJumpChapter}
            onWorldActive={handleWorldActive}
            resumeHref={RESUME_HREF}
            revealSignal={heroRevealSignal}
          />

          <ApertureShowcase
            ref={showcaseRef}
            onOpenCaseStudy={setSelectedProject}
            onScrollTo={scrollToY}
            onWorldActive={handleWorldActive}
          />

          <ExperienceSection onWorldActive={handleWorldActive} />
        </main>

        <Footer
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenBrief={() => setBriefOpen(true)}
          onReplayIntro={handleReplayIntro}
          onWorldActive={handleWorldActive}
          resumeHref={RESUME_HREF}
        />
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <EvaluatorBriefModal
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        onCopySummary={handleCopySummary}
        summaryCopied={summaryCopied}
        onCopyEmail={handleCopyEmail}
        resumeHref={RESUME_HREF}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onJumpChapter={handleJumpChapter}
        onOpenCaseStudy={setSelectedProject}
        onOpenBrief={() => setBriefOpen(true)}
        onCopyEmail={handleCopyEmail}
        onCopySummary={handleCopySummary}
        onReplayIntro={handleReplayIntro}
        resumeHref={RESUME_HREF}
      />

      {toastMsg && (
        <div className="toast-pill" role="status" aria-live="polite" data-testid="toast-pill">
          <Check size={14} color="#10B981" aria-hidden="true" />
          <span>{toastMsg}</span>
        </div>
      )}
    </MotionConfig>
  );
}
