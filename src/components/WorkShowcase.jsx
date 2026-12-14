import { motion as Motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_EDITORIAL, SWISS_SPRING } from '../data/editorial';
import { prewarmUrl } from '../utils/prewarm';
import ArvoInstrument from './instruments/ArvoInstrument';
import SmartTourInstrument from './instruments/SmartTourInstrument';
import IncentiveInstrument from './instruments/IncentiveInstrument';
import CoastGuardInstrument from './instruments/CoastGuardInstrument';
import EcuInstrument from './instruments/EcuInstrument';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All (5)' },
  { id: 'product', label: 'Product & UI' },
  { id: 'systems', label: 'Systems & Backend' },
];

const INSTRUMENT_MAP = {
  'arvo-frontdesk': ArvoInstrument,
  smarttour: SmartTourInstrument,
  'smart-incentive-calculator': IncentiveInstrument,
  'coastguard-ai': CoastGuardInstrument,
  'ecu-server': EcuInstrument,
};

export default function WorkShowcase({ projects, roleFilter, onRoleFilterChange, onOpenCaseStudy }) {
  const visibleProjects =
    roleFilter === 'all'
      ? projects
      : projects.filter((p) => p.lenses.includes(roleFilter));

  return (
    <section id="work" className="swiss-rail" aria-label="Selected Work">
      <div className="section-bar">
        <div>
          <div className="section-eyebrow">01 / SELECTED WORK</div>
          <h2 className="section-heading">Five systems, playable in place.</h2>
        </div>

        <div className="filter-group" role="tablist" aria-label="Filter projects by discipline">
          {FILTER_OPTIONS.map((opt) => {
            const active = roleFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onRoleFilterChange(opt.id)}
                data-testid={`filter-${opt.id}`}
                className={`filter-tab ${active ? 'is-active' : ''}`}
              >
                {active && (
                  <Motion.span
                    layoutId="role-filter-pill"
                    transition={SWISS_SPRING}
                    className="filter-pill-bg"
                  />
                )}
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        {visibleProjects.map((project) => {
          const editorial = PROJECT_EDITORIAL[project.id];
          const Instrument = INSTRUMENT_MAP[project.id];

          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="project-spread"
              data-testid={`project-${project.id}`}
            >
              <div className="project-narrative">
                <div>
                  <div className="project-eyebrow">{editorial.eyebrow}</div>
                  <h3 className="project-title">{project.name}</h3>

                  <div className="project-prose">
                    {editorial.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <dl className="spec-ledger">
                    <div className="spec-row">
                      <dt className="spec-key">STACK</dt>
                      <dd className="spec-val">{project.stack.join(' · ')}</dd>
                    </div>
                    <div className="spec-row">
                      <dt className="spec-key">MECHANISM</dt>
                      <dd className="spec-val">{editorial.mechanism}</dd>
                    </div>
                    <div className="spec-row">
                      <dt className="spec-key">CONTEXT</dt>
                      <dd className="spec-val">{editorial.context}</dd>
                    </div>
                  </dl>

                  <div className="project-actions">
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      data-testid={`deep-dive-${project.id}`}
                      className="btn-tactile btn-surface"
                    >
                      <span>Technical Deep Dive</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerEnter={() => prewarmUrl(project.liveUrl)}
                        onFocus={() => prewarmUrl(project.liveUrl)}
                        className="btn-link-quiet"
                        data-testid={`live-link-${project.id}`}
                      >
                        <span>Live App</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-link-quiet"
                      data-testid={`source-link-${project.id}`}
                    >
                      <span>Source</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-well">
                {Instrument && <Instrument />}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
