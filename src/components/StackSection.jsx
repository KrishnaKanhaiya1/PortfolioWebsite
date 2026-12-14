import { Layout, Server, Database, Wrench } from 'lucide-react';
import { STACK_LAYERS } from '../data/portfolio';

const LAYER_ICONS = [Layout, Server, Database, Wrench];

export default function StackSection() {
  return (
    <section id="stack" className="section-block">
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">Technical Capabilities</p>
            <h2 className="section-heading">Product Stack</h2>
            <p className="section-sub">
              Organized by shipping layer — from accessible interactive interfaces to relational
              databases and reliable LLM integrations.
            </p>
          </div>
        </div>

        <div className="stack-grid">
          {STACK_LAYERS.map((group, idx) => {
            const Icon = LAYER_ICONS[idx % LAYER_ICONS.length];
            return (
              <div key={group.layer} className="stack-card">
                <div className="stack-card-head">
                  <Icon size={16} aria-hidden="true" />
                  <h3 className="stack-card-title">{group.layer}</h3>
                </div>
                <p className="stack-card-sub">{group.subtitle}</p>
                <div className="stack-items">
                  {group.items.map((item) => (
                    <span key={item} className="stack-item">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
