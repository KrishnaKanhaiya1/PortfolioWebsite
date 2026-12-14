import { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Clock, RotateCcw } from 'lucide-react';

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
      setRaceState('idle');
      return;
    }
    setRaceState('claiming');
    timersRef.current.push(setTimeout(() => setRaceState('settled'), 220));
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
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingBottom: 12, borderBottom: '1px solid var(--hairline)' }}>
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

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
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
                      onClick={() => setSlaMode(opt.id)}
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

          <div style={{ padding: '11px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--hairline)', fontSize: 13, color: 'var(--ink-2)' }}>
            &ldquo;Double charge appeared on our Q4 renewal invoice—need refund confirmation before 5 PM.&rdquo;
          </div>

          <div style={{ display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 10, background: raceState !== 'idle' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(255,255,255,0.03)', border: `1px solid ${raceState !== 'idle' ? 'rgba(16,185,129,0.35)' : 'var(--hairline)'}` }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#FFFFFF' }}>
                <CheckCircle2 size={14} color={raceState !== 'idle' ? '#34D399' : '#6C7284'} aria-hidden="true" />
                Meera Nair <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>· t=0ms</span>
              </span>
              <span className="font-mono" style={{ fontSize: 11, color: raceState !== 'idle' ? '#6EE7B7' : 'var(--ink-3)' }}>
                {raceState === 'idle' ? 'Ready' : 'v1 → v2 Locked'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 12px', borderRadius: 10, background: raceState === 'settled' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(255,255,255,0.03)', border: `1px solid ${raceState === 'settled' ? 'rgba(245,158,11,0.36)' : 'var(--hairline)'}` }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#FFFFFF' }}>
                <AlertTriangle size={14} color={raceState === 'settled' ? '#FBBF24' : '#6C7284'} aria-hidden="true" />
                Rahul Sharma <span className="font-mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>· t=+40ms</span>
              </span>
              <span data-testid="arvo-cas-badge" className="font-mono" style={{ fontSize: 11, padding: '2px 8px', borderRadius: 999, background: raceState === 'settled' ? 'rgba(245,158,11,0.22)' : 'rgba(255,255,255,0.06)', color: raceState === 'settled' ? '#FCD34D' : 'var(--ink-3)' }}>
                {raceState === 'settled' ? 'HTTP 409 CAS' : 'Ready'}
              </span>
            </div>

            {raceState === 'settled' && (
              <Motion.div
                data-testid="arvo-conflict-banner"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ padding: '9px 12px', borderRadius: 10, background: 'rgba(245,158,11,0.14)', border: '1px solid rgba(245,158,11,0.35)', color: '#FDE68A', fontSize: 12 }}
              >
                Meera claimed #402 40ms ago — view her reply draft instead of sending a duplicate.
              </Motion.div>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <button
              type="button"
              onClick={triggerRace}
              data-testid="arvo-simulate-btn"
              className="btn-luminous pressable"
              style={{ height: 38, padding: '0 16px', fontSize: 13 }}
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
