import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { CHAPTERS } from '../data/portfolio';

const ROUTE_PATH = 'M 42 186 C 110 186, 118 76, 178 76 C 238 76, 232 168, 304 168 C 376 168, 368 62, 442 62';

const STOP_COORDS = [
  { x: 42, y: 186, labelX: 42, labelY: 214, anchor: 'start' },
  { x: 178, y: 76, labelX: 178, labelY: 50, anchor: 'middle' },
  { x: 304, y: 168, labelX: 304, labelY: 196, anchor: 'middle' },
  { x: 442, y: 62, labelX: 442, labelY: 36, anchor: 'end' },
];

export default function HeroRouteMap() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const pathRef = useRef(null);
  const markerRef = useRef(null);
  const pointsCacheRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || isPaused) return undefined;

    let rafId = 0;
    let start = null;
    const durationMs = 9500;

    // Pre-sample 120 points ONCE so rAF animates only GPU transform with zero reflow
    if (!pointsCacheRef.current && pathRef.current) {
      const el = pathRef.current;
      const total = el.getTotalLength();
      const samples = [];
      for (let i = 0; i <= 120; i++) {
        const pt = el.getPointAtLength((total * i) / 120);
        samples.push({ x: Number(pt.x.toFixed(1)), y: Number(pt.y.toFixed(1)) });
      }
      pointsCacheRef.current = samples;
    }

    const tick = (now) => {
      if (start === null) start = now;
      const t = ((now - start) % durationMs) / durationMs;
      const samples = pointsCacheRef.current;
      const markerEl = markerRef.current;
      if (samples && markerEl) {
        const idx = Math.min(samples.length - 1, Math.floor(t * (samples.length - 1)));
        const pt = samples[idx];
        markerEl.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  const activeChapter = CHAPTERS[activeIndex];
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div
      className="route-map-panel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="route-map-header">
        <span className="route-map-title">Product Route Map · 4 Shipped Stops</span>
        <span>Hover or focus a stop</span>
      </div>

      <svg
        className="route-svg"
        viewBox="0 0 484 232"
        role="group"
        aria-label="Interactive route map of four shipped products"
      >
        <g stroke="var(--border)" strokeOpacity="0.55" strokeWidth="1">
          <line x1="0" y1="62" x2="484" y2="62" strokeDasharray="3 5" />
          <line x1="0" y1="124" x2="484" y2="124" strokeDasharray="3 5" />
          <line x1="0" y1="186" x2="484" y2="186" strokeDasharray="3 5" />
        </g>

        <path
          d={ROUTE_PATH}
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <path
          ref={pathRef}
          d={ROUTE_PATH}
          fill="none"
          stroke="var(--route-blue)"
          strokeWidth="3"
          strokeLinecap="round"
          className="hero-route-draw"
        />

        <g
          ref={markerRef}
          style={{ transform: `translate(${STOP_COORDS[activeIndex].x}px, ${STOP_COORDS[activeIndex].y}px)`, willChange: 'transform' }}
          aria-hidden="true"
        >
          <circle r="11" fill="var(--signal-orange)" fillOpacity="0.24" />
          <circle r="5.5" fill="var(--signal-orange)" stroke="var(--bg-elevated)" strokeWidth="2" />
        </g>

        {CHAPTERS.map((chapter, idx) => {
          const coord = STOP_COORDS[idx];
          const isActive = idx === activeIndex;
          return (
            <g
              key={chapter.id}
              className="stop-hit"
              tabIndex={0}
              role="button"
              aria-label={`${chapter.stopNumber} ${chapter.shortTitle}: ${chapter.subtitle}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => {
                setIsPaused(true);
                setActiveIndex(idx);
              }}
              onBlur={() => setIsPaused(false)}
              onClick={() => {
                setActiveIndex(idx);
                document.getElementById(chapter.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(idx);
                  document.getElementById(chapter.id)?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <circle cx={coord.x} cy={coord.y} r="18" fill="transparent" />
              <circle
                cx={coord.x}
                cy={coord.y}
                r={isActive ? 8 : 6}
                fill={isActive ? 'var(--signal-orange)' : 'var(--bg-elevated)'}
                stroke={isActive ? 'var(--signal-orange)' : 'var(--route-blue)'}
                strokeWidth="3"
              />
              <text
                x={coord.labelX}
                y={coord.labelY}
                textAnchor={coord.anchor}
                className={`stop-label ${isActive ? 'active' : ''}`}
              >
                {chapter.stopNumber} {chapter.shortTitle}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="stop-preview-box" aria-live="polite">
        <div className="stop-preview-thumb">
          <img
            src={`${baseUrl}${activeChapter.thumb}`}
            alt={activeChapter.previewAlt}
            width="256"
            height="160"
          />
        </div>

        <div className="stop-preview-meta">
          <div className="stop-preview-name">
            <span>{activeChapter.title}</span>
            <span className="stop-kind-tag">{activeChapter.kind}</span>
          </div>
          <p className="stop-preview-sub">{activeChapter.subtitle}</p>
        </div>

        <a href={`#${activeChapter.id}`} className="btn-inline">
          Stop {activeChapter.stopNumber}
          <ArrowRight size={15} />
        </a>
      </div>
    </div>
  );
}
