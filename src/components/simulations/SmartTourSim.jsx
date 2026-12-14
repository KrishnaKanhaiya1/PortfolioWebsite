import { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const SUB_AGENTS = [
  { id: 'itinerary', label: 'Itinerary Planner', y: 32 },
  { id: 'food', label: 'Food Expert', y: 74 },
  { id: 'translate', label: 'Translation Agent', y: 116 },
  { id: 'guides', label: 'Guide Matcher', y: 158 },
  { id: 'safety', label: 'Safety Advisor', y: 200 },
];

export default function SmartTourSim() {
  const [stage, setStage] = useState(0); // 0 idle, 1 context, 2 parallel agents, 3 zod validate, 4 done
  const [malformedMode, setMalformedMode] = useState(false);
  const timerRef = useRef([]);

  const clearTimers = () => {
    timerRef.current.forEach(clearTimeout);
    timerRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const runSimulation = () => {
    clearTimers();
    setStage(1);
    timerRef.current.push(setTimeout(() => setStage(2), 480));
    timerRef.current.push(setTimeout(() => setStage(3), 1050));
    timerRef.current.push(setTimeout(() => setStage(4), 1650));
  };

  const reset = () => {
    clearTimers();
    setStage(0);
  };

  const statusText = () => {
    if (stage === 0) return 'ready · POST /api/agent/journey { destination: "Kochi", tripDuration: 3 }';
    if (stage === 1) return 'stage 1/3 · User Context Agent parsing budget, style, and interests...';
    if (stage === 2) return 'stage 2/3 · Parallel calls to 5 domain agents (Gemini 2.5 Flash + OpenStreetMap)...';
    if (stage === 3) {
      return malformedMode
        ? 'stage 3/3 · ZodError caught (missing location.lat) → retrying compact prompt + fallback defaults'
        : 'stage 3/3 · ItinerarySchema.parse(json) succeeded → caching in Dexie IndexedDB';
    }
    return malformedMode
      ? 'recovered · Fallback schema applied → UI renders safely without crash'
      : '200 OK · Validated 3-day Kochi itinerary + map coords + budget rendered';
  };

  return (
    <div className="sim-shell">
      <div className="sim-shell-head">
        <h4>Sub-Agent Orchestration &amp; Zod Validation</h4>
        <span className="sim-badge">Interactive simulation · mirrors validation.js</span>
      </div>

      <p className="sim-desc">
        Animates one travel request from <code className="code-mono">JourneyRequestSchema</code> through the 6 specialized agents and strict <code className="code-mono">ItinerarySchema</code> guard.
      </p>

      <div className="sim-controls-row">
        <button type="button" className="btn btn-primary btn-sm" onClick={runSimulation}>
          <Play size={14} />
          Run Request
        </button>

        <button
          type="button"
          className={`sim-seg-btn ${!malformedMode ? 'active' : ''}`}
          onClick={() => {
            setMalformedMode(false);
            setStage(0);
          }}
        >
          Valid Gemini JSON
        </button>

        <button
          type="button"
          className={`sim-seg-btn ${malformedMode ? 'active' : ''}`}
          onClick={() => {
            setMalformedMode(true);
            setStage(0);
          }}
        >
          Malformed LLM → Retry
        </button>

        {stage > 0 && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={reset}>
            <RotateCcw size={14} />
            Reset
          </button>
        )}
      </div>

      <svg
        className="agent-flow-svg"
        viewBox="0 0 680 232"
        role="img"
        aria-label="SmartTour six-agent orchestration and Zod schema validation flow diagram"
      >
        {/* Connectors */}
        <line
          x1="138"
          y1="116"
          x2="196"
          y2="116"
          stroke={stage >= 1 ? 'var(--route-blue)' : 'var(--border-strong)'}
          strokeWidth="2.5"
        />

        {SUB_AGENTS.map((agent) => (
          <g key={agent.id}>
            <path
              d={`M 326 116 C 358 116, 358 ${agent.y}, 386 ${agent.y}`}
              fill="none"
              stroke={stage >= 2 ? 'var(--route-blue)' : 'var(--border)'}
              strokeWidth="2"
            />
            <path
              d={`M 516 ${agent.y} C 542 ${agent.y}, 542 116, 566 116`}
              fill="none"
              stroke={
                stage >= 3
                  ? malformedMode && agent.id === 'itinerary'
                    ? 'var(--signal-orange)'
                    : 'var(--route-blue)'
                  : 'var(--border)'
              }
              strokeWidth="2"
            />
          </g>
        ))}

        {/* Node 1: Request */}
        <rect
          x="10"
          y="92"
          width="128"
          height="48"
          rx="8"
          fill="var(--bg-muted)"
          stroke={stage >= 1 ? 'var(--signal-orange)' : 'var(--border-strong)'}
          strokeWidth="1.8"
        />
        <text x="74" y="113" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          Traveler Input
        </text>
        <text x="74" y="129" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
          Kochi · 3 Days
        </text>

        {/* Node 2: User Context Agent */}
        <rect
          x="196"
          y="88"
          width="130"
          height="56"
          rx="8"
          fill={stage === 1 ? 'var(--route-blue-soft)' : 'var(--bg-muted)'}
          stroke={stage >= 1 ? 'var(--route-blue)' : 'var(--border-strong)'}
          strokeWidth="2"
        />
        <text x="261" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          User Context
        </text>
        <text x="261" y="129" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
          Orchestrator
        </text>

        {/* Parallel Sub-Agents */}
        {SUB_AGENTS.map((agent) => (
          <g key={agent.id}>
            <rect
              x="386"
              y={agent.y - 16}
              width="130"
              height="32"
              rx="6"
              fill={stage === 2 ? 'var(--route-blue-soft)' : 'var(--bg-muted)'}
              stroke={stage >= 2 ? 'var(--route-blue)' : 'var(--border)'}
              strokeWidth="1.6"
            />
            <text
              x="451"
              y={agent.y + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="var(--text)"
            >
              {agent.label}
            </text>
          </g>
        ))}

        {/* Node 4: Zod Validator */}
        <rect
          x="566"
          y="82"
          width="104"
          height="68"
          rx="8"
          fill={
            stage >= 3
              ? malformedMode
                ? 'var(--signal-orange-soft)'
                : 'var(--ok-bg)'
              : 'var(--bg-muted)'
          }
          stroke={
            stage >= 3
              ? malformedMode
                ? 'var(--signal-orange)'
                : 'var(--route-blue)'
              : 'var(--border-strong)'
          }
          strokeWidth="2"
        />
        <text x="618" y="109" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
          Zod Guard
        </text>
        <text x="618" y="126" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
          {stage >= 3 ? (malformedMode ? 'Retry + Safe UI' : 'Schema Valid') : 'ItinerarySchema'}
        </text>
      </svg>

      {/* Mobile vertical step pipeline (< 768px) */}
      <div className="agent-flow-mobile" aria-label="SmartTour pipeline steps">
        <div className={`agent-step-row ${stage >= 1 ? 'active' : ''}`}>
          <span>1. Traveler Input</span>
          <span>Kochi · 3 Days</span>
        </div>
        <div className={`agent-step-row ${stage === 1 ? 'active' : ''}`}>
          <span>2. User Context Agent</span>
          <span>Orchestrator</span>
        </div>
        <div className={`agent-step-row ${stage === 2 ? 'active' : ''}`}>
          <span>3. Five Parallel Sub-Agents</span>
          <span>Gemini + OSM</span>
        </div>
        <div
          className={`agent-step-row ${
            stage >= 3 ? (malformedMode ? 'warn' : 'active') : ''
          }`}
        >
          <span>4. Zod ItinerarySchema Guard</span>
          <span>{stage >= 3 ? (malformedMode ? 'Fallback' : 'Valid') : 'Ready'}</span>
        </div>
      </div>

      <div className="sim-result-box code-mono" aria-live="polite">
        <div className={stage >= 3 && malformedMode ? 'sim-status-err' : 'sim-status-ok'}>
          {statusText()}
        </div>
      </div>
    </div>
  );
}
