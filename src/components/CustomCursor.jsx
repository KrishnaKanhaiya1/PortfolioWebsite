import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const cursorRef = useRef(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (!enabled) return undefined;

    let rafId = 0;

    const resolveTargetLabel = (el) => {
      if (!el || typeof el.closest !== 'function') return '';
      if (el.closest('.drawer-panel, .drawer-sheet, .modal-card, .modal-daylight-card, .palette-card, [role="dialog"]')) {
        const explicitCtrl = el.closest('[data-cursor]');
        return explicitCtrl && explicitCtrl.matches('button, a') ? explicitCtrl.getAttribute('data-cursor') || '' : '';
      }
      const hit = el.closest('[data-cursor]');
      if (!hit) return '';
      const ctrl = el.closest('button, a, input, select, [role="switch"]');
      if (ctrl && !ctrl.isSameNode(hit)) return '';
      return hit.getAttribute('data-cursor') || '';
    };

    const onMove = (e) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      setVisible(true);
      setLabel(resolveTargetLabel(e.target));
    };

    const onScroll = () => {
      const under = document.elementFromPoint(targetPos.current.x, targetPos.current.y);
      setLabel(resolveTargetLabel(under));
    };

    const onDown = () => setLabel('');
    const onLeave = () => {
      setVisible(false);
      setLabel('');
    };

    const loop = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.2;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      data-testid="custom-cursor"
      aria-hidden="true"
      className={`custom-cursor ${visible ? 'is-visible' : ''} ${label ? 'has-label' : ''}`}
    >
      {label ? <span className="font-mono">{label}</span> : null}
    </div>
  );
}
