import { CAPABILITIES, PROFILE } from '../data/portfolio';

const EXPERIENCE_ENTRIES = [
  {
    org: 'Edu-Learning Spaze',
    role: 'Software Engineering Intern',
    period: 'May 2026 – Present',
    context: 'Smart Textbook Web Platform · React, Next.js, REST APIs, SQL',
    points: [
      {
        lead: 'Study Plan Engine:',
        body: 'Owned the SQL CRUD APIs and interactive frontend scheduling UI end-to-end.',
      },
      {
        lead: 'Onboarding & Dev Velocity:',
        body: 'Built a step-by-step animated walkthrough and API mocking layer so frontend and backend shipped in parallel.',
      },
      {
        lead: 'SSR Stability:',
        body: 'Eliminated hydration and runtime crashes by isolating browser-only APIs from server renders.',
      },
    ],
  },
  {
    org: 'Infosys',
    role: 'Backend Developer Intern',
    period: 'Sep 2025 – Nov 2025',
    context: 'Backend Services & Python Data Pipelines',
    points: [
      {
        lead: 'Routing & Mapping Layer:',
        body: 'Engineered deterministic payload routing that translated raw system categories into structured API responses.',
      },
      {
        lead: 'Automated Data Pipelines:',
        body: 'Built Python file I/O scripts to clean large datasets and partition output directories reliably.',
      },
    ],
  },
  {
    org: 'VaultofCodes',
    role: 'Web Development Intern',
    period: 'Jun 2025 – Jul 2025',
    context: 'Frontend Components & Web Interfaces',
    points: [
      {
        lead: null,
        body: 'Built responsive frontend components and web interfaces during a 2-month web development internship.',
      },
    ],
  },
];

const HONORS_LIST = [
  { label: 'Hackathons', text: 'HackAthena & Zyfer 1st Place' },
  { label: 'Google', text: "Google The Big Code '26 Semi-Finalist" },
  { label: 'IET Award', text: 'IET India Scholarship Semi-Final Runner-Up' },
  { label: 'Algorithms', text: 'Codeforces Specialist · 500+ DSA solved' },
  { label: 'National Scholars', text: 'NTSE & DST INSPIRE Scholar · PRMO Qualifier' },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="exp-section">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-h2">Experience &amp; Recognition</h2>
          <p className="section-subtitle">{PROFILE.education}</p>
        </div>

        <div className="exp-split-grid">
          <div>
            <div
              className="font-mono"
              style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: '16px' }}
            >
              INTERNSHIPS
            </div>

            <div>
              {EXPERIENCE_ENTRIES.map((item) => (
                <article key={`${item.org}-${item.period}`} className="exp-entry">
                  <div className="exp-entry-head">
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '18.5px',
                          fontWeight: 600,
                          letterSpacing: '-0.02em',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {item.org}
                      </span>
                      <span
                        style={{
                          marginLeft: '10px',
                          fontSize: '15px',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {item.role}
                      </span>
                    </div>

                    <span
                      className="font-mono"
                      style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}
                    >
                      {item.period}
                    </span>
                  </div>

                  <p
                    style={{
                      margin: '0 0 12px',
                      fontSize: '13.5px',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {item.context}
                  </p>

                  <div style={{ display: 'grid', gap: '8px' }}>
                    {item.points.map((pt) => (
                      <p
                        key={pt.body}
                        style={{
                          margin: 0,
                          fontSize: '15px',
                          lineHeight: 1.56,
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {pt.lead && (
                          <strong style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>
                            {pt.lead}{' '}
                          </strong>
                        )}
                        {pt.body}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: '40px', alignContent: 'start' }}>
            <div>
              <div
                className="font-mono"
                style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: '16px' }}
              >
                HONORS &amp; CREDENTIALS
              </div>

              <div>
                {HONORS_LIST.map((honor) => (
                  <div key={honor.label} className="honor-row">
                    <span
                      className="font-mono"
                      style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}
                    >
                      {honor.label}
                    </span>
                    <span style={{ fontSize: '15px', color: 'var(--ink-primary)', fontWeight: 500 }}>
                      {honor.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div
                className="font-mono"
                style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: '12px' }}
              >
                CAPABILITY INDEX
              </div>

              <div style={{ display: 'grid', gap: '12px' }}>
                <div style={{ borderTop: '1px solid var(--rule-light)', paddingTop: '12px' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink-primary)' }}>
                    Product, UI &amp; AI
                  </div>
                  <div style={{ fontSize: '14.5px', color: 'var(--ink-secondary)' }}>
                    {CAPABILITIES[0].items} · {CAPABILITIES[2].items}
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--rule-light)',
                    borderBottom: '1px solid var(--rule-light)',
                    padding: '12px 0',
                  }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink-primary)' }}>
                    Backend, Data &amp; Systems
                  </div>
                  <div style={{ fontSize: '14.5px', color: 'var(--ink-secondary)' }}>
                    {CAPABILITIES[1].items} · {CAPABILITIES[3].items}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
