import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { playShutter, playTick } from '../utils/sfx';

const TARGET_NAME = 'KRISHNA KANHAIYA';
const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//';

function IntroDoorContent({ text, reticleRef, laserRef, ticksReady, hideId }) {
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
      {/* Precision SVG center reticle */}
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
          <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(91, 124, 255, 0.36)" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="60" cy="60" r="28" fill="none" stroke="rgba(224, 231, 255, 0.5)" strokeWidth="1" />
          <path d="M 16 28 L 16 16 L 28 16 M 92 16 L 104 16 L 104 28 M 16 92 L 16 104 L 28 104 M 92 104 L 104 104 L 104 92" fill="none" stroke="#5B7CFF" strokeWidth="1.5" />
          <line x1="60" y1="4" x2="60" y2="18" stroke="#E0E7FF" strokeWidth="1" />
          <line x1="60" y1="102" x2="60" y2="116" stroke="#E0E7FF" strokeWidth="1" />
        </svg>
      </div>

      {/* 1px horizontal seam laser */}
      <div
        ref={laserRef}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: 1,
          background: 'linear-gradient(90deg, transparent 0%, #5B7CFF 22%, #FFFFFF 50%, #5B7CFF 78%, transparent 100%)',
          boxShadow: '0 0 22px rgba(91, 124, 255, 0.9)',
          transformOrigin: 'center center',
        }}
      />

      {/* Cipher Scramble Display */}
      <div
        data-testid={hideId ? undefined : 'intro-scramble-title'}
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 20px',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.55rem, 3.6vw, 3.1rem)',
          fontWeight: 700,
          letterSpacing: '0.18em',
          color: '#FFFFFF',
          textShadow: '0 0 26px rgba(91, 124, 255, 0.42)',
        }}
      >
        {text}
      </div>

      {/* Flanked Mono Telemetry strictly below reticle */}
      <div
        className="font-mono"
        style={{
          position: 'absolute',
          top: 'calc(50% + 78px)',
          left: 0,
          right: 0,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 24px',
          fontSize: 11,
          letterSpacing: '0.09em',
          color: '#7D95FF',
          opacity: ticksReady ? 1 : 0,
          transition: 'opacity 180ms ease',
          padding: '0 16px',
        }}
      >
        <span>10.0°N 76.22°E · KOCHI</span>
        <span style={{ color: '#A5B4FC' }}>SYSTEMS READY</span>
      </div>
    </div>
  );
}

export default function IntroSequence({ onShutterStart, onComplete }) {
  const [text, setText] = useState(TARGET_NAME);
  const [ticksReady, setTicksReady] = useState(false);

  const overlayRef = useRef(null);
  const topDoorRef = useRef(null);
  const bottomDoorRef = useRef(null);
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
    const finish = () => {
      try {
        sessionStorage.setItem('kk_intro_v2', '1');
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
        duration: 0.14,
        ease: 'power2.out',
        onComplete: finish,
      });
    };

    let scrambleRaf = 0;
    const tl = gsap.timeline();
    tlRef.current = tl;

    const reticles = [reticleTopRef.current, reticleBottomRef.current];
    const lasers = [laserTopRef.current, laserBottomRef.current];

    gsap.set(reticles, { scale: 1.5, rotate: -35, opacity: 0 });
    gsap.set(lasers, { scaleX: 0, opacity: 0.95 });

    // 0.00s -> 0.55s: 1px laser + center reticle lock
    tl.to(
      lasers,
      {
        scaleX: 1,
        duration: 0.52,
        ease: 'expo.out',
      },
      0
    );
    tl.to(
      reticles,
      {
        scale: 1,
        rotate: 0,
        opacity: 1,
        duration: 0.54,
        ease: 'power4.out',
      },
      0
    );

    // 0.30s -> 0.90s: cipher scramble resolving into KRISHNA KANHAIYA + telemetry
    tl.call(
      () => {
        setTicksReady(true);
        const start = performance.now();
        const duration = 560;
        const step = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const locked = Math.floor(p * TARGET_NAME.length);
          let next = '';
          for (let i = 0; i < TARGET_NAME.length; i += 1) {
            if (TARGET_NAME[i] === ' ') next += ' ';
            else if (i < locked) next += TARGET_NAME[i];
            else next += CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
          }
          setText(next);
          if (p < 1 && !skippedRef.current) {
            scrambleRaf = requestAnimationFrame(step);
          } else {
            setText(TARGET_NAME);
          }
        };
        scrambleRaf = requestAnimationFrame(step);
      },
      null,
      0.30
    );

    // 0.90s -> 1.50s: Split-aperture blast uncovering live LiquidSilkCanvas Hero
    tl.call(
      () => {
        if (skippedRef.current) return;
        if (overlayRef.current) overlayRef.current.style.pointerEvents = 'none';
        playShutter();
        onShutterStartRef.current?.();
      },
      null,
      0.90
    );

    tl.to(
      topDoorRef.current,
      {
        yPercent: -104,
        duration: 0.60,
        ease: 'expo.inOut',
      },
      0.90
    );

    tl.to(
      bottomDoorRef.current,
      {
        yPercent: 104,
        duration: 0.60,
        ease: 'expo.inOut',
        onComplete: finish,
      },
      0.90
    );

    const host = overlayRef.current;
    const onKey = () => triggerSkip();
    const onClick = () => triggerSkip();
    window.addEventListener('keydown', onKey, { once: true });
    if (host) host.addEventListener('click', onClick, { once: true });

    return () => {
      cancelAnimationFrame(scrambleRaf);
      window.removeEventListener('keydown', onKey);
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
      aria-label="Skip boot sequence"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <div
        ref={topDoorRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: '#040508',
          clipPath: 'inset(0 0 50% 0)',
          overflow: 'hidden',
          willChange: 'transform',
        }}
      >
        <IntroDoorContent
          text={text}
          reticleRef={reticleTopRef}
          laserRef={laserTopRef}
          ticksReady={ticksReady}
        />
      </div>

      <div
        ref={bottomDoorRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: '#040508',
          clipPath: 'inset(50% 0 0 0)',
          overflow: 'hidden',
          willChange: 'transform',
        }}
      >
        <IntroDoorContent
          text={text}
          reticleRef={reticleBottomRef}
          laserRef={laserBottomRef}
          ticksReady={ticksReady}
          hideId
        />
      </div>

      <div
        className="font-mono"
        style={{
          position: 'fixed',
          right: 'clamp(16px, 3vw, 32px)',
          bottom: 'clamp(16px, 3vw, 26px)',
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
