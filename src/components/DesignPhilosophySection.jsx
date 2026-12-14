const PRINCIPLES = [
  {
    num: '01 · Start from the worst moment',
    body: 'Design for spotty hill-station networks, two agents clicking simultaneously, or a rep checking targets on a phone—not ideal lab conditions.',
  },
  {
    num: '02 · Hide complexity, never truth',
    body: 'Complex rules (retroactive slabs, IST holiday calendars, optimistic locks) belong in deterministic code—the user should only see clarity.',
  },
  {
    num: '03 · Sweat the 40-millisecond details',
    body: 'Keyboard shortcuts, zero-latency optimistic updates, tabular numbers, and forgiving error states are what separate software people tolerate from software people trust.',
  },
];

export default function DesignPhilosophySection() {
  return (
    <section id="thinking" className="thinking-section">
      <div className="container">
        <div style={{ marginBottom: 'clamp(36px, 5vw, 56px)' }}>
          <div className="font-mono" style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: '12px' }}>
            DESIGN PHILOSOPHY
          </div>
          <h2 className="section-h2">Useful beats clever.</h2>
        </div>

        <div className="thinking-grid">
          {PRINCIPLES.map((item) => (
            <div key={item.num} className="thinking-col">
              <div className="font-mono thinking-title">{item.num}</div>
              <p className="thinking-body">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
