import { useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, CheckCircle2, Clock, Lock, RotateCcw } from 'lucide-react';
import { playDeflect, playSuccess, playTick } from '../../utils/sfx';

const QUEUE = [
  { id: '#402', title: 'Enterprise Billing', tag: 'Urgent', active: true },
  { id: '#401', title: 'Webhook Retry', tag: 'Open', active: false },
  { id: '#399', title: 'Invoice Export', tag: 'Pending', active: false },
];

export default function ArvoPanel() {
  const [raceState, setRaceState] = useState('idle'); // 'idle' | 'claiming' | 'settled'
  const [slaMode, setSlaMode] = useState('active'); // 'active' | 'paused'
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const timersRef = useRef([]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const triggerRace = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (raceState === 'settled') {
      playTick();
      setRaceState('idle');
      return;
    }
    playTick();
    setRaceState('claiming');
    timersRef.current.push(
      setTimeout(() => {
        playSuccess();
      }, 170),
      setTimeout(() => {
        setRaceState('settled');
        playDeflect();
      }, 260)
    );
  };

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 10).toFixed(2)),
      ry: Number((nx * 10).toFixed(2)),
    });
  };

  return (
    <div className="panel-inner panel-arvo" data-cursor="DRAG">
      <Motion.div
        className="arvo-dark-shell"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <aside className="arvo-dark-sidebar" aria-label="Support queue">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: '#FFFFFF' }}>Inbox</span>
            <span className="font-mono" style={{ fontSize: 11, padding: '2px 7px', borderRadius: 999, background: 'rgba(99,140,255,0.18)', color: '#93B4FF' }}>
              3
            </span>
          </div>

          <div style={{ display: 'grid', gap: 6 }}>
            {QUEUE.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: '9px 10px',
                  borderRadius: 10,
                  background: item.active ? 'rgba(99, 140, 255, 0.14)' : 'transparent',
                  border: `1px solid ${item.active ? 'rgba(99, 140, 255, 0.35)' : 'transparent'}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                  <span className="font-mono" style={{ color: item.active ? '#93B4FF' : 'var(--ink-3)' }}>{item.id}</span>
                  <span style={{ color: 'var(--ink-3)' }}>{item.tag}</span>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: item.active ? 600 : 500, color: item.active ? '#FFFFFF' : 'var(--ink-2)', marginTop: 2 }}>
                  {item.title}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--hairline)' }}>
            <div className="font-mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>SLA CLOCK</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 2 }}>Mon–Fri 09:30–18:30 IST</div>
          </div>
        </aside>

        <div className="arvo-dark-main">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingBottom: 10, borderBottom: '1px solid var(--hairline)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 14.5, fontWeight: 600, color: '#FFFFFF' }}>#402 · Enterprise Billing</span>
              <span
                data-testid="arvo-version-pill"
                className="font-mono"
                style={{
                  fontSize: 11,
                  padding: '3px 9px',
                  borderRadius: 999,
                  background: raceState === 'idle' ? 'rgba(99, 140, 255, 0.16)' : 'rgba(16, 185, 129, 0.18)',
                  color: raceState === 'idle' ? '#93B4FF' : '#6EE7B7',
                  border: `1px solid ${raceState === 'idle' ? 'rgba(99, 140, 255, 0.35)' : 'rgba(16, 185, 129, 0.35)'}`,
                }}
              >
                {raceState === 'idle' ? 'v1 · Open' : 'v2 · Owned by Meera'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', position: 'relative', zIndex: 10 }}>
              <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, color: slaMode === 'active' ? '#6EE7B7' : '#FCD34D' }}>
                <Clock size={12} aria-hidden="true" />
                {slaMode === 'active' ? '02h 00m left' : 'Paused to Mon 09:30'}
              </span>

              <div className="seg-dark" role="group" aria-label="IST SLA toggle">
                {[
                  { id: 'active', label: 'Fri 16:30 Active' },
                  { id: 'paused', label: 'Fri 18:30 Paused' },
                ].map((opt) => {
                  const active = slaMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => { playTick(); setSlaMode(opt.id); }}
                      className={`seg-dark-btn pressable ${active ? 'active' : ''}`}
                    >
                      {active && (
                        <Motion.span
                          layoutId="arvo-dark-sla"
                          className="seg-dark-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div style={{ padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--hairline)', fontSize: 13, color: 'var(--ink-2)' }}>
            &ldquo;Double charge appeared on our Q4 renewal invoice—need refund confirmation before 5 PM.&rdquo;
          </div>

          {/* 28px Animated Lock Contention Race Track */}
          <div
            data-testid="arvo-race-track"
            style={{
              height: 28,
              borderRadius: 999,
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.09)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              padding: '0 12px',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', left: 18, right: 18, height: 1, background: 'rgba(255, 255, 255, 0.10)' }} />

            {/* Left Origin Tag */}
            <span className="font-mono" style={{ fontSize: 9.5, color: 'var(--ink-3)', position: 'relative', zIndex: 1 }}>
              REQ POOL
            </span>

            {/* Central Postgres Lock Node + Pulses */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 22,
                height: 22,
                borderRadius: 999,
                background: raceState !== 'idle' ? 'rgba(16, 185, 129, 0.22)' : 'rgba(255,255,255,0.06)',
                border: `1px solid ${raceState !== 'idle' ? '#34D399' : 'rgba(255,255,255,0.22)'}`,
                display: 'grid',
                placeItems: 'center',
                zIndex: 3,
                transition: 'background 180ms ease, border-color 180ms ease',
              }}
            >
              <Lock size={11} color={raceState !== 'idle' ? '#6EE7B7' : '#9DA3B4'} aria-hidden="true" />
              {raceState !== 'idle' && (
                <Motion.span
                  key="emerald-lock-ring"
                  initial={{ scale: 0.8, opacity: 0.9 }}
                  animate={{ scale: 2.1, opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  style={{ position: 'absolute', inset: -2, borderRadius: 999, border: '1.5px solid #34D399', pointerEvents: 'none' }}
                />
              )}
              {raceState === 'settled' && (
                <Motion.span
                  key="amber-shock-ring"
                  initial={{ scale: 0.7, opacity: 0.95 }}
                  animate={{ scale: 2.4, opacity: 0 }}
                  transition={{ duration: 0.48, ease: 'easeOut' }}
                  style={{ position: 'absolute', inset: -2, borderRadius: 999, border: '1.5px solid #F59E0B', pointerEvents: 'none' }}
                />
              )}
            </div>

            {/* Meera Signal Dot (t=0ms -> Center Lock) */}
            <Motion.span
              aria-hidden="true"
              initial={false}
              animate={
                raceState === 'idle'
                  ? { left: '16%', opacity: 0.35, scale: 0.85 }
                  : { left: '49%', opacity: 1, scale: 1.15 }
              }
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                top: '50%',
                marginTop: -4,
                width: 8,
                height: 8,
                borderRadius: 999,
                background: '#34D399',
                boxShadow: '0 0 12px rgba(52, 211, 153, 0.9)',
                zIndex: 4,
              }}
            />

            {/* Rahul Signal Dot (t=+40ms -> hits center then deflects backward) */}
            <Motion.span
              aria-hidden="true"
              initial={false}
              animate={
                raceState === 'idle'
                  ? { left: '12%', opacity: 0.35, scale: 0.85 }
                  : raceState === 'claiming'
                    ? { left: '44%', opacity: 1, scale: 1 }
                    : { left: '22%', opacity: 0.95, scale: 1 }
              }
              transition={
                raceState === 'settled'
                  ? { type: 'spring', stiffness: 460, damping: 18 }
                  : { duration: 0.22, delay: raceState === 'claiming' ? 0.04 : 0 }
              }
              style={{
                position: 'absolute',
                top: '50%',
                marginTop: -4,
                width: 8,
                height: 8,
                borderRadius: 999,
                background: '#F59E0B',
                boxShadow: '0 0 12px rgba(245, 158, 11, 0.9)',
                zIndex: 4,
              }}
            />

            <span
              className="font-mono"
              style={{
                marginLeft: 'auto',
                fontSize: 9.5,
                fontWeight: 600,
                color: raceState === 'settled' ? '#FBBF24' : raceState === 'claiming' ? '#6EE7B7' : 'var(--ink-3)',
                position: 'relative',
                zIndex: 1,
              }}
            >
              {raceState === 'settled' ? '409 CAS BLOCKED' : raceState === 'claiming' ? 'ACQUIRING LOCK...' : 'READY'}
            </span>
          </div>

          <div style={{ display: 'grid', gap: 7 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 10, background: raceState !== 'idle' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(255,255,255,0.03)', border: `1px solid ${raceState !== 'idle' ? 'rgba(16,185,129,0.35)' : 'var(--hairline)'}` }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#FFFFFF' }}>
                <CheckCircle2 size={14} color={raceState !== 'idle' ? '#34D399' : '#6C7284'} aria-hidden="true" />
                Meera Nair <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>· t=0ms</span>
              </span>
              <span className="font-mono" style={{ fontSize: 11, color: raceState !== 'idle' ? '#6EE7B7' : 'var(--ink-3)' }}>
                {raceState === 'idle' ? 'Ready' : 'v1 → v2 Locked'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 10, background: raceState === 'settled' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(255,255,255,0.03)', border: `1px solid ${raceState === 'settled' ? 'rgba(245,158,11,0.36)' : 'var(--hairline)'}` }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#FFFFFF' }}>
                <AlertTriangle size={14} color={raceState === 'settled' ? '#FBBF24' : '#6C7284'} aria-hidden="true" />
                Rahul Sharma <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>· t=+40ms</span>
              </span>
              <span data-testid="arvo-cas-badge" className="font-mono" style={{ fontSize: 11, padding: '2px 8px', borderRadius: 999, background: raceState === 'settled' ? 'rgba(245,158,11,0.22)' : 'rgba(255,255,255,0.06)', color: raceState === 'settled' ? '#FCD34D' : 'var(--ink-3)' }}>
                {raceState === 'settled' ? 'HTTP 409 CAS' : 'Ready'}
              </span>
            </div>

            <AnimatePresence initial={false}>
              {raceState === 'settled' && (
                <Motion.div
                  data-testid="arvo-conflict-banner"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  style={{ padding: '8px 12px', borderRadius: 10, background: 'rgba(245,158,11,0.14)', border: '1px solid rgba(245,158,11,0.35)', color: '#FDE68A', fontSize: 12 }}
                >
                  Meera claimed #402 40ms ago — view her reply draft instead of sending a duplicate.
                </Motion.div>
              )}
            </AnimatePresence>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, position: 'relative', zIndex: 10 }}>
            <button
              type="button"
              onClick={triggerRace}
              data-testid="arvo-simulate-btn"
              className="btn-luminous pressable"
              style={{ height: 36, padding: '0 16px', fontSize: 12.5 }}
            >
              {raceState === 'settled' ? (
                <>
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Reset</span>
                </>
              ) : (
                <span>Simulate Race</span>
              )}
            </button>

            <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>
              Optimistic Postgres CAS
            </span>
          </div>
        </div>
      </Motion.div>
    </div>
  );
}
