import { useEffect, useState } from 'react';
import { motion as Motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export default function Preloader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return 'done';
    try {
      if (sessionStorage.getItem('kk_preloader_seen')) return 'done';
    } catch {
      return 'done';
    }
    return 'counting';
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (phase !== 'counting') return undefined;

    const duration = 560;
    const start = performance.now();
    let rafId = 0;

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-in-out acceleration so numbers snap briskly
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setCount(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        try {
          sessionStorage.setItem('kk_preloader_seen', '1');
        } catch {
          // ignore storage unavailability
        }
        setPhase('lifting');
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'lifting') return undefined;
    const timer = setTimeout(() => setPhase('done'), 340);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <Motion.div
      aria-hidden="true"
      className="preloader-curtain"
      initial={{ y: '0%' }}
      animate={{ y: phase === 'lifting' ? '-100%' : '0%' }}
      transition={{ duration: 0.34, ease: [0.76, 0, 0.24, 1] }}
      style={{ pointerEvents: phase === 'lifting' ? 'none' : 'auto' }}
    >
      <div className="preloader-inner">
        <span className="preloader-label font-mono">{PROFILE.name.toUpperCase()}</span>
        <span className="preloader-count font-mono tabular-nums">
          {String(count).padStart(2, '0')}
        </span>
      </div>
    </Motion.div>
  );
}
