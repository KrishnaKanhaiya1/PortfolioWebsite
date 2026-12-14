import { useState, lazy, Suspense } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { GitHubIcon } from './Icons';

const ArvoSimConflict = lazy(() => import('./simulations/ArvoSimConflict'));
const ArvoSimSla = lazy(() => import('./simulations/ArvoSimSla'));
const SmartTourSim = lazy(() => import('./simulations/SmartTourSim'));

function SimFallback() {
  return (
    <div className="sim-shell" style={{ minHeight: 220, justifyContent: 'center', alignItems: 'center' }}>
      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Loading interactive simulation...
      </span>
    </div>
  );
}

export default function ProjectChapter({ chapter, index }) {
  const [expanded, setExpanded] = useState(false);
  const baseUrl = import.meta.env.BASE_URL;
  const isTinted = index % 2 === 1;

  const architecturePanel = (
    <div className={`case-expand-wrap ${expanded ? 'open' : ''}`} aria-hidden={!expanded}>
      <div className="case-expand-inner">
        <div className="case-expand-panel">
          <div className="case-demo-tip">
            <strong>Demo access:</strong> {chapter.caseStudy.demoNote}
          </div>
          <pre className="code-block">
            <code>{chapter.caseStudy.architectureCode}</code>
          </pre>
          <ul className="chapter-points">
            {chapter.caseStudy.notes.map((n, idx) => (
              <li key={idx}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const actionRow = (
    <div className="chapter-links">
      <a
        href={chapter.links.live}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary btn-sm"
      >
        Live Demo
        <ArrowUpRight size={15} />
      </a>

      <a
        href={chapter.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-secondary btn-sm"
      >
        <GitHubIcon size={14} />
        Source
      </a>

      <button
        type="button"
        className="btn-inline"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
      >
        <span>{expanded ? 'Hide architecture note' : 'Read architecture note'}</span>
        {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>
    </div>
  );

  const narrativeBlock = (
    <div className="chapter-narrative">
      <div className="story-block">
        <h3>The problem</h3>
        <p>{chapter.problem}</p>
      </div>

      <div className="story-block">
        <h3>What I built</h3>
        <p>{chapter.built}</p>
      </div>

      <ul className="chapter-points">
        {chapter.highlights.map((pt, i) => (
          <li key={i}>{pt}</li>
        ))}
      </ul>

      <div className="stack-row" aria-label="Tech stack">
        {chapter.stack.map((tech) => (
          <span key={tech} className="stack-chip">
            {tech}
          </span>
        ))}
      </div>

      {actionRow}
      {architecturePanel}
    </div>
  );

  const frameBlock = (
    <div className="device-frame">
      <div className="device-topbar">
        <div className="device-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="device-url">{chapter.domain}</span>
        <span style={{ width: 28 }} aria-hidden="true" />
      </div>
      <div className="device-screen">
        <img
          src={`${baseUrl}${chapter.preview}`}
          alt={chapter.previewAlt}
          width="960"
          height="600"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );

  const isEditorialBand = chapter.layoutVariant === 'editorial-band';
  const frameFirst =
    chapter.layoutVariant === 'wide-left' || chapter.layoutVariant === 'split-left';

  return (
    <section
      id={chapter.id}
      className={`chapter-section ${isTinted ? 'band-tinted' : ''}`}
    >
      <div className="container">
        <div className="chapter-header-bar">
          <div>
            <div className="chapter-stop-tag">
              <span className="chapter-stop-dot" aria-hidden="true" />
              <span>
                Stop {chapter.stopNumber} · {chapter.kind}
              </span>
            </div>
            <h2 className="chapter-title">{chapter.title}</h2>
            <p className="chapter-subtitle">{chapter.subtitle}</p>
          </div>
        </div>

        {isEditorialBand ? (
          <div className="chapter-grid-editorial">
            {frameBlock}
            <div className="chapter-editorial-cols">
              <div className="chapter-narrative">
                <div className="story-block">
                  <h3>The problem</h3>
                  <p>{chapter.problem}</p>
                </div>
                <div className="story-block">
                  <h3>What I built</h3>
                  <p>{chapter.built}</p>
                </div>
              </div>
              <div className="chapter-narrative">
                <ul className="chapter-points">
                  {chapter.highlights.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
                <div className="stack-row" aria-label="Tech stack">
                  {chapter.stack.map((tech) => (
                    <span key={tech} className="stack-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                {actionRow}
                {architecturePanel}
              </div>
            </div>
          </div>
        ) : (
          <div className={`chapter-grid-split ${frameFirst ? 'reversed' : ''}`}>
            {frameFirst ? (
              <>
                {frameBlock}
                {narrativeBlock}
              </>
            ) : (
              <>
                {narrativeBlock}
                {frameBlock}
              </>
            )}
          </div>
        )}

        {chapter.id === 'arvo-frontdesk' && (
          <div id="arvo-proof" className="proof-band">
            <div className="proof-head">
              <h3 className="proof-title">Interactive Proof — Arvo Concurrency &amp; SLA Engine</h3>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Playable simulations reflecting real server logic
              </span>
            </div>
            <div className="proof-dual-grid">
              <Suspense fallback={<SimFallback />}>
                <ArvoSimConflict />
                <ArvoSimSla />
              </Suspense>
            </div>
          </div>
        )}

        {chapter.id === 'smarttour' && (
          <div className="proof-band">
            <div className="proof-head">
              <h3 className="proof-title">Interactive Proof — SmartTour Agent &amp; Schema Pipeline</h3>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Animates one live request through validation &amp; fallback
              </span>
            </div>
            <Suspense fallback={<SimFallback />}>
              <SmartTourSim />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  );
}
