import { useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { Clock, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { SWISS_SPRING } from '../../data/editorial';

const QUEUE_ITEMS = [
  { id: '#402', title: 'Enterprise Billing', tag: 'v1 · Open', selected: true },
  { id: '#401', title: 'Webhook Timeout', tag: 'v4 · Assigned', selected: false },
  { id: '#399', title: 'Invoice Export', tag: 'v2 · Resolved', selected: false },
];

export default function ArvoInstrument() {
  const [slaPaused, setSlaPaused] = useState(false);
  const [racePhase, setRacePhase] = useState('idle'); // 'idle' | 'claiming' | 'resolved'
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSimulateRace = () => {
    if (racePhase !== 'idle') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setRacePhase('idle');
      return;
    }

    setRacePhase('claiming');
    timerRef.current = setTimeout(() => {
      setRacePhase('resolved');
    }, 180);
  };

  const versionLabel = racePhase === 'idle' ? 'v1 · Open' : 'v2 · Owned by Meera';

  return (
    <div className="inst-light" data-testid="instrument-arvo">
      <div className="arvo-chrome">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <div className="arvo-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            arvo.app / inbox / #402
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSlaPaused((p) => !p)}
          data-testid="arvo-sla-toggle"
          className="inst-pill"
          style={{
            background: slaPaused ? 'var(--amber-bg)' : 'var(--emerald-bg)',
            color: slaPaused ? 'var(--amber-ink)' : 'var(--emerald-ink)',
            border: slaPaused
              ? '1px solid rgba(217, 119, 6, 0.25)'
              : '1px solid rgba(16, 185, 129, 0.25)',
          }}
        >
          <Clock size={11} aria-hidden="true" />
          <span>{slaPaused ? 'Fri 18:30 · SLA Paused' : 'Fri 16:30 · SLA Active'}</span>
        </button>
      </div>

      <div className="arvo-body">
        <aside className="arvo-sidebar" aria-label="Ticket queue">
          <div>
            <div
              className="mono"
              style={{
                padding: '10px 12px 6px',
                fontSize: 10,
                letterSpacing: '0.07em',
                color: 'var(--ink-3)',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              QUEUE · 3
            </div>
            {QUEUE_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`arvo-queue-item ${item.selected ? 'is-selected' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontWeight: item.selected ? 600 : 500, color: item.selected ? 'var(--ink-1)' : 'var(--ink-2)' }}>
                    {item.id} {item.title}
                  </span>
                </div>
                <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)', marginTop: 2 }}>
                  {item.selected ? versionLabel : item.tag}
                </div>
              </div>
            ))}
          </div>

          <div
            className="mono"
            style={{
              padding: '10px 12px',
              borderTop: '1px solid var(--hairline)',
              fontSize: 10,
              lineHeight: 1.45,
              color: 'var(--ink-3)',
            }}
          >
            <div>Mon–Fri 09:30–18:30 IST</div>
            <div>{slaPaused ? 'Timer frozen · After hours' : '21 holidays indexed'}</div>
          </div>
        </aside>

        <div className="arvo-main">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.02em' }}>
                #402 · Enterprise Billing
              </div>
              <Motion.span
                key={versionLabel}
                initial={{ opacity: 0.5, y: -3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SWISS_SPRING}
                className="inst-pill"
                style={{
                  background: racePhase === 'idle' ? 'var(--bg-surface-sub)' : 'var(--emerald-bg)',
                  color: racePhase === 'idle' ? 'var(--ink-2)' : 'var(--emerald-ink)',
                  border: '1px solid var(--hairline-strong)',
                }}
              >
                {versionLabel}
              </Motion.span>
            </div>

            <div
              style={{
                marginTop: 12,
                padding: '11px 13px',
                borderRadius: 8,
                background: 'var(--bg-surface-sub)',
                border: '1px solid var(--hairline)',
                fontSize: 12.5,
                lineHeight: 1.5,
                color: 'var(--ink-2)',
              }}
            >
              &ldquo;Double charge appeared on our Q4 renewal invoice—need refund confirmation before 5 PM.&rdquo;
            </div>
          </div>

          <div className="arvo-claim-bar">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
              <div className="agent-chip">
                <span
                  className="agent-avatar"
                  style={{
                    background: racePhase !== 'idle' ? 'var(--emerald-bg)' : '#ECEAE3',
                    color: racePhase !== 'idle' ? 'var(--emerald-ink)' : 'var(--ink-1)',
                  }}
                >
                  MN
                </span>
                <span>Meera Nair</span>
              </div>

              <div className="agent-chip">
                <span
                  className="agent-avatar"
                  style={{
                    background: racePhase === 'resolved' ? 'var(--amber-bg)' : '#ECEAE3',
                    color: racePhase === 'resolved' ? 'var(--amber-ink)' : 'var(--ink-1)',
                  }}
                >
                  RS
                </span>
                <span>Rahul Sharma</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulateRace}
              data-testid="arvo-simulate-race"
              className="btn-tactile"
              style={{
                background: racePhase === 'idle' ? 'var(--ink-1)' : 'var(--bg-surface)',
                color: racePhase === 'idle' ? 'var(--bg-paper)' : 'var(--ink-1)',
                border: '1px solid var(--hairline-strong)',
                borderRadius: 6,
                padding: '7px 12px',
                fontSize: 12,
              }}
            >
              {racePhase === 'idle' ? (
                <span>Simulate Race</span>
              ) : (
                <>
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>Reset</span>
                </>
              )}
            </button>
          </div>

          <div style={{ minHeight: 68 }}>
            <AnimatePresence mode="wait">
              {racePhase === 'idle' && (
                <Motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mono"
                  style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px dashed var(--hairline-strong)',
                    fontSize: 11,
                    color: 'var(--ink-3)',
                  }}
                >
                  Postgres CAS · expected version: 1 · click Simulate Race to test concurrent claims
                </Motion.div>
              )}

              {racePhase === 'claiming' && (
                <Motion.div
                  key="claiming"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={SWISS_SPRING}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: 'var(--emerald-bg)',
                    border: '1px solid rgba(16, 185, 129, 0.28)',
                    color: 'var(--emerald-ink)',
                    fontSize: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 500 }}>
                    <CheckCircle2 size={14} aria-hidden="true" />
                    t=0ms · Meera claimed #402 (v1 → v2)
                  </span>
                  <span className="mono" style={{ fontSize: 10.5 }}>200 OK</span>
                </Motion.div>
              )}

              {racePhase === 'resolved' && (
                <Motion.div
                  key="resolved"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={SWISS_SPRING}
                  style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: 11,
                      color: 'var(--emerald-ink)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <CheckCircle2 size={12} aria-hidden="true" />
                    <span>t=0ms Meera locked v1 → v2 cleanly</span>
                  </div>
                  <div
                    data-testid="arvo-conflict-banner"
                    style={{
                      padding: '9px 12px',
                      borderRadius: 8,
                      background: 'var(--amber-bg)',
                      border: '1px solid rgba(217, 119, 6, 0.28)',
                      color: 'var(--amber-ink)',
                      fontSize: 12,
                      lineHeight: 1.4,
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: 7, flex: '1 1 200px' }}>
                      <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                      <span>Meera claimed #402 40ms ago — view her reply draft instead of sending a duplicate</span>
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: 10.5,
                        fontWeight: 600,
                        padding: '3px 7px',
                        borderRadius: 5,
                        background: 'rgba(146, 64, 14, 0.12)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      HTTP 409 · CAS
                    </span>
                  </div>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
