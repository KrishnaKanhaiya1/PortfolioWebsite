import { ACHIEVEMENTS, CAPABILITIES, EXPERIENCE, PROFILE } from '../data/portfolio';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience &amp; Engineering Depth</h2>
          <p className="section-sub">{PROFILE.education}</p>
        </div>

        <div className="ledger-grid">
          {/* Left Column: Experience Ledger */}
          <div>
            <h3
              style={{
                margin: '0 0 14px',
                fontSize: '0.8125rem',
                fontWeight: 500,
                color: 'var(--ink-muted)',
              }}
            >
              Internships
            </h3>

            <div>
              {EXPERIENCE.map((item) => (
                <article key={`${item.org}-${item.period}`} className="exp-row">
                  <div className="exp-top">
                    <div>
                      <span className="exp-org">{item.org}</span>
                      <span className="exp-role">{item.role}</span>
                    </div>
                    <span className="exp-period">{item.period}</span>
                  </div>

                  <p className="exp-context">{item.context}</p>

                  <ul className="exp-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Distinctions & Stack */}
          <div style={{ display: 'grid', gap: '36px', alignContent: 'start' }}>
            <div>
              <h3
                style={{
                  margin: '0 0 14px',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: 'var(--ink-muted)',
                }}
              >
                Verified Milestones
              </h3>

              <div>
                {ACHIEVEMENTS.map((stat) => (
                  <div
                    key={stat.label}
                    className="stat-row"
                    style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}
                  >
                    <span
                      className="font-mono"
                      style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}
                    >
                      {stat.label}
                    </span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--ink)', lineHeight: 1.5 }}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3
                style={{
                  margin: '0 0 14px',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: 'var(--ink-muted)',
                }}
              >
                Core Stack
              </h3>

              <div>
                {CAPABILITIES.map((cap) => (
                  <div key={cap.group} className="cap-group">
                    <div
                      style={{
                        fontSize: '0.8125rem',
                        fontWeight: 500,
                        color: 'var(--ink)',
                        marginBottom: '4px',
                      }}
                    >
                      {cap.group}
                    </div>
                    <div style={{ fontSize: '0.84375rem', color: 'var(--ink-secondary)' }}>
                      {cap.items}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
