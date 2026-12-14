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

    const onMove = (e) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      setVisible(true);

      if (e.target?.closest?.('.drawer-panel, .modal-card, .cmd-panel, [role="dialog"]')) {
        setLabel('');
        return;
      }

      const hit = e.target?.closest?.('[data-cursor]');
      const ctrl = e.target?.closest?.('button, a, input, select, [role="switch"]');
      if (ctrl && (!hit || !ctrl.isSameNode(hit))) {
        setLabel('');
        return;
      }
      setLabel(hit ? hit.getAttribute('data-cursor') || '' : '');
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
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`custom-cursor ${visible ? 'is-visible' : ''} ${label ? 'has-label' : ''}`}
    >
      {label ? <span className="font-mono">{label}</span> : null}
    </div>
  );
}
