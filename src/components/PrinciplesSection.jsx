import { PRINCIPLES } from '../data/editorial';

export default function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="swiss-rail"
      style={{ borderBottom: '1px solid var(--hairline)' }}
      aria-label="Engineering Principles"
    >
      <div className="section-bar">
        <div>
          <div className="section-eyebrow">02 / PRINCIPLES</div>
          <h2 className="section-heading">How I approach product engineering.</h2>
        </div>
      </div>

      <div className="principles-grid">
        {PRINCIPLES.map((item) => (
          <div key={item.index} className="principle-cell">
            <span className="principle-index">{item.index}</span>
            <h3 className="principle-title">{item.title}</h3>
            <p className="principle-body">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
