import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { EcuOscilloscope, ShaderBackdrop } from './ShaderCanvas';
import {
  ArvoStageArtifact,
  CoastGuardStageArtifact,
  EcuStageArtifact,
  IncentiveStageArtifact,
  SmartTourStageArtifact,
} from './StageArtifacts';

function StageCaption({ project, onOpenCaseStudy }) {
  return (
    <div className="stage-caption-row">
      <div className="stage-caption-left">
        <span className="stage-index">
          {project.index} · {project.category}
        </span>
        <h3 className="stage-title">{project.name}</h3>
        <p className="stage-outcome">{project.tagline}</p>
      </div>

      <div className="stage-caption-actions">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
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
          onClick={() => onOpenCaseStudy(project)}
          className="caption-case-pill pressable"
        >
          <span>Case Study</span>
          <ArrowRight size={13.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function WorkShowcase({ onOpenCaseStudy }) {
  const [cursor, setCursor] = useState({ visible: false, x: 0, y: 0 });
  const [arvo, smarttour, incentive, coastguard, ecu] = PROJECTS;

  const handleStageMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const isInteractive = e.target.closest('button, a, input, [role="group"], .floating-glass-artifact');
    setCursor({
      visible: !isInteractive,
      x: e.clientX,
      y: e.clientY,
    });
  };

  const hideCursor = () => setCursor((prev) => (prev.visible ? { ...prev, visible: false } : prev));

  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-h2">Selected Work</h2>
          <p className="section-subtitle">
            Interactive engineering stages built around real source-code logic. Open any case study
            to inspect architectural trade-offs.
          </p>
        </div>

        <div className="stages-stack">
          {/* 01. Arvo Frontdesk — Full-Width 12-Col Cinema Stage */}
          <article id={arvo.id}>
            <div
              className="project-stage-box"
              onMouseMove={handleStageMove}
              onMouseLeave={hideCursor}
            >
              <ShaderBackdrop variant="arvo-silk" />
              <div className="stage-scrim" aria-hidden="true" />
              <ArvoStageArtifact />
            </div>
            <StageCaption project={arvo} onOpenCaseStudy={onOpenCaseStudy} />
          </article>

          {/* 02. SmartTour — Full-Width 12-Col Cinema Stage */}
          <article id={smarttour.id}>
            <div
              className="project-stage-box"
              onMouseMove={handleStageMove}
              onMouseLeave={hideCursor}
            >
              <ShaderBackdrop variant="munnar-mist" />
              <div className="stage-scrim" aria-hidden="true" />
              <SmartTourStageArtifact />
            </div>
            <StageCaption project={smarttour} onOpenCaseStudy={onOpenCaseStudy} />
          </article>

          {/* 03 & 04. Editorial 2-Column Pair */}
          <div className="stages-pair">
            <article id={incentive.id}>
              <div
                className="project-stage-box"
                onMouseMove={handleStageMove}
                onMouseLeave={hideCursor}
              >
                <div className="incentive-mesh-backdrop" aria-hidden="true" />
                <div className="stage-scrim" aria-hidden="true" />
                <IncentiveStageArtifact />
              </div>
              <StageCaption project={incentive} onOpenCaseStudy={onOpenCaseStudy} />
            </article>

            <article id={coastguard.id}>
              <div
                className="project-stage-box"
                onMouseMove={handleStageMove}
                onMouseLeave={hideCursor}
              >
                <ShaderBackdrop variant="ocean-swell" />
                <div className="stage-scrim" aria-hidden="true" />
                <CoastGuardStageArtifact />
              </div>
              <StageCaption project={coastguard} onOpenCaseStudy={onOpenCaseStudy} />
            </article>
          </div>

          {/* 05. ECU Telemetry TCP Server — Full-Width Live Canvas Oscilloscope */}
          <article id={ecu.id}>
            <div
              className="project-stage-box project-stage-ecu"
              onMouseMove={handleStageMove}
              onMouseLeave={hideCursor}
            >
              <EcuOscilloscope />
              <EcuStageArtifact />
            </div>
            <StageCaption project={ecu} onOpenCaseStudy={onOpenCaseStudy} />
          </article>
        </div>
      </div>

      {cursor.visible && (
        <div
          className="explore-cursor-pill"
          style={{ transform: `translate3d(${cursor.x + 14}px, ${cursor.y + 14}px, 0)` }}
          aria-hidden="true"
        >
          Explore
        </div>
      )}
    </section>
  );
}
