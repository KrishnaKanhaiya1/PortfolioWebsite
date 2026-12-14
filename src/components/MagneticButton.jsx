import { useRef, useState } from 'react';
import { motion as Motion } from 'motion/react';

/**
 * Subtle magnetic spring wrapper (desktop fine pointer only, max ±5px pull).
 * Disabled automatically under prefers-reduced-motion.
 */
export default function MagneticButton({ children, className = '', style, maxOffset = 5 }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({
      x: Math.max(-maxOffset, Math.min(maxOffset, nx * maxOffset * 2)),
      y: Math.max(-maxOffset, Math.min(maxOffset, ny * maxOffset * 2)),
    });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <Motion.span
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 360, damping: 24, mass: 0.45 }}
      className={className}
      style={{ display: 'inline-flex', ...style }}
    >
      {children}
    </Motion.span>
  );
}
