import { STACK_LAYERS } from '../data/portfolio';

export default function StackMatrix() {
  return (
    <section id="stack" className="stack-section">
      <div className="container">
        <div className="section-intro">
          <div className="chapter-stop-tag" style={{ marginBottom: 10 }}>
            <span className="chapter-stop-dot" aria-hidden="true" />
            <span>Stop 06 · Technical Stack</span>
          </div>
          <h2>Tools I ship with</h2>
          <p>
            Layered from browser rendering and state down to database invariants, testing, and LLM
            validation.
          </p>
        </div>

        <div className="spec-table">
          {STACK_LAYERS.map((group) => (
            <div key={group.layer} className="spec-row">
              <div>
                <div className="spec-layer">{group.layer}</div>
                <div className="spec-notes">{group.notes}</div>
              </div>
              <div className="spec-items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
