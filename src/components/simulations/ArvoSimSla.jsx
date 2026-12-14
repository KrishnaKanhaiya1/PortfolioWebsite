import { useState, useMemo } from 'react';

// Exact targets from backend/src/types/contracts.ts
const SLA_MATRIX = {
  CRITICAL: { fr: 120, res: 540, label: 'Critical (2h FR · 9h Res)' },
  MEDIUM: { fr: 270, res: 1620, label: 'Medium (4.5h FR · 27h Res)' },
  LOW: { fr: 540, res: 2700, label: 'Low (9h FR · 45h Res)' },
};

// Timeline starts Friday 15:00 IST (minute 0) up to Tuesday 14:00 IST (minute 5700)
const START_IST_MINUTES = 15 * 60; // Friday 15:00
const DAY_NAMES = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue'];

function formatSimTime(offsetMinutes) {
  const totalFromFriMidnight = START_IST_MINUTES + offsetMinutes;
  const dayIdx = Math.floor(totalFromFriMidnight / 1440);
  const minsOfDay = totalFromFriMidnight % 1440;
  const hh = String(Math.floor(minsOfDay / 60)).padStart(2, '0');
  const mm = String(minsOfDay % 60).padStart(2, '0');
  return `${DAY_NAMES[dayIdx] || 'Day'} ${hh}:${mm} IST`;
}

// Mirrors calculateBusinessMinutesBetween in backend/src/services/sla.ts:
// Mon–Fri (dayIdx 0=Fri, 3=Mon, 4=Tue), 09:30 (570) to 18:30 (1110) IST
function computeBusinessMinutes(offsetMinutes, isMonHoliday, waitingOnCustomer) {
  if (waitingOnCustomer) {
    // Pause window applies once toggled in this interactive walk-through
    // We compute elapsed up to the pause toggle or show 0 accrual during wait
  }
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
  { label: 'Fri 16:30 (Open)', offset: 90 },
  { label: 'Fri 20:00 (After Hours)', offset: 300 },
  { label: 'Sun 12:00 (Weekend)', offset: 2700 },
  { label: 'Mon 11:00 (Resumed)', offset: 4080 },
];

export default function ArvoSimSla() {
  const [priority, setPriority] = useState('CRITICAL');
  const [offsetMin, setOffsetMin] = useState(90); // Fri 16:30 IST (active)
  const [waitingCustomer, setWaitingCustomer] = useState(false);
  const [monHoliday, setMonHoliday] = useState(false);

  const state = useMemo(() => {
    const absMin = START_IST_MINUTES + offsetMin;
    const dayIdx = Math.floor(absMin / 1440);
    const minOfDay = absMin % 1440;
    const isWeekday = dayIdx === 0 || dayIdx === 3 || dayIdx === 4;
    const isHoliday = monHoliday && dayIdx === 3;
    const inHours = minOfDay >= 9 * 60 + 30 && minOfDay < 18 * 60 + 30;
    const isRunning = isWeekday && !isHoliday && inHours && !waitingCustomer;

    const rawBusiness = computeBusinessMinutes(offsetMin, monHoliday, false);
    // When waiting on customer is toggled, demonstrate clock freezing after 90 min of work
    const elapsed = waitingCustomer ? Math.min(rawBusiness, 90) : rawBusiness;
    const targets = SLA_MATRIX[priority];

    const frRemaining = Math.max(0, targets.fr - elapsed);
    const resRemaining = Math.max(0, targets.res - elapsed);

    let pauseReason = 'Active · counting 09:30–18:30 IST';
    if (waitingCustomer) pauseReason = 'Paused · WAITING_ON_CUSTOMER';
    else if (isHoliday) pauseReason = 'Paused · Gazetted Holiday (0 min)';
    else if (!isWeekday) pauseReason = 'Paused · Weekend (Sat/Sun = 0 min)';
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
    <div className="sim-shell">
      <div className="sim-shell-head">
        <h4>Deterministic IST SLA Clock</h4>
        <span className="sim-badge">Interactive simulation · mirrors sla.ts</span>
      </div>

      <p className="sim-desc">
        Ticket opens Friday 15:00 IST. Scrub forward across Friday close, weekend, Monday open, or pause while waiting on the customer.
      </p>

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
          <span>Simulated Clock</span>
          <span className="code-mono">{state.clockStr}</span>
        </div>
        <input
          type="range"
          min="0"
          max="4800"
          step="30"
          value={offsetMin}
          onChange={(e) => setOffsetMin(Number(e.target.value))}
          className="sim-slider"
          aria-label="Scrub SLA simulation time in 30-minute steps"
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
            onClick={() => setWaitingCustomer((v) => !v)}
          >
            {waitingCustomer ? 'Customer Wait: Paused' : 'Toggle Waiting on Customer'}
          </button>
          <button
            type="button"
            className={`sim-seg-btn ${monHoliday ? 'active' : ''}`}
            onClick={() => setMonHoliday((v) => !v)}
          >
            {monHoliday ? 'Monday Holiday: On' : 'Mark Monday Holiday'}
          </button>
        </div>
      </div>

      <div className="sim-metrics-strip">
        <div className="sim-metric-cell">
          <div className="sim-metric-label">Business Elapsed</div>
          <div className="sim-metric-val tabular-nums">{state.elapsed} min</div>
        </div>
        <div className="sim-metric-cell">
          <div className="sim-metric-label">First Response Left</div>
          <div className="sim-metric-val tabular-nums">
            {state.frBreached ? 'Breached' : `${state.frRemaining} min`}
          </div>
        </div>
        <div className="sim-metric-cell">
          <div className="sim-metric-label">Resolution Left</div>
          <div className="sim-metric-val tabular-nums">
            {state.resBreached ? 'Breached' : `${state.resRemaining} min`}
          </div>
        </div>
      </div>

      <div className="sim-result-box code-mono" aria-live="polite">
        <div className={state.isRunning ? 'sim-status-ok' : 'sim-status-err'}>
          state: {state.pauseReason}
        </div>
        <div>
          target: {SLA_MATRIX[priority].label} · isBusinessHour()={String(state.isRunning)}
        </div>
      </div>
    </div>
  );
}
