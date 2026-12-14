import { useState, lazy, Suspense } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Monitor } from 'lucide-react';
import { GitHubIcon } from './Icons';

const ArvoWorkbench = lazy(() => import('./simulations/ArvoWorkbench'));
const SmartTourWidget = lazy(() => import('./simulations/SmartTourWidget'));
const SlabPayoutSim = lazy(() => import('./simulations/SlabPayoutSim'));
const CoastGuardConsole = lazy(() => import('./simulations/CoastGuardConsole'));

function SimFallback({ height = 280 }) {
  return (
    <div
      className="workbench-shell"
      style={{ minHeight: height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Loading interactive artifact…
      </span>
    </div>
  );
}

function renderArtifact(id) {
  if (id === 'arvo-frontdesk') return <ArvoWorkbench />;
  if (id === 'smarttour') return <SmartTourWidget />;
  if (id === 'smart-incentive-calculator') return <SlabPayoutSim />;
  if (id === 'coastguard-ai') return <CoastGuardConsole />;
  return null;
}

export default function ProjectChapter({ chapter, index }) {
  const [archOpen, setArchOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const baseUrl = import.meta.env.BASE_URL;
  const isTinted = index % 2 === 1;
  const isFullWorkbench = chapter.id === 'arvo-frontdesk';
  const widgetFirst = chapter.id === 'smarttour' || chapter.id === 'coastguard-ai';

  const designThinkingStrip = (
    <div className="thinking-grid">
      <div className="thinking-cell">
        <h3>User &amp; Constraint</h3>
        <p>{chapter.designThinking.userConstraint}</p>
      </div>
      <div className="thinking-cell">
        <h3>Rejected Option &amp; Trade-Off</h3>
        <p>{chapter.designThinking.rejectedTradeOff}</p>
      </div>
      <div className="thinking-cell">
        <h3>What I&apos;d Change Next</h3>
        <p>{chapter.designThinking.changeNext}</p>
      </div>
    </div>
  );

  const detailsBlock = (
    <div className="chapter-narrative">
      <p className="chapter-oneliner">{chapter.oneLiner}</p>

      {!isFullWorkbench && (
        <div className="thinking-stack">
          <div className="story-block">
            <h3>User &amp; Constraint</h3>
            <p>{chapter.designThinking.userConstraint}</p>
          </div>
          <div className="story-block">
            <h3>Rejected Option &amp; Trade-Off</h3>
            <p>{chapter.designThinking.rejectedTradeOff}</p>
          </div>
          <div className="story-block">
            <h3>What I&apos;d Change Next</h3>
            <p>{chapter.designThinking.changeNext}</p>
          </div>
        </div>
      )}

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

      <div className="chapter-links">
        <a
          href={chapter.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm"
        >
          Live App
          <ArrowUpRight size={15} />
        </a>

        <a
          href={chapter.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-sm"
        >
          <GitHubIcon size={14} />
          Source Code
        </a>

        <button
          type="button"
          className="btn-inline"
          aria-expanded={archOpen}
          onClick={() => setArchOpen((v) => !v)}
        >
          <span>{archOpen ? 'Hide code note' : 'Read code note'}</span>
          {archOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>

        <button
          type="button"
          className="btn-inline"
          aria-expanded={previewOpen}
          onClick={() => setPreviewOpen((v) => !v)}
        >
          <Monitor size={14} aria-hidden="true" />
          <span>{previewOpen ? 'Hide live snapshot' : 'Snapshot'}</span>
        </button>
      </div>

      <div
        className={`case-expand-wrap ${archOpen ? 'open' : ''}`}
        aria-hidden={!archOpen}
        inert={!archOpen ? '' : undefined}
      >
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

      {previewOpen && (
        <div className="snapshot-drawer">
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
        </div>
      )}
    </div>
  );

  const artifactBlock = (
    <Suspense fallback={<SimFallback height={isFullWorkbench ? 340 : 320} />}>
      {renderArtifact(chapter.id)}
    </Suspense>
  );

  return (
    <section id={chapter.id} className={`chapter-section ${isTinted ? 'band-tinted' : ''}`}>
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

          <div className="chapter-quick-links">
            <a
              href={chapter.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-inline"
            >
              <span>{chapter.domain}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {isFullWorkbench ? (
          <div className="chapter-full-workbench">
            {artifactBlock}
            {designThinkingStrip}
            {detailsBlock}
          </div>
        ) : (
          <div className={`chapter-grid-split ${widgetFirst ? 'reversed' : ''}`}>
            {widgetFirst ? (
              <>
                {artifactBlock}
                {detailsBlock}
              </>
            ) : (
              <>
                {detailsBlock}
                {artifactBlock}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
