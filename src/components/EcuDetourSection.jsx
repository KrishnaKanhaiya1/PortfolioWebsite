import { lazy, Suspense } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ECU_SYSTEM } from '../data/portfolio';
import { GitHubIcon } from './Icons';

const EcuSimPacket = lazy(() => import('./simulations/EcuSimPacket'));

export default function EcuDetourSection() {
  return (
    <section id={ECU_SYSTEM.id} className="chapter-section">
      <div className="container">
        <div className="chapter-header-bar">
          <div>
            <div className="chapter-stop-tag">
              <span className="chapter-stop-dot" aria-hidden="true" />
              <span>{ECU_SYSTEM.stopNumber} · Systems &amp; Concurrency</span>
            </div>
            <h2 className="chapter-title">{ECU_SYSTEM.title}</h2>
            <p className="chapter-subtitle">{ECU_SYSTEM.subtitle}</p>
          </div>

          <a
            href={ECU_SYSTEM.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <GitHubIcon size={14} />
            Source Code
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="chapter-grid-split">
          <div className="chapter-narrative">
            <p className="chapter-oneliner">{ECU_SYSTEM.oneLiner}</p>

            <div className="thinking-stack">
              <div className="story-block">
                <h3>User &amp; Constraint</h3>
                <p>{ECU_SYSTEM.designThinking.userConstraint}</p>
              </div>
              <div className="story-block">
                <h3>Rejected Option &amp; Trade-Off</h3>
                <p>{ECU_SYSTEM.designThinking.rejectedTradeOff}</p>
              </div>
              <div className="story-block">
                <h3>What I&apos;d Change Next</h3>
                <p>{ECU_SYSTEM.designThinking.changeNext}</p>
              </div>
            </div>

            <ul className="chapter-points">
              {ECU_SYSTEM.metrics.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>

            <div className="stack-row">
              {ECU_SYSTEM.stack.map((tech) => (
                <span key={tech} className="stack-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <Suspense
            fallback={
              <div
                className="sim-shell"
                style={{ minHeight: 280, justifyContent: 'center', alignItems: 'center' }}
              >
                <span style={{ color: 'var(--text-muted)' }}>Loading packet simulation…</span>
              </div>
            }
          >
            <EcuSimPacket />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
