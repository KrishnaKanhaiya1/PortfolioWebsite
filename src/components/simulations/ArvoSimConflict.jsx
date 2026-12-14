import { useState, useRef, useEffect } from 'react';
import { RotateCcw, Zap } from 'lucide-react';

export default function ArvoSimConflict() {
  const [dbVersion, setDbVersion] = useState(1);
  const [assignee, setAssignee] = useState('Unassigned');
  const [meeraVersion, setMeeraVersion] = useState(1);
  const [rahulVersion, setRahulVersion] = useState(1);
  const [logs, setLogs] = useState([
    {
      ok: true,
      text: 'ARV-101 loaded · DB version=1 · both agents hold stale snapshot v1',
    },
  ]);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const submitClaim = (agentName, clientVer) => {
    // Mirrors backend/src/routes/tickets.ts conditional updateMany
    if (clientVer === dbVersion) {
      const nextVer = dbVersion + 1;
      setDbVersion(nextVer);
      setAssignee(agentName);
      if (agentName === 'Meera') setMeeraVersion(nextVer);
      if (agentName === 'Rahul') setRahulVersion(nextVer);
      setLogs((prev) => [
        {
          ok: true,
          text: `200 OK · ${agentName} sent version=${clientVer} → updateMany count=1 → DB now v${nextVer} (${agentName})`,
        },
        ...prev.slice(0, 3),
      ]);
      return nextVer;
    }

    setLogs((prev) => [
      {
        ok: false,
        text: `409 Conflict · ${agentName} sent version=${clientVer}, DB at v${dbVersion} → VERSION_MISMATCH (no overwrite)`,
      },
      ...prev.slice(0, 3),
    ]);
    return dbVersion;
  };

  const simulateRace = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    // Reset to v1 so both race with identical stale snapshot
    let currentDb = 1;
    setDbVersion(1);
    setAssignee('Unassigned');
    setMeeraVersion(1);
    setRahulVersion(1);

    const t1 = setTimeout(() => {
      currentDb = 2;
      setDbVersion(2);
      setAssignee('Meera');
      setMeeraVersion(2);
      setLogs([
        {
          ok: true,
          text: '200 OK · Meera arrived 1st with version=1 → updateMany count=1 → claimed as v2',
        },
      ]);
    }, 120);

    const t2 = setTimeout(() => {
      setLogs((prev) => [
        {
          ok: false,
          text: `409 Conflict · Rahul arrived 40ms later with stale version=1 (DB=v${currentDb}) → VERSION_MISMATCH`,
        },
        ...prev,
      ]);
    }, 420);

    timersRef.current.push(t1, t2);
  };

  const reset = () => {
    timersRef.current.forEach(clearTimeout);
    setDbVersion(1);
    setAssignee('Unassigned');
    setMeeraVersion(1);
    setRahulVersion(1);
    setLogs([
      {
        ok: true,
        text: 'ARV-101 reset · DB version=1 · both agents hold snapshot v1',
      },
    ]);
  };

  return (
    <div className="sim-shell">
      <div className="sim-shell-head">
        <h4>Optimistic Concurrency (409 Conflict)</h4>
        <span className="sim-badge">Interactive simulation · mirrors tickets.ts</span>
      </div>

      <p className="sim-desc">
        Both agents open ticket ARV-101 at version 1. Claiming writes a conditional Prisma{' '}
        <code className="code-mono">updateMany</code> matching <code className="code-mono">id + version</code>.
      </p>

      <div className="sim-metrics-strip">
        <div className="sim-metric-cell">
          <div className="sim-metric-label">Ticket</div>
          <div className="sim-metric-val">ARV-101</div>
        </div>
        <div className="sim-metric-cell">
          <div className="sim-metric-label">DB CAS Version</div>
          <div className="sim-metric-val tabular-nums">v{dbVersion}</div>
        </div>
        <div className="sim-metric-cell">
          <div className="sim-metric-label">Owner</div>
          <div className="sim-metric-val">{assignee}</div>
        </div>
      </div>

      <div className="sim-agents-grid">
        <div className="sim-pane">
          <div className="sim-pane-head">
            <span>Agent Meera</span>
            <span className="code-mono">ver={meeraVersion}</span>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => submitClaim('Meera', meeraVersion)}
          >
            Claim as Meera
          </button>
        </div>

        <div className="sim-pane">
          <div className="sim-pane-head">
            <span>Agent Rahul</span>
            <span className="code-mono">ver={rahulVersion}</span>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => submitClaim('Rahul', rahulVersion)}
          >
            Claim as Rahul
          </button>
        </div>
      </div>

      <div className="sim-controls-row">
        <button type="button" className="btn btn-primary btn-sm" onClick={simulateRace}>
          <Zap size={14} />
          Simulate Simultaneous Race
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={reset}>
          <RotateCcw size={14} />
          Reset to v1
        </button>
      </div>

      <div className="sim-result-box code-mono" aria-live="polite">
        {logs.map((entry, idx) => (
          <div key={idx} className={entry.ok ? 'sim-status-ok' : 'sim-status-err'}>
            {entry.text}
          </div>
        ))}
      </div>
    </div>
  );
}
