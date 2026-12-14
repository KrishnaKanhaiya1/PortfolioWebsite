import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES, DISTINCTIONS } from '../data/portfolio';

export default function ExperienceLedger() {
  return (
    <section id="experience" className="ledger-section band-tinted" style={{ background: 'var(--bg-band)' }}>
      <div className="container">
        <div className="section-intro">
          <div className="chapter-stop-tag" style={{ marginBottom: 10 }}>
            <span className="chapter-stop-dot" aria-hidden="true" />
            <span>Stop 05 · Experience</span>
          </div>
          <h2>Internships &amp; Execution Record</h2>
          <p>
            Production features shipped across Next.js frontends, RESTful backend APIs, relational
            databases, and automated Python workflows.
          </p>
        </div>

        <div className="ledger-rows">
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.company}-${exp.role}`} className="ledger-row">
              <div>
                <div className="ledger-org">{exp.company}</div>
                <div className="ledger-dates">{exp.duration}</div>
                <div className="ledger-scope">{exp.scope}</div>
              </div>

              <div>
                <h3 className="ledger-role">{exp.role}</h3>
                <ul className="chapter-points">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="distinctions-strip" aria-label="Education and distinctions">
          {DISTINCTIONS.map((item) => (
            <div key={item.label}>
              <div className="distinction-label">{item.label}</div>
              <div className="distinction-heading">{item.heading}</div>
              <div className="distinction-detail">{item.detail}</div>
              {item.links && (
                <div className="distinction-links">
                  {item.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-inline"
                      style={{ fontSize: '0.84rem' }}
                    >
                      {link.label}
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
