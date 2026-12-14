import { useState, useRef, useEffect, useMemo } from 'react';
import { RotateCcw, Zap } from 'lucide-react';

// Exact SLA targets from arvo-frontdesk/backend/src/types/contracts.ts
const SLA_MATRIX = {
  CRITICAL: { fr: 120, res: 540, label: 'Critical (2h FR · 9h Res)' },
  MEDIUM: { fr: 270, res: 1620, label: 'Medium (4.5h FR · 27h Res)' },
  LOW: { fr: 540, res: 2700, label: 'Low (9h FR · 45h Res)' },
};

const START_IST_MINUTES = 15 * 60; // Opens Fri 15:00 IST
const DAY_NAMES = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue'];

function formatSimTime(offsetMinutes) {
  const total = START_IST_MINUTES + offsetMinutes;
  const dayIdx = Math.floor(total / 1440);
  const minsOfDay = total % 1440;
  const hh = String(Math.floor(minsOfDay / 60)).padStart(2, '0');
  const mm = String(minsOfDay % 60).padStart(2, '0');
  return `${DAY_NAMES[dayIdx] || 'Day'} ${hh}:${mm} IST`;
}

function computeBusinessMinutes(offsetMinutes, isMonHoliday) {
  let businessMins = 0;
  const step = 15;
  for (let t = 0; t < offsetMinutes; t += step) {
    const absMin = START_IST_MINUTES + t;
    const dayIdx = Math.floor(absMin / 1440);
    const minOfDay = absMin % 1440;
    const isWeekday = dayIdx === 0 || dayIdx === 3 || dayIdx === 4;
    const isHoliday = isMonHoliday && dayIdx === 3;
    const inHours = minOfDay >= 9 * 60 + 30 && minOfDay < 18 * 60 + 30;
    if (isWeekday && !isHoliday && inHours) {
      businessMins += Math.min(step, offsetMinutes - t);
    }
  }
  return businessMins;
}

const TIME_PRESETS = [
  { label: 'Fri 16:30 · Open', offset: 90 },
  { label: 'Fri 20:00 · Closed', offset: 300 },
  { label: 'Sun 12:00 · Weekend', offset: 2700 },
  { label: 'Mon 11:00 · Resumed', offset: 4080 },
];

export default function ArvoWorkbench() {
  // Optimistic Concurrency state
  const [dbVersion, setDbVersion] = useState(1);
  const [assignee, setAssignee] = useState('Open');
  const [meeraVersion, setMeeraVersion] = useState(1);
  const [rahulVersion, setRahulVersion] = useState(1);
  const [logs, setLogs] = useState([
    {
      time: 'init',
      ok: true,
      text: 'ARV-101 opened at v1 · Meera and Rahul hold stale snapshot v1',
    },
  ]);
  const timersRef = useRef([]);

  // SLA Clock state (defaults cleanly to active Fri 16:30 IST window)
  const [priority, setPriority] = useState('CRITICAL');
  const [offsetMin, setOffsetMin] = useState(90);
  const [waitingCustomer, setWaitingCustomer] = useState(false);
  const [monHoliday, setMonHoliday] = useState(false);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const submitClaim = (agentName, clientVer) => {
    const tag = `t+${(logs.length - 1) * 40}ms`;
    if (clientVer === dbVersion) {
      const nextVer = dbVersion + 1;
      setDbVersion(nextVer);
      setAssignee(agentName);
      if (agentName === 'Meera') setMeeraVersion(nextVer);
      if (agentName === 'Rahul') setRahulVersion(nextVer);
      setLogs((prev) => [
        ...prev.slice(-3),
        {
          time: prev.length === 1 ? 't=0ms' : tag,
          ok: true,
          text: `200 OK · ${agentName} claimed v${clientVer} → v${nextVer} (updateMany count=1)`,
        },
      ]);
      return;
    }

    setLogs((prev) => [
      ...prev.slice(-3),
      {
        time: tag,
        ok: false,
        text: `409 Conflict · ${agentName} rejected with stale v${clientVer} → VERSION_MISMATCH`,
      },
    ]);
  };

  const simulateRace = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setDbVersion(1);
    setAssignee('Open');
    setMeeraVersion(1);
    setRahulVersion(1);

    const t1 = setTimeout(() => {
      setDbVersion(2);
      setAssignee('Meera');
      setMeeraVersion(2);
      setLogs([
        {
          time: 't=0ms',
          ok: true,
          text: '200 OK · Meera claimed v1 → v2',
        },
      ]);
    }, 90);

    const t2 = setTimeout(() => {
      setLogs([
        {
          time: 't=0ms',
          ok: true,
          text: '200 OK · Meera claimed v1 → v2',
        },
        {
          time: 't=+40ms',
          ok: false,
          text: '409 Conflict · Rahul rejected with stale v1 → VERSION_MISMATCH',
        },
      ]);
    }, 340);

    timersRef.current.push(t1, t2);
  };

  const resetRace = () => {
    timersRef.current.forEach(clearTimeout);
    setDbVersion(1);
    setAssignee('Open');
    setMeeraVersion(1);
    setRahulVersion(1);
    setLogs([
      {
        time: 'init',
        ok: true,
        text: 'ARV-101 reset to v1 · Meera and Rahul hold snapshot v1',
      },
    ]);
  };

  const sla = useMemo(() => {
    const absMin = START_IST_MINUTES + offsetMin;
    const dayIdx = Math.floor(absMin / 1440);
    const minOfDay = absMin % 1440;
    const isWeekday = dayIdx === 0 || dayIdx === 3 || dayIdx === 4;
    const isHoliday = monHoliday && dayIdx === 3;
    const inHours = minOfDay >= 9 * 60 + 30 && minOfDay < 18 * 60 + 30;
    const isRunning = isWeekday && !isHoliday && inHours && !waitingCustomer;

    const rawBusiness = computeBusinessMinutes(offsetMin, monHoliday);
    const elapsed = waitingCustomer ? Math.min(rawBusiness, 90) : rawBusiness;
    const targets = SLA_MATRIX[priority];

    const frRemaining = Math.max(0, targets.fr - elapsed);
    const resRemaining = Math.max(0, targets.res - elapsed);

    let pauseReason = 'Active · pauses automatically at 18:30 IST';
    if (waitingCustomer) pauseReason = 'Paused · WAITING_ON_CUSTOMER';
    else if (isHoliday) pauseReason = 'Paused · Gazetted holiday (0 min accrued)';
    else if (!isWeekday) pauseReason = 'Paused · Weekend Sat/Sun (0 min accrued)';
    else if (!inHours) pauseReason = 'Paused · Outside 09:30–18:30 IST';

    return {
      clockStr: formatSimTime(offsetMin),
      isRunning,
      pauseReason,
      elapsed,
      frRemaining,
      resRemaining,
      frBreached: elapsed > targets.fr,
      resBreached: elapsed > targets.res,
    };
  }, [priority, offsetMin, waitingCustomer, monHoliday]);

  return (
    <div className="workbench-shell" aria-label="Arvo Frontdesk live backend workbench">
      <div className="workbench-topbar">
        <div className="workbench-title-group">
          <span className="workbench-dot" aria-hidden="true" />
          <span className="workbench-title">Arvo Backend Workbench · Ticket #ARV-101</span>
        </div>
        <span className="workbench-caption">
          Stops two agents from sending conflicting replies to the same customer.
        </span>
      </div>

      <div className="workbench-split">
        {/* Left Pane: Chronological 409 Concurrency Simulation */}
        <div className="workbench-pane">
          <div className="sim-shell-head">
            <h3>Optimistic Concurrency (409)</h3>
            <span className="sim-badge">tickets.ts</span>
          </div>

          <div className="sim-metrics-strip">
            <div className="sim-metric-cell">
              <div className="sim-metric-label">CAS Version</div>
              <div className="sim-metric-val tabular-nums">v{dbVersion}</div>
            </div>
            <div className="sim-metric-cell">
              <div className="sim-metric-label">Owner</div>
              <div className="sim-metric-val">{assignee}</div>
            </div>
            <div className="sim-metric-cell">
              <div className="sim-metric-label">Write Guard</div>
              <div className="sim-metric-val">CAS</div>
            </div>
          </div>

          <div className="sim-agents-grid">
            <div className="sim-pane">
              <div className="sim-pane-head">
                <span>Meera</span>
                <span className="code-mono">ver={meeraVersion}</span>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm sim-full-btn"
                onClick={() => submitClaim('Meera', meeraVersion)}
              >
                Claim Ticket
              </button>
            </div>

            <div className="sim-pane">
              <div className="sim-pane-head">
                <span>Rahul</span>
                <span className="code-mono">ver={rahulVersion}</span>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm sim-full-btn"
                onClick={() => submitClaim('Rahul', rahulVersion)}
              >
                Claim Ticket
              </button>
            </div>
          </div>

          <div className="sim-controls-row">
            <button type="button" className="btn btn-primary btn-sm" onClick={simulateRace}>
              <Zap size={14} />
              Simulate Race
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={resetRace}>
              <RotateCcw size={14} />
              Reset v1
            </button>
          </div>

          <div className="sim-result-box code-mono" aria-live="polite">
            {logs.map((entry, idx) => (
              <div key={idx} className={entry.ok ? 'sim-status-ok' : 'sim-status-err'}>
                <span>{entry.time} · </span>
                <span>{entry.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Pane: Deterministic IST SLA Clock */}
        <div className="workbench-pane">
          <div className="sim-shell-head">
            <h3>Deterministic IST SLA Clock</h3>
            <span className="sim-badge">sla.ts · {sla.isRunning ? 'Active' : 'Paused'}</span>
          </div>

          <div className="sim-controls-row" role="group" aria-label="Ticket priority">
            {Object.keys(SLA_MATRIX).map((key) => (
              <button
                key={key}
                type="button"
                className={`sim-seg-btn ${priority === key ? 'active' : ''}`}
                onClick={() => setPriority(key)}
              >
                {key}
              </button>
            ))}
          </div>

          <div>
            <div className="sim-pane-head" style={{ marginBottom: 6 }}>
              <span>Clock Window</span>
              <span className="code-mono tabular-nums">{sla.clockStr}</span>
            </div>
            <input
              type="range"
              min="0"
              max="4800"
              step="30"
              value={offsetMin}
              onChange={(e) => setOffsetMin(Number(e.target.value))}
              className="sim-slider"
              aria-label="Scrub SLA simulation clock in 30-minute increments"
            />
            <div className="sim-controls-row" style={{ marginTop: 8 }}>
              {TIME_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  className={`sim-seg-btn ${offsetMin === preset.offset ? 'active' : ''}`}
                  onClick={() => setOffsetMin(preset.offset)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="sim-controls-row" style={{ marginTop: 8 }}>
              <button
                type="button"
                className={`sim-seg-btn ${waitingCustomer ? 'active' : ''}`}
                aria-pressed={waitingCustomer}
                onClick={() => setWaitingCustomer((v) => !v)}
              >
                {waitingCustomer ? 'Customer Wait: Paused' : 'Pause on Customer'}
              </button>
              <button
                type="button"
                className={`sim-seg-btn ${monHoliday ? 'active' : ''}`}
                aria-pressed={monHoliday}
                onClick={() => setMonHoliday((v) => !v)}
              >
                {monHoliday ? 'Monday Holiday: On' : 'Monday Holiday'}
              </button>
            </div>
          </div>

          <div className="sim-metrics-strip">
            <div className="sim-metric-cell">
              <div className="sim-metric-label">Elapsed</div>
              <div className="sim-metric-val tabular-nums">{sla.elapsed} min</div>
            </div>
            <div className="sim-metric-cell">
              <div className="sim-metric-label">First Reply</div>
              <div className="sim-metric-val tabular-nums">
                {sla.frBreached ? 'Breached' : `${sla.frRemaining} min left`}
              </div>
            </div>
            <div className="sim-metric-cell">
              <div className="sim-metric-label">Resolution</div>
              <div className="sim-metric-val tabular-nums">
                {sla.resBreached ? 'Breached' : `${sla.resRemaining} min left`}
              </div>
            </div>
          </div>

          <div className="sim-result-box code-mono" aria-live="polite">
            <div className={sla.isRunning ? 'sim-status-ok' : 'sim-status-err'}>
              {sla.pauseReason}
            </div>
            <div>
              {SLA_MATRIX[priority].label} · isBusinessHour()={String(sla.isRunning)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
