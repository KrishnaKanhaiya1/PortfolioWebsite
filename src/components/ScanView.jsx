import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CHAPTERS, ECU_SYSTEM } from '../data/portfolio';
import { GitHubIcon } from './Icons';

export default function ScanView({ onInspectStop }) {
  const entries = [
    ...CHAPTERS.map((ch) => ({
      id: ch.id,
      stopLabel: `Stop ${ch.stopNumber}`,
      kind: ch.kind,
      title: ch.title,
      oneLiner: ch.oneLiner,
      proof: ch.verifiedProof,
      live: ch.links.live,
      github: ch.links.github,
    })),
    {
      id: ECU_SYSTEM.id,
      stopLabel: ECU_SYSTEM.stopNumber,
      kind: 'Systems & Concurrency',
      title: ECU_SYSTEM.title,
      oneLiner: ECU_SYSTEM.oneLiner,
      proof: ECU_SYSTEM.verifiedProof,
      live: null,
      github: ECU_SYSTEM.github,
    },
  ];

  return (
    <section className="scan-section" aria-label="60-Second Project Scan">
      <div className="container">
        <div className="scan-intro">
          <h2>60-Second Ship Index</h2>
          <p>
            Every shipped app summarized in one sentence and one verified engineering proof point.
          </p>
        </div>

        <div className="scan-list">
          {entries.map((item) => (
            <article key={item.id} className="scan-row">
              <div className="scan-meta-col">
                <span className="chapter-stop-tag">
                  <span className="chapter-stop-dot" aria-hidden="true" />
                  {item.stopLabel} · {item.kind}
                </span>
                <h3 className="scan-title">{item.title}</h3>
              </div>

              <div className="scan-body-col">
                <p className="scan-oneliner">{item.oneLiner}</p>
                <p className="scan-proof">{item.proof}</p>
              </div>

              <div className="scan-actions-col">
                {item.live && (
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Live App
                    <ArrowUpRight size={14} />
                  </a>
                )}
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <GitHubIcon size={14} />
                  Code
                </a>
                <button
                  type="button"
                  className="btn-inline"
                  onClick={() => onInspectStop(item.id)}
                >
                  <span>Inspect Thinking</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
