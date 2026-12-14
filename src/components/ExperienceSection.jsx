import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES, CREDENTIALS } from '../data/portfolio';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">Execution Track Record</p>
            <h2 className="section-heading">Experience &amp; Proof</h2>
            <p className="section-sub">
              Shipping production features across React/Next.js frontends, REST APIs, and
              automated backend pipelines.
            </p>
          </div>
        </div>

        <div className="experience-list">
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.company}-${exp.role}`} className="exp-card">
              <div className="exp-meta">
                <span className="exp-company">{exp.company}</span>
                <span className="exp-duration tabular-nums">{exp.duration}</span>
                <span className="exp-type">{exp.type}</span>
              </div>

              <div>
                <h3 className="exp-role">{exp.role}</h3>
                <ul className="exp-bullets">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="credibility-grid" aria-label="Academic and engineering distinctions">
          {CREDENTIALS.map((cred) => (
            <div key={cred.label} className="cred-card">
              <span className="cred-label">{cred.label}</span>
              <span className="cred-title">{cred.title}</span>
              <span className="cred-detail">{cred.detail}</span>
              {cred.links && (
                <div className="cred-links">
                  {cred.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <ArrowUpRight size={12} />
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
