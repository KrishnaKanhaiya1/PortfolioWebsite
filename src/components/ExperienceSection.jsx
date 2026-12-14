import { PROFILE } from '../data/portfolio';
import { CORE_STACK_ROWS, VERIFIED_HONORS } from '../data/editorial';

const INTERNSHIPS = [
  {
    org: 'Edu-Learning Spaze',
    role: 'Software Engineering Intern',
    period: 'May 2026 – Present',
    points: [
      {
        lead: 'Study Plan Engine:',
        text: 'Owned the SQL CRUD APIs and interactive frontend scheduling UI end-to-end.',
      },
      {
        lead: 'Onboarding & Velocity:',
        text: 'Built an animated onboarding walkthrough and API mocking layer so frontend and backend shipped in parallel.',
      },
      {
        lead: 'SSR Stability:',
        text: 'Eliminated hydration and runtime crashes by isolating browser-only APIs from server renders.',
      },
    ],
  },
  {
    org: 'Infosys',
    role: 'Backend Developer Intern',
    period: 'Sep 2025 – Nov 2025',
    points: [
      {
        lead: 'Routing & Mapping:',
        text: 'Engineered deterministic payload routing that mapped raw system categories into structured API responses.',
      },
      {
        lead: 'Data Pipelines:',
        text: 'Automated large dataset cleaning and directory partitioning with Python file I/O scripts.',
      },
    ],
  },
  {
    org: 'VaultofCodes',
    role: 'Web Development Intern',
    period: 'Jun 2025 – Jul 2025',
    points: [
      {
        lead: 'Backend APIs:',
        text: 'Engineered schema-validated REST CRUD APIs, modular routing middleware, and centralized error handling with Node.js, Express.js, and MongoDB.',
      },
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="swiss-rail" aria-label="Experience and Recognition">
      <div className="section-bar">
        <div>
          <div className="section-eyebrow">03 / BACKGROUND</div>
          <h2 className="section-heading">Experience, education &amp; honors.</h2>
        </div>
      </div>

      <div className="background-ledger">
        <div className="ledger-col-left">
          <div className="section-eyebrow" style={{ marginBottom: 18 }}>INTERNSHIPS</div>

          <div>
            {INTERNSHIPS.map((exp) => (
              <article key={exp.org} className="exp-entry">
                <div className="exp-header">
                  <div>
                    <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--ink-1)' }}>
                      {exp.org}
                    </span>
                    <span style={{ marginLeft: 8, fontSize: 13.5, color: 'var(--ink-2)' }}>
                      · {exp.role}
                    </span>
                  </div>
                  <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>
                    {exp.period}
                  </span>
                </div>

                <ul className="exp-bullets">
                  {exp.points.map((pt) => (
                    <li key={pt.lead}>
                      <em style={{ fontStyle: 'normal', fontWeight: 500, color: 'var(--ink-1)' }}>
                        {pt.lead}
                      </em>{' '}
                      {pt.text}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="ledger-col-right">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 12 }}>EDUCATION</div>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--ink-1)' }}>
              CUSAT, Kochi
            </div>
            <div className="mono" style={{ marginTop: 4, fontSize: 12.5, color: 'var(--ink-2)' }}>
              {PROFILE.education}
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <div className="section-eyebrow" style={{ marginBottom: 8 }}>VERIFIED HONORS</div>
            <ul style={{ borderTop: '1px solid var(--hairline)' }}>
              {VERIFIED_HONORS.map((honor) => (
                <li
                  key={honor}
                  style={{
                    padding: '10px 0',
                    borderBottom: '1px solid var(--hairline)',
                    fontSize: 13.5,
                    lineHeight: 1.45,
                    color: 'var(--ink-1)',
                  }}
                >
                  {honor}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: 28 }}>
            <div className="section-eyebrow" style={{ marginBottom: 8 }}>CORE STACK</div>
            <dl style={{ borderTop: '1px solid var(--hairline)' }}>
              {CORE_STACK_ROWS.map((row) => (
                <div
                  key={row.label}
                  style={{
                    padding: '10px 0',
                    borderBottom: '1px solid var(--hairline)',
                    fontSize: 13,
                    lineHeight: 1.5,
                  }}
                >
                  <dt className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase' }}>
                    {row.label}
                  </dt>
                  <dd style={{ margin: '3px 0 0', color: 'var(--ink-1)', fontWeight: 500 }}>
                    {row.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
