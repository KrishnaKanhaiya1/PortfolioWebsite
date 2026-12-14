import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const MARQUEE_CREDENTIALS =
  "CUSAT B.TECH CSE 8.94 CGPA · 1ST PLACE ZYFER & HACKATHENA · GOOGLE THE BIG CODE SEMI-FINALIST · CODEFORCES SPECIALIST 1422 · NTSE & INSPIRE SCHOLAR · IET SCHOLARSHIP RUNNER-UP · ";

const LEDGER = [
  {
    org: 'Edu-Learning Spaze',
    role: 'Software Engineering Intern',
    period: 'May 2026 – Present',
    points: [
      'Owned the Study Plan SQL CRUD APIs and interactive scheduling UI end-to-end.',
      'Built an animated onboarding flow, API mocking layer, and eliminated SSR hydration crashes.',
    ],
  },
  {
    org: 'Infosys',
    role: 'Backend Developer Intern',
    period: 'Sep – Nov 2025',
    points: [
      'Engineered deterministic payload routing translating system categories into structured API responses.',
      'Automated large dataset cleaning and directory partitioning with Python file I/O pipelines.',
    ],
  },
  {
    org: 'VaultofCodes',
    role: 'Web Development Intern',
    period: 'Jun – Jul 2025',
    points: [
      'Built responsive frontend components and web interfaces during a 2-month internship.',
    ],
  },
];

const HONORS_AND_STACK = [
  '1st Place · Zyfer & HackAthena',
  "Google The Big Code '26 Semi-Finalist",
  'Codeforces Specialist (1422) · 500+ DSA',
  'IET India Scholarship Rank 2',
  'NTSE & INSPIRE Scholar · PRMO',
  'React 19 · Next.js · TypeScript · Node.js · PostgreSQL · Prisma · C++17 · POSIX · Python',
];

export default function ExperienceSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="background" className="exp-section" aria-label="Experience and Credentials">
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          <span className="marquee-item">{MARQUEE_CREDENTIALS}</span>
          <span className="marquee-item">{MARQUEE_CREDENTIALS}</span>
        </div>
      </div>

      <div className="exp-wrap">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 24 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', fontWeight: 600, letterSpacing: '-0.035em', color: '#FFFFFF' }}>
            Experience &amp; Background
          </h2>
          <span className="font-mono" style={{ fontSize: 12, color: 'var(--ink-2)' }}>
            CUSAT Kochi · B.Tech CSE &apos;27
          </span>
        </div>

        <div>
          {LEDGER.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.org} className="exp-row">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="exp-trigger"
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: '#FFFFFF' }}>
                      {item.org}
                    </span>
                    <span style={{ fontSize: 14.5, color: 'var(--ink-2)' }}>{item.role}</span>
                  </div>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                    <span className="font-mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{item.period}</span>
                    <ChevronDown
                      size={15}
                      color="var(--ink-2)"
                      aria-hidden="true"
                      style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 180ms var(--ease-out)' }}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <ul style={{ paddingBottom: 18, paddingLeft: 4, display: 'grid', gap: 6 }}>
                        {item.points.map((pt) => (
                          <li key={pt} style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--ink-2)' }}>
                            — {pt}
                          </li>
                        ))}
                      </ul>
                    </Motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="honors-pill-row">
          {HONORS_AND_STACK.map((chip) => (
            <span key={chip} className="honor-chip">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
