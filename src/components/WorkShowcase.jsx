import { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { prewarmUrl } from '../utils/prewarm';
import { playDrawer, playTick } from '../utils/sound';
import EcuOscilloscope from './EcuOscilloscope';
import {
  ArvoStageArtifact,
  CoastGuardStageArtifact,
  EcuStageArtifact,
  IncentiveStageArtifact,
  SmartTourStageArtifact,
} from './StageArtifacts';

const ROLE_LENSES = [
  { id: 'all', label: 'All (5)' },
  { id: 'product', label: 'Product & UI' },
  { id: 'systems', label: 'Systems & Backend' },
];

function StageDesignMeta({ project, onOpenCaseStudy }) {
  return (
    <div className="stage-meta-block">
      <div className="stage-caption-row">
        <div style={{ minWidth: 0 }}>
          <span className="stage-index">
            {project.index} · {project.category}
          </span>
          <h3 className="stage-title">{project.name}</h3>
        </div>

        <div className="stage-caption-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => prewarmUrl(project.liveUrl)}
              onFocus={() => prewarmUrl(project.liveUrl)}
              className="caption-link pressable"
            >
              <span>Live App</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="caption-link pressable"
          >
            <span>Source</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            data-testid={`deep-dive-${project.id}`}
            onClick={() => {
              playDrawer();
              onOpenCaseStudy(project);
            }}
            className="caption-case-pill pressable"
          >
            <span>Deep Dive</span>
            <ArrowRight size={13.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scannable 3-Column Design Thinking Breakdown */}
      <div className="dt-columns">
        <div className="dt-col">
          <div className="dt-label">USER FRICTION</div>
          <p className="dt-text">{project.userFriction}</p>
        </div>
        <div className="dt-col">
          <div className="dt-label">DESIGN DECISION</div>
          <p className="dt-text">{project.designDecision}</p>
        </div>
        <div className="dt-col">
          <div className="dt-label">KEY TRADE-OFF</div>
          <p className="dt-text">{project.keyTradeOff}</p>
        </div>
      </div>
    </div>
  );
}

export default function WorkShowcase({ onOpenCaseStudy }) {
  const [lens, setLens] = useState('all');
  const [ecuSpot, setEcuSpot] = useState({ x: 50, y: 50, active: false });

  const isVisible = (proj) => lens === 'all' || proj.lenses.includes(lens);
  const [arvo, smarttour, incentive, coastguard, ecu] = PROJECTS;

  const pairVisibleCount = [incentive, coastguard].filter(isVisible).length;

  const handleEcuPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setEcuSpot({ x, y, active: true });
  };

  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 className="section-h2">Selected Work</h2>
            <p className="section-subtitle" style={{ marginTop: '10px' }}>
              Each stage lets you test real mechanics firsthand before reading the engineering notes.
            </p>
          </div>

          <div className="lens-filter-group" role="tablist" aria-label="Filter projects by role focus">
            {ROLE_LENSES.map((item) => {
              const active = lens === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playTick();
                    setLens(item.id);
                  }}
                  className={`lens-filter-btn pressable ${active ? 'active' : ''}`}
                >
                  {active && (
                    <Motion.span
                      layoutId="role-lens-pill"
                      className="lens-filter-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="stages-stack">
          {/* 01. Arvo Frontdesk — Deepened Architectural Well */}
          {isVisible(arvo) && (
            <article id={arvo.id}>
              <div className="project-stage-box stage-arvo-daylight">
                <ArvoStageArtifact />
              </div>
              <StageDesignMeta project={arvo} onOpenCaseStudy={onOpenCaseStudy} />
            </article>
          )}

          {/* 02. SmartTour — Sunlit Kerala Route Scrubber */}
          {isVisible(smarttour) && (
            <article id={smarttour.id}>
              <div className="project-stage-box stage-smarttour-daylight">
                <div className="smarttour-sunlight-wash" aria-hidden="true" />
                <SmartTourStageArtifact />
              </div>
              <StageDesignMeta project={smarttour} onOpenCaseStudy={onOpenCaseStudy} />
            </article>
          )}

          {/* 03 & 04. Equal-Height Stone-vs-Radar Pair */}
          {pairVisibleCount > 0 && (
            <div className={pairVisibleCount === 2 ? 'stages-pair' : 'stages-single-wrap'}>
              {isVisible(incentive) && (
                <article id={incentive.id}>
                  <div className="project-stage-box stage-incentive-daylight">
                    <IncentiveStageArtifact />
                  </div>
                  <StageDesignMeta project={incentive} onOpenCaseStudy={onOpenCaseStudy} />
                </article>
              )}

              {isVisible(coastguard) && (
                <article id={coastguard.id}>
                  <div className="project-stage-box stage-coastguard-radar">
                    <CoastGuardStageArtifact />
                  </div>
                  <StageDesignMeta project={coastguard} onOpenCaseStudy={onOpenCaseStudy} />
                </article>
              )}
            </div>
          )}

          {/* 05. ECU Telemetry TCP Server — Carbon Oscilloscope + Border Spotlight */}
          {isVisible(ecu) && (
            <article id={ecu.id}>
              <div
                className="project-stage-box project-stage-ecu"
                onPointerMove={handleEcuPointerMove}
                onPointerLeave={() => setEcuSpot((s) => ({ ...s, active: false }))}
              >
                <div
                  aria-hidden="true"
                  className="ecu-spotlight"
                  style={{
                    opacity: ecuSpot.active ? 1 : 0,
                    background: `radial-gradient(420px circle at ${ecuSpot.x}% ${ecuSpot.y}%, rgba(255, 255, 255, 0.12), transparent 65%)`,
                  }}
                />
                <EcuOscilloscope />
                <EcuStageArtifact />
              </div>
              <StageDesignMeta project={ecu} onOpenCaseStudy={onOpenCaseStudy} />
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
