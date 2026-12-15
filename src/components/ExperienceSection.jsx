import { useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ChevronDown, Code2, Compass } from 'lucide-react';
import { playTick } from '../utils/sfx';

gsap.registerPlugin(ScrollTrigger);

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
      'Built responsive frontend components and web interfaces during a 2-month web development internship.',
    ],
  },
];

const SIGNALS = [
  { label: 'Education', value: "CUSAT B.Tech CSE '27 · 8.938 CGPA" },
  { label: 'Competitive Programming', value: 'Codeforces Specialist (Max 1422) · 500+ DSA' },
  { label: 'Scholastic', value: 'NTSE & DST INSPIRE Scholar · PRMO Top 1%' },
];

const HONORS = [
  '1st Place — Zyfer National Hackathon & HackAthena',
  'Semi-Finalist — Google The Big Code 2026',
  'Runner-Up (Rank 2) — IET India Scholarship Semi-Final',
];

const STACK_GROUPS = [
  {
    title: 'Product, UI & Motion',
    items: ['React 19', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Motion', 'GSAP'],
  },
  {
    title: 'Backend, Data & Systems',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'C++17', 'POSIX Sockets', 'Python', 'Docker'],
  },
];

export default function ExperienceSection({ onWorldActive }) {
  const [openIdx, setOpenIdx] = useState(0);
  const sectionRef = useRef(null);
  const tileRefs = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter: () => onWorldActive?.('experience', '#94A3B8'),
      onEnterBack: () => onWorldActive?.('experience', '#94A3B8'),
    });
    return () => st.kill();
  }, [onWorldActive]);

  const handleGridPointerMove = (e) => {
    tileRefs.current.forEach((el) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  };

  const handleGridPointerLeave = () => {
    tileRefs.current.forEach((el) => {
      if (!el) return;
      el.style.setProperty('--mx', '-999px');
      el.style.setProperty('--my', '-999px');
    });
  };

  return (
    <section id="background" ref={sectionRef} className="exp-section" aria-label="Experience and Credentials">
      <div className="horizon-glow-divider" aria-hidden="true" />
      <div className="exp-wrap">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)', fontWeight: 600, letterSpacing: '-0.035em', color: '#FFFFFF' }}>
            Experience &amp; Credentials
          </h2>
          <span className="font-mono" style={{ fontSize: 12, color: 'var(--ink-2)' }}>
            CUSAT Kochi · B.Tech CSE &apos;27
          </span>
        </div>

        <div
          className="bento-grid"
          data-testid="experience-bento-grid"
          onPointerMove={handleGridPointerMove}
          onPointerLeave={handleGridPointerLeave}
        >
          {/* Tile 1: Interactive Experience Ledger */}
          <Motion.div
            ref={(el) => { tileRefs.current[0] = el; }}
            className="bento-tile bento-span-7 specular-card"
            initial={{ opacity: 0, y: 32, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <div className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#818CF8', marginBottom: 14 }}>
                01 · ENGINEERING INTERNSHIPS
              </div>

              <div>
                {LEDGER.map((item, idx) => {
                  const isOpen = openIdx === idx;
                  return (
                    <div key={item.org} className="exp-row">
                      <button
                        type="button"
                        onClick={() => { playTick(); setOpenIdx(isOpen ? -1 : idx); }}
                        aria-expanded={isOpen}
                        className="exp-trigger"
                      >
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 12px' }}>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: 17.5, fontWeight: 600, color: '#FFFFFF' }}>
                            {item.org}
                          </span>
                          <span style={{ fontSize: 14, color: 'var(--ink-2)' }}>{item.role}</span>
                        </div>

                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <span className="font-mono" style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{item.period}</span>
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
                            <ul style={{ paddingBottom: 14, paddingLeft: 4, display: 'grid', gap: 6 }}>
                              {item.points.map((pt) => (
                                <li key={pt} style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)' }}>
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
            </div>
          </Motion.div>

          {/* Tile 2: Academic & Algorithmic Signals */}
          <Motion.div
            ref={(el) => { tileRefs.current[1] = el; }}
            className="bento-tile bento-span-5 specular-card"
            initial={{ opacity: 0, y: 32, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#38BDF8' }}>
                  02 · ACADEMIC &amp; ALGORITHMIC
                </span>
                <Compass size={14} color="#38BDF8" aria-hidden="true" />
              </div>

              <div style={{ display: 'grid', gap: 14 }}>
                {SIGNALS.map((sig) => (
                  <div
                    key={sig.label}
                    style={{
                      paddingTop: 12,
                      borderTop: '1px solid var(--hairline)',
                    }}
                  >
                    <div className="font-mono" style={{ fontSize: 11, color: 'var(--ink-3)', marginBottom: 3 }}>
                      {sig.label}
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 500, color: '#F6F7FA', lineHeight: 1.4 }}>
                      {sig.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Motion.div>

          {/* Tile 3: National Honors */}
          <Motion.div
            ref={(el) => { tileRefs.current[2] = el; }}
            className="bento-tile bento-span-5 specular-card"
            initial={{ opacity: 0, y: 32, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#10B981' }}>
                  03 · NATIONAL HONORS
                </span>
                <Award size={14} color="#10B981" aria-hidden="true" />
              </div>

              <ul style={{ display: 'grid', gap: 12 }}>
                {HONORS.map((honor) => (
                  <li
                    key={honor}
                    style={{
                      paddingTop: 12,
                      borderTop: '1px solid var(--hairline)',
                      fontSize: 14,
                      lineHeight: 1.45,
                      color: '#E8ECF6',
                      fontWeight: 500,
                    }}
                  >
                    {honor}
                  </li>
                ))}
              </ul>
            </div>
          </Motion.div>

          {/* Tile 4: Core Engineering Stack */}
          <Motion.div
            ref={(el) => { tileRefs.current[3] = el; }}
            className="bento-tile bento-span-7 specular-card"
            initial={{ opacity: 0, y: 32, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#F59E0B' }}>
                  04 · CORE ENGINEERING STACK
                </span>
                <Code2 size={14} color="#F59E0B" aria-hidden="true" />
              </div>

              <div style={{ display: 'grid', gap: 18 }}>
                {STACK_GROUPS.map((grp) => (
                  <div key={grp.title}>
                    <div className="font-mono" style={{ fontSize: 11, color: 'var(--ink-3)', marginBottom: 9 }}>
                      {grp.title}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {grp.items.map((item) => (
                        <span key={item} className="stack-keycap">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
