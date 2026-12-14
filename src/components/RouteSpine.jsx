import { useEffect, useRef } from 'react';

export default function RouteSpine({ containerRef, triggerKey }) {
  const lineRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const lineEl = lineRef.current;
    if (!lineEl) return undefined;

    if (prefersReduced) {
      lineEl.style.transform = 'scaleY(1)';
      return undefined;
    }

    let rafPending = false;

    const updateProgress = () => {
      rafPending = false;
      const host = containerRef.current;
      if (!host || !lineEl) return;

      const rect = host.getBoundingClientRect();
      const viewportPivot = window.innerHeight * 0.45;
      const traveled = viewportPivot - rect.top;
      const ratio = Math.max(0.02, Math.min(1, traveled / Math.max(rect.height, 1)));
      lineEl.style.transform = `scaleY(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef, triggerKey]);

  return (
    <div className="journey-spine" aria-hidden="true">
      <div
        style={{
          position: 'absolute',
          left: '11px',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'var(--border)',
        }}
      />
      <div
        ref={lineRef}
        style={{
          position: 'absolute',
          left: '11px',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'var(--route-blue)',
          transformOrigin: 'top center',
          transform: 'scaleY(0.02)',
          willChange: 'transform',
        }}
      />
      <div className="spine-runner" />
    </div>
  );
}
