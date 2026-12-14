import { CAPABILITIES, EXPERIENCE, PROFILE } from '../data/portfolio';

const HONORS_LIST = [
  { label: 'Hackathons', text: 'HackAthena & Zyfer National Hackathon — 1st Place' },
  { label: 'Google', text: "Google The Big Code '26 — Semi-Finalist" },
  { label: 'IET Award', text: 'IET India Scholarship Award 2026 — Rank 2 (Semi-Final)' },
  { label: 'Algorithms', text: 'Codeforces Specialist (Max 1422) · 500+ DSA solved' },
  { label: 'National Scholars', text: 'NTSE & INSPIRE Scholar (Govt. of India) · PRMO Qualifier' },
];

const OUTCOME_LEAD = {
  'Edu-Learning Spaze': [
    'End-to-end Study Plan SQL & UI:',
    'Animated onboarding & SSR safety:',
    'Hydration resilience:',
  ],
  Infosys: ['Rule-based payload routing:', 'Automated Python data pipelines:'],
  VaultofCodes: ['Schema-validated REST CRUD APIs:'],
};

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
              {EXPERIENCE.map((item) => {
                const leads = OUTCOME_LEAD[item.org] || [];
                return (
                  <article key={`${item.org}-${item.period}`} className="exp-entry">
                    <div className="exp-entry-head">
                      <div>
                        <span
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '18px',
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
                        margin: '0 0 10px',
                        fontSize: '13.5px',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {item.context}
                    </p>

                    <div style={{ display: 'grid', gap: '6px' }}>
                      {item.bullets.slice(0, 2).map((line, i) => (
                        <p
                          key={line}
                          style={{
                            margin: 0,
                            fontSize: '15px',
                            lineHeight: 1.56,
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {leads[i] && (
                            <strong style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>
                              {leads[i]}{' '}
                            </strong>
                          )}
                          {line}
                        </p>
                      ))}
                    </div>
                  </article>
                );
              })}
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
                CAPABILITIES
              </div>

              <div style={{ display: 'grid', gap: '12px' }}>
                <div style={{ borderTop: '1px solid var(--rule-light)', paddingTop: '12px' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ink-primary)' }}>
                    {CAPABILITIES[0].group} &amp; {CAPABILITIES[2].group}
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
                    {CAPABILITIES[1].group} &amp; {CAPABILITIES[3].group}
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
