import { useState } from 'react';
import { ArrowUpRight, Layers, Maximize2, Terminal } from 'lucide-react';
import { GitHubIcon } from './Icons';
import { FEATURED_PRODUCTS, ENGINEERING_DEPTH } from '../data/portfolio';

const FILTERS = [
  { key: 'all', label: 'All (4)' },
  { key: 'saas', label: 'Full-Stack SaaS' },
  { key: 'ai', label: 'AI Products' },
];

export default function FeaturedProducts({ onSelectCaseStudy }) {
  const [filter, setFilter] = useState('all');

  const visibleProducts =
    filter === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.filterGroup === filter);

  return (
    <section id="products" className="section-block">
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">Selected Shipped Work</p>
            <h2 className="section-heading">Featured Shipped Products</h2>
            <p className="section-sub">
              Live, end-to-end applications with real database persistence, concurrency guards, and
              AI workflows. Click any preview or Case Study to inspect architecture.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter products">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                className={`filter-pill ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {visibleProducts.map((product) => (
            <article key={product.id} className="product-card">
              <div className="browser-frame">
                <div className="browser-chrome">
                  <div className="browser-topbar">
                    <div className="traffic-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="browser-domain">{product.domain}</span>
                    <span style={{ width: 24 }} aria-hidden="true" />
                  </div>
                  <button
                    type="button"
                    className="preview-img-wrap"
                    onClick={() => onSelectCaseStudy(product)}
                    aria-label={`Open architecture case study for ${product.title}`}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}${product.preview}`}
                      alt={product.previewAlt}
                      className="preview-img"
                      loading="eager"
                      decoding="async"
                    />
                    <span className="preview-hover-badge">
                      <Maximize2 size={12} />
                      Inspect Case Study
                    </span>
                  </button>
                </div>
              </div>

              <div className="product-body">
                <div className="product-meta-row">
                  <h3 className="product-title">{product.title}</h3>
                  <span className="badge-mono">{product.badge}</span>
                </div>
                <p className="product-subtitle">{product.subtitle}</p>
                <p className="product-pitch">{product.pitch}</p>

                <div className="engineered-label">What I Engineered</div>
                <ul className="engineered-list">
                  {product.engineered.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                <div className="tech-pills" aria-label="Technology stack">
                  {product.stack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="product-actions">
                  <a
                    href={product.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Live Demo
                    <ArrowUpRight size={14} />
                  </a>

                  <a
                    href={product.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <GitHubIcon size={14} />
                    Source Code
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(product)}
                    className="btn btn-ghost btn-sm product-actions-right"
                  >
                    <Layers size={14} />
                    Case Study
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Secondary Engineering Depth Slot */}
        <aside className="depth-slot" aria-label="Engineering depth highlight">
          <div>
            <div className="depth-title-row">
              <Terminal size={16} aria-hidden="true" />
              <h3 className="depth-title">{ENGINEERING_DEPTH.title}</h3>
              <span className="depth-tag">{ENGINEERING_DEPTH.tag}</span>
            </div>
            <p className="depth-summary">{ENGINEERING_DEPTH.summary}</p>
            <div className="depth-bullets">
              {ENGINEERING_DEPTH.highlights.map((item) => (
                <span key={item} className="depth-bullet">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="depth-action-col">
            <div className="tech-pills" style={{ margin: 0, justifyContent: 'flex-end' }}>
              {ENGINEERING_DEPTH.stack.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>
            <a
              href={ENGINEERING_DEPTH.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <GitHubIcon size={14} />
              View C++ Repository
              <ArrowUpRight size={14} />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
