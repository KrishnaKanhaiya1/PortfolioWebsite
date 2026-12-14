import { useState, useRef, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { META_CASE_STUDY } from '../data/portfolio';

const COMPARISONS = [
  {
    id: 'widgets',
    label: 'Raw Screenshots → Interactive Widgets',
    caption: 'Replaced glaring legacy screenshots with source-verified interactive risk & slab workbenches.',
    beforeLabel: 'Before · Raw Streamlit Dump',
    afterLabel: 'After · Coastal Risk Console',
    beforeImg: 'meta/before-raw-dump.webp',
    afterImg: 'meta/after-widgets.webp',
  },
  {
    id: 'hero',
    label: 'Template Hero → Product Route UI',
    caption: 'Upgraded from a generic card template into a navigable route with 60s scan, ⌘K, and sticky Resume.',
    beforeLabel: 'Before · Generic Template',
    afterLabel: 'After · Upgraded Product Route',
    beforeImg: 'meta/before-baseline-hero.webp',
    afterImg: 'meta/after-hero.webp',
  },
];

export default function MetaCaseStudy() {
  const [activeTab, setActiveTab] = useState(0);
  const [pos, setPos] = useState(52); // percentage reveal for Before on left
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef(null);
  const baseUrl = import.meta.env.BASE_URL;

  const active = COMPARISONS[activeTab];

  const updateFromClientX = useCallback((clientX) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.round(Math.max(4, Math.min(96, pct))));
  }, []);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleSliderKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPos((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPos((p) => Math.min(96, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPos(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPos(96);
    }
  };

  return (
    <section id={META_CASE_STUDY.id} className="chapter-section band-tinted">
      <div className="container">
        <div className="chapter-header-bar">
          <div>
            <div className="chapter-stop-tag">
              <span className="chapter-stop-dot" aria-hidden="true" />
              <span>Stop {META_CASE_STUDY.stopNumber} · Meta Case Study</span>
            </div>
            <h2 className="chapter-title">{META_CASE_STUDY.title}</h2>
            <p className="chapter-subtitle">{META_CASE_STUDY.subtitle}</p>
          </div>

          <div className="sim-controls-row" style={{ margin: 0 }} role="tablist" aria-label="Choose comparison pair">
            {COMPARISONS.map((comp, idx) => (
              <button
                key={comp.id}
                type="button"
                role="tab"
                aria-selected={activeTab === idx}
                className={`sim-seg-btn ${activeTab === idx ? 'active' : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                {comp.label}
              </button>
            ))}
          </div>
        </div>

        <p className="meta-lead">{META_CASE_STUDY.lead}</p>

        <div className="meta-compare-shell">
          <div className="meta-compare-topbar">
            <span>{active.caption}</span>
            <div className="meta-presets" aria-label="Quick split presets">
              <button type="button" className="sim-seg-btn" onClick={() => setPos(88)}>
                Show Before
              </button>
              <button type="button" className="sim-seg-btn" onClick={() => setPos(50)}>
                50 / 50
              </button>
              <button type="button" className="sim-seg-btn" onClick={() => setPos(12)}>
                Show After
              </button>
            </div>
          </div>

          <div
            ref={stageRef}
            className={`compare-stage ${isDragging ? 'dragging' : ''}`}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* Bottom layer: After */}
            <img
              src={`${baseUrl}${active.afterImg}`}
              alt={`${active.afterLabel} screenshot`}
              width="1200"
              height="750"
              loading="lazy"
              decoding="async"
              draggable={false}
              className="compare-img"
            />
            <span className="compare-badge after">{active.afterLabel}</span>

            {/* Top layer: Before clipped cleanly via GPU inset() */}
            <div
              className="compare-before-wrap"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src={`${baseUrl}${active.beforeImg}`}
                alt={`${active.beforeLabel} screenshot`}
                width="1200"
                height="750"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="compare-img"
              />
              <span className="compare-badge before">{active.beforeLabel}</span>
            </div>

            {/* Drag Handle */}
            <div
              className="compare-divider"
              style={{ left: `${pos}%` }}
              role="slider"
              tabIndex={0}
              aria-label="Drag left or right to compare Before and After screenshots"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(pos)}
              onPointerDown={handlePointerDown}
              onKeyDown={handleSliderKeyDown}
            >
              <span className="compare-line" aria-hidden="true" />
              <span className="compare-knob" aria-hidden="true">
                <MoveHorizontal size={16} />
              </span>
            </div>
          </div>
        </div>

        <div className="meta-notes-grid">
          {META_CASE_STUDY.improvements.map((row) => (
            <div key={row.area} className="meta-note-card">
              <h3>{row.area}</h3>
              <p className="meta-note-before">
                <strong>Before:</strong> {row.before}
              </p>
              <p className="meta-note-after">
                <strong>After:</strong> {row.after}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
