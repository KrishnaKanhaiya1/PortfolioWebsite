import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  Copy,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { PROFILE, PROJECTS } from '../data/portfolio';

const SPECIMENS = [
  {
    id: 'arvo-frontdesk',
    short: 'Arvo',
    label: 'Optimistic Concurrency & IST SLA',
    headline: 'Atomic v1 -> v2 claim guards concurrent replies; clock pauses off-hours.',
    metrics: [
      { key: 'Lock Strategy', val: 'CAS · 409 on stale v', tone: 'blue' },
      { key: 'Business Clock', val: '09:30–18:30 IST', tone: 'emerald' },
    ],
    codeLine: 'updateMany({ id, version }) -> count === 0 ? 409 : 200',
  },
  {
    id: 'smarttour',
    short: 'SmartTour',
    label: 'Schema-Guarded Multi-Agent Travel',
    headline: '6 Gemini sub-agents validated by Zod and persisted offline via Dexie.',
    metrics: [
      { key: 'Output Guard', val: 'Zod + retry fallback', tone: 'emerald' },
      { key: 'Offline Read', val: 'Dexie IndexedDB · 0ms', tone: 'blue' },
    ],
    codeLine: 'ItinerarySchema.parse(payload) -> db.trips.put(plan)',
  },
  {
    id: 'smart-incentive-calculator',
    short: 'Incentive',
    label: 'Retroactive Commission Engine',
    headline: 'Single unified rate across total units with dynamic Prisma slab bounds.',
    metrics: [
      { key: '7 -> 8 Units', val: '₹17.5k -> ₹40.0k jump', tone: 'amber' },
      { key: 'Validation', val: 'Sequential non-overlap', tone: 'emerald' },
    ],
    codeLine: 'totalIncentive = qty * matchedTier.incentivePerCar',
  },
  {
    id: 'coastguard-ai',
    short: 'CoastGuard',
    label: '1st Place · Zyfer National Hackathon',
    headline: 'Couples tide, rainfall, and mangrove attenuation with Haversine evacuation.',
    metrics: [
      { key: 'Bioshield Cap', val: 'Up to -0.50 risk', tone: 'emerald' },
      { key: 'Evacuation', val: '1.2 m/s · Haversine', tone: 'blue' },
    ],
    codeLine: 'risk = clamp(0.3 + storm + tide + rain - mangrove)',
  },
  {
    id: 'ecu-server',
    short: 'ECU TCP',
    label: 'POSIX C++17 Binary Packet Server',
    headline: 'Reassembles fragmented 16-byte TCP frames across an 8-worker TSan pool.',
    metrics: [
      { key: 'Stress Verified', val: '50k pkts · TSan clean', tone: 'emerald' },
      { key: 'Wire Format', val: '16B + XOR checksum', tone: 'blue' },
    ],
    codeLine: 'read_exact(fd, buf, 16) -> verify_xor(&pkt)',
  },
];

const TONE_COLOR = {
  blue: 'var(--accent-blue)',
  emerald: 'var(--accent-emerald)',
  amber: 'var(--accent-amber)',
};

export default function Hero({ onCopyEmail, emailCopied, onOpenCaseStudy, onOpenPalette }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SPECIMENS[activeIdx];
  const project = PROJECTS.find((p) => p.id === current.id);

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="availability-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>Available for Freelance &amp; Internship · Kochi</span>
            </div>

            <h1 className="hero-title">
              Full-stack product engineer building{' '}
              <span className="font-serif-italic">resilient software.</span>
            </h1>

            <p className="hero-lead">
              I build typed web apps, offline-capable AI tools, and fault-tolerant systems—pairing
              backend correctness with fast, deliberate interfaces.
            </p>

            <div className="hero-cta-row">
              <a href="#work" className="btn-primary pressable">
                <span>Explore Selected Work</span>
                <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="btn-secondary pressable"
              >
                {emailCopied ? (
                  <>
                    <Check size={15} style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} style={{ color: 'var(--ink-secondary)' }} aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="hero-meta-links">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link pressable"
              >
                <GitHubIcon size={14} />
                <span>GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link pressable"
              >
                <LinkedInIcon size={14} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenPalette}
                className="text-link desktop-only-cmd pressable"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}
              >
                <Command size={12} aria-hidden="true" />
                <span>K to search</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Architecture Specimen Switcher */}
          <div className="specimen-frame" aria-label="System highlights preview">
            <div className="specimen-top-bar">
              <div className="specimen-tabs" role="tablist" aria-label="Featured systems">
                {SPECIMENS.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIdx(idx)}
                      className={`specimen-tab pressable ${isActive ? 'active' : ''}`}
                    >
                      {isActive && (
                        <Motion.span
                          layoutId="hero-specimen-tab"
                          className="specimen-tab-bg"
                          transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        />
                      )}
                      {item.short}
                    </button>
                  );
                })}
              </div>
              <span
                className="font-mono"
                style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', flexShrink: 0 }}
              >
                0{activeIdx + 1}/05
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <Motion.div
                key={current.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="specimen-stage"
              >
                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--ink-muted)',
                      marginBottom: '8px',
                    }}
                  >
                    {current.label}
                  </div>
                  <div
                    style={{
                      fontSize: '1.0625rem',
                      fontWeight: 500,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.4,
                      color: 'var(--ink)',
                      marginBottom: '16px',
                    }}
                  >
                    {current.headline}
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '10px',
                    }}
                  >
                    {current.metrics.map((m) => (
                      <div
                        key={m.key}
                        style={{
                          padding: '11px 13px',
                          borderRadius: '10px',
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <div
                          style={{
                            fontSize: '0.72rem',
                            color: 'var(--ink-muted)',
                            marginBottom: '4px',
                          }}
                        >
                          {m.key}
                        </div>
                        <div
                          className="font-mono"
                          style={{
                            fontSize: '0.8125rem',
                            fontWeight: 500,
                            color: TONE_COLOR[m.tone] || 'var(--ink)',
                          }}
                        >
                          {m.val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <code
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--ink-secondary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      maxWidth: '100%',
                    }}
                  >
                    {current.codeLine}
                  </code>

                  {project && (
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      className="link-action pressable"
                      style={{ color: 'var(--ink)', fontSize: '0.8rem' }}
                    >
                      <span>Case Study</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
