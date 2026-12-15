import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playShutter, playTick } from '../utils/sfx';

const TARGET_NAME = 'KRISHNA KANHAIYA';
const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//';

function IntroHalfContent({ text, tick1Ok, tick2Ok, reticleRef, laserRef, isBottom }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* Precision SVG Target Reticle (120x120) centered at 50% */}
      <div
        ref={reticleRef}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 120,
          height: 120,
          marginLeft: -60,
          marginTop: -60,
          transformOrigin: 'center center',
        }}
      >
        <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
          <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(99, 140, 255, 0.42)" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="60" cy="60" r="28" fill="none" stroke="rgba(165, 180, 252, 0.58)" strokeWidth="1" />
          <path d="M 14 26 L 14 14 L 26 14 M 94 14 L 106 14 L 106 26 M 14 94 L 14 106 L 26 106 M 94 106 L 106 106 L 106 94" fill="none" stroke="#638CFF" strokeWidth="1.5" />
          <line x1="60" y1="4" x2="60" y2="18" stroke="#A5B4FC" strokeWidth="1" />
          <line x1="60" y1="102" x2="60" y2="116" stroke="#A5B4FC" strokeWidth="1" />
          <line x1="4" y1="60" x2="18" y2="60" stroke="#A5B4FC" strokeWidth="1" />
          <line x1="102" y1="60" x2="116" y2="60" stroke="#A5B4FC" strokeWidth="1" />
        </svg>
      </div>

      {/* Horizontal 2px luminous seam laser */}
      <div
        ref={laserRef}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: 2,
          marginTop: -1,
          background: 'linear-gradient(90deg, transparent 0%, #638CFF 20%, #FFFFFF 50%, #638CFF 80%, transparent 100%)',
          boxShadow: '0 0 24px rgba(99, 140, 255, 0.9)',
          transformOrigin: 'center center',
        }}
      />

      {/* Cipher Scramble Display centered cleanly inside reticle */}
      <div
        data-testid={isBottom ? undefined : 'intro-scramble-title'}
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 20px',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.6rem, 3.6vw, 3.2rem)',
          fontWeight: 700,
          letterSpacing: '0.16em',
          color: '#FFFFFF',
          textShadow: '0 0 28px rgba(99, 140, 255, 0.42)',
        }}
      >
        {text}
      </div>

      {/* Sequential Boot Ticks positioned strictly below the 120x120 reticle */}
      <div
        className="font-mono"
        style={{
          position: 'absolute',
          top: 'calc(50% + 82px)',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: 11,
          letterSpacing: '0.08em',
          color: '#638CFF',
          display: 'grid',
          gap: 5,
          padding: '0 16px',
        }}
      >
        <div style={{ opacity: tick1Ok ? 1 : 0, transition: 'opacity 140ms ease' }}>
          [OK] KOCHI · 10.0°N 76.22°E
        </div>
        <div style={{ opacity: tick2Ok ? 1 : 0, color: '#A5B4FC', transition: 'opacity 140ms ease' }}>
          [OK] 5 INTERACTIVE SYSTEMS LOADED
        </div>
      </div>
    </div>
  );
}

export default function IntroSequence({ onShutterStart, onComplete }) {
  const [text, setText] = useState(TARGET_NAME);
  const [tick1Ok, setTick1Ok] = useState(false);
  const [tick2Ok, setTick2Ok] = useState(false);

  const overlayRef = useRef(null);
  const canvasRef = useRef(null);
  const topShutterRef = useRef(null);
  const bottomShutterRef = useRef(null);
  const reticleTopRef = useRef(null);
  const reticleBottomRef = useRef(null);
  const laserTopRef = useRef(null);
  const laserBottomRef = useRef(null);
  const tlRef = useRef(null);
  const skippedRef = useRef(false);

  const onShutterStartRef = useRef(onShutterStart);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onShutterStartRef.current = onShutterStart;
    onCompleteRef.current = onComplete;
  }, [onShutterStart, onComplete]);

  useEffect(() => {
    const finishIntro = () => {
      try {
        sessionStorage.setItem('kk_intro_seen', '1');
      } catch {
        // Ignore sessionStorage restrictions
      }
      onCompleteRef.current?.();
    };

    const triggerSkip = () => {
      if (skippedRef.current) return;
      skippedRef.current = true;
      playTick();
      if (tlRef.current) tlRef.current.kill();
      onShutterStartRef.current?.();
      if (overlayRef.current) overlayRef.current.style.pointerEvents = 'none';
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.16,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
    };

    // 60fps Perspective Horizon Grid Canvas
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    let rafGrid = 0;
    let zOffset = 0;

    const renderGrid = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      zOffset = (zOffset + 0.032) % 1;

      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(w, h) * 0.48);
      glow.addColorStop(0, 'rgba(99, 140, 255, 0.16)');
      glow.addColorStop(0.5, 'rgba(99, 140, 255, 0.04)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(99, 140, 255, 0.28)';
      ctx.lineWidth = 1;

      const rays = 14;
      for (let i = -rays; i <= rays; i += 1) {
        const angle = (i / rays) * Math.PI * 0.48;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.sin(angle) * w, cy + Math.cos(angle) * h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.sin(angle) * w, cy - Math.cos(angle) * h);
        ctx.stroke();
      }

      for (let d = 0; d < 10; d += 1) {
        const norm = (d + zOffset) / 10;
        const exp = norm * norm * norm;
        const spreadY = exp * h * 0.65;
        ctx.strokeStyle = `rgba(165, 180, 252, ${(0.06 + exp * 0.28).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, cy + spreadY);
        ctx.lineTo(w, cy + spreadY);
        ctx.moveTo(0, cy - spreadY);
        ctx.lineTo(w, cy - spreadY);
        ctx.stroke();
      }

      rafGrid = requestAnimationFrame(renderGrid);
    };
    rafGrid = requestAnimationFrame(renderGrid);

    // Master 1.65s choreography (runs strictly once without restarts)
    let scrambleRaf = 0;
    const tl = gsap.timeline();
    tlRef.current = tl;

    const reticles = [reticleTopRef.current, reticleBottomRef.current];
    const lasers = [laserTopRef.current, laserBottomRef.current];

    gsap.set(reticles, { scale: 1.6, rotate: -45, opacity: 0 });
    gsap.set(lasers, { scaleX: 0, opacity: 0.95 });

    // Phase A (0.00s -> 0.55s)
    tl.to(
      reticles,
      {
        scale: 1,
        rotate: 0,
        opacity: 1,
        duration: 0.52,
        ease: 'power4.out',
      },
      0
    );

    // Phase B (0.45s -> 1.05s)
    tl.call(
      () => {
        const start = performance.now();
        const duration = 550;
        const runScramble = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const lockedCount = Math.floor(t * TARGET_NAME.length);
          let out = '';
          for (let i = 0; i < TARGET_NAME.length; i += 1) {
            if (TARGET_NAME[i] === ' ') out += ' ';
            else if (i < lockedCount) out += TARGET_NAME[i];
            else out += CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
          }
          setText(out);
          if (t < 1 && !skippedRef.current) {
            scrambleRaf = requestAnimationFrame(runScramble);
          } else {
            setText(TARGET_NAME);
          }
        };
        scrambleRaf = requestAnimationFrame(runScramble);
      },
      null,
      0.45
    );

    tl.call(() => setTick1Ok(true), null, 0.55);
    tl.call(() => setTick2Ok(true), null, 0.78);

    tl.to(
      lasers,
      {
        scaleX: 1,
        duration: 0.48,
        ease: 'power3.inOut',
      },
      0.52
    );

    // Phase C (1.05s -> 1.65s): Dual Split-Shutter Blast Into Hero
    tl.call(
      () => {
        if (skippedRef.current) return;
        if (overlayRef.current) overlayRef.current.style.pointerEvents = 'none';
        if (canvasRef.current) canvasRef.current.style.opacity = '0';
        playShutter();
        onShutterStartRef.current?.();
      },
      null,
      1.05
    );

    tl.to(
      topShutterRef.current,
      {
        yPercent: -105,
        duration: 0.6,
        ease: 'expo.inOut',
      },
      1.05
    );

    tl.to(
      bottomShutterRef.current,
      {
        yPercent: 105,
        duration: 0.6,
        ease: 'expo.inOut',
        onComplete: finishIntro,
      },
      1.05
    );

    const host = overlayRef.current;
    const onKeyDown = () => triggerSkip();
    const onClick = () => triggerSkip();
    window.addEventListener('keydown', onKeyDown, { once: true });
    if (host) host.addEventListener('click', onClick, { once: true });

    return () => {
      cancelAnimationFrame(rafGrid);
      cancelAnimationFrame(scrambleRaf);
      window.removeEventListener('keydown', onKeyDown);
      if (host) host.removeEventListener('click', onClick);
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      data-testid="intro-sequence"
      role="button"
      tabIndex={0}
      aria-label="Skip intro animation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      {/* Top Split Shutter */}
      <div
        ref={topShutterRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: '#040508',
          clipPath: 'inset(0 0 50% 0)',
          overflow: 'hidden',
          willChange: 'transform',
        }}
      >
        <IntroHalfContent
          text={text}
          tick1Ok={tick1Ok}
          tick2Ok={tick2Ok}
          reticleRef={reticleTopRef}
          laserRef={laserTopRef}
        />
      </div>

      {/* Bottom Split Shutter */}
      <div
        ref={bottomShutterRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: '#040508',
          clipPath: 'inset(50% 0 0 0)',
          overflow: 'hidden',
          willChange: 'transform',
        }}
      >
        <IntroHalfContent
          text={text}
          tick1Ok={tick1Ok}
          tick2Ok={tick2Ok}
          reticleRef={reticleBottomRef}
          laserRef={laserBottomRef}
          isBottom
        />
      </div>

      {/* Live 60fps Perspective Horizon Grid Overlay (renders cleanly over doors at zIndex 1 until 1.05s) */}
      <canvas
        ref={canvasRef}
        data-testid="intro-horizon-canvas"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
          transition: 'opacity 100ms ease',
        }}
      />

      {/* Quiet Skip Hint */}
      <div
        className="font-mono"
        style={{
          position: 'fixed',
          right: 'clamp(16px, 3vw, 32px)',
          bottom: 'clamp(16px, 3vw, 28px)',
          zIndex: 10,
          fontSize: 10.5,
          letterSpacing: '0.08em',
          color: 'rgba(165, 180, 252, 0.72)',
          pointerEvents: 'none',
        }}
      >
        PRESS ANY KEY OR CLICK TO SKIP
      </div>
    </div>
  );
}
