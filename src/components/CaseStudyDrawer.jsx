import { useEffect } from 'react';
import { X, ArrowUpRight, Info } from 'lucide-react';
import { GitHubIcon } from './Icons';

function formatInlineCode(text) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code key={idx} className="inline-code">
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    )
  );
}

export default function CaseStudyDrawer({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="drawer-header">
          <div>
            <span className="badge-mono" style={{ display: 'inline-block', marginBottom: 8 }}>
              {product.badge}
            </span>
            <h3 id="drawer-title" className="product-title">
              {product.title}
            </h3>
            <p className="product-subtitle" style={{ marginBottom: 0 }}>
              {product.subtitle}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close case study drawer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-preview">
            <img
              src={`${import.meta.env.BASE_URL}${product.preview}`}
              alt={product.previewAlt}
            />
          </div>

          {product.caseStudy.demoHint && (
            <div className="drawer-demo-note">
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Info size={14} /> Evaluator Tip:
              </strong>{' '}
              {product.caseStudy.demoHint}
            </div>
          )}

          <div className="drawer-section">
            <h4>The Problem</h4>
            <p>{product.caseStudy.problem}</p>
          </div>

          <div className="drawer-section">
            <h4>Product Craft &amp; UX</h4>
            <p>{product.caseStudy.productCraft}</p>
          </div>

          <div className="drawer-section">
            <h4>Architecture &amp; Engineering Decisions</h4>
            <ul className="engineered-list" style={{ marginBottom: 0 }}>
              {product.caseStudy.architecture.map((item, idx) => (
                <li key={idx}>{formatInlineCode(item)}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-section">
            <h4>Technology Stack</h4>
            <div className="tech-pills" style={{ marginBottom: 0 }}>
              {product.stack.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="drawer-footer">
          <a
            href={product.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Launch Live Demo
            <ArrowUpRight size={15} />
          </a>
          <a
            href={product.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GitHubIcon size={15} />
            Inspect Source Code
          </a>
        </div>
      </div>
    </div>
  );
}
