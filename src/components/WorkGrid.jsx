import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from './Icons';
import { PROJECTS } from '../data/portfolio';
import {
  ArvoArtifact,
  CoastGuardArtifact,
  EcuArtifact,
  IncentiveArtifact,
  SmartTourArtifact,
} from './artifacts/ProjectArtifacts';

const ARTIFACT_MAP = {
  'arvo-frontdesk': ArvoArtifact,
  smarttour: SmartTourArtifact,
  'smart-incentive-calculator': IncentiveArtifact,
  'coastguard-ai': CoastGuardArtifact,
  'ecu-server': EcuArtifact,
};

export default function WorkGrid({ onOpenCaseStudy }) {
  const [flagship, ...restProjects] = PROJECTS;
  const FlagshipArtifact = ARTIFACT_MAP[flagship.id];

  return (
    <section id="work" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Selected Work</h2>
          </div>
          <p className="section-sub">
            Live interactive specimens backed by real repo logic. Open any case study for trade-offs.
          </p>
        </div>

        <div className="bento-grid">
          {/* 01. Flagship Wide Split Tile */}
          <article id={flagship.id} className="bento-tile bento-span-12">
            <div className="bento-split">
              <div className="bento-info">
                <div>
                  <div className="tile-meta">
                    <span className="tile-index">{flagship.index}</span>
                    <span className="tile-category">{flagship.category}</span>
                  </div>
                  <h3 className="tile-title" style={{ fontSize: '1.45rem' }}>
                    {flagship.name}
                  </h3>
                  <p className="tile-pitch" style={{ maxWidth: '42ch' }}>
                    {flagship.summary}
                  </p>
                  <div className="tile-stack-line">
                    {flagship.stack.slice(0, 5).map((item, idx, arr) => (
                      <span key={item}>
                        {item}
                        {idx < arr.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bento-artifact-area">
                {FlagshipArtifact && <FlagshipArtifact />}
              </div>
            </div>

            <div className="tile-footer">
              <div className="tile-links">
                {flagship.liveUrl && (
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-action pressable"
                    style={{ color: 'var(--ink)' }}
                  >
                    <span>Live App</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={flagship.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-action pressable"
                >
                  <GitHubIcon size={14} />
                  <span>Source</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => onOpenCaseStudy(flagship)}
                className="case-btn pressable"
              >
                <span>Case Study</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 02-05. 2-Column Asymmetric Living Artifacts */}
          {restProjects.map((project) => {
            const Artifact = ARTIFACT_MAP[project.id];
            return (
              <article key={project.id} id={project.id} className="bento-tile bento-span-6">
                <div className="bento-info" style={{ paddingBottom: '18px' }}>
                  <div>
                    <div className="tile-meta">
                      <span className="tile-index">{project.index}</span>
                      <span className="tile-category">{project.category}</span>
                    </div>
                    <h3 className="tile-title">{project.name}</h3>
                    <p className="tile-pitch">{project.tagline}</p>
                    <div className="tile-stack-line">
                      {project.stack.slice(0, 4).map((item, idx, arr) => (
                        <span key={item}>
                          {item}
                          {idx < arr.length - 1 ? ' ·' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bento-artifact-area">{Artifact && <Artifact />}</div>

                <div className="tile-footer">
                  <div className="tile-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-action pressable"
                        style={{ color: 'var(--ink)' }}
                      >
                        <span>Live App</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-action pressable"
                    >
                      <GitHubIcon size={14} />
                      <span>Source</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="case-btn pressable"
                  >
                    <span>Case Study</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
