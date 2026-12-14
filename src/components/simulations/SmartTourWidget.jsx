import { useState } from 'react';
import { Wifi, WifiOff, ShieldCheck, ShieldAlert, MapPin } from 'lucide-react';

const TRIP_DAYS = {
  1: {
    route: 'COK -> Munnar Highlands',
    distance: '126 km · 3h 40m drive',
    budget: 'Rs. 4,200 / day',
    stops: [
      {
        time: '08:30 IST',
        place: 'Cheeyappara & Valara Falls',
        agent: 'Itinerary Planner',
        note: 'Early stop to beat tour bus traffic on NH85.',
      },
      {
        time: '13:00 IST',
        place: 'Rapsy Spice Kitchen, Munnar',
        agent: 'Food Expert',
        note: 'Verified lunch stop from OpenStreetMap POIs.',
      },
      {
        time: '16:15 IST',
        place: 'Lockhart Tea Museum Trail',
        agent: 'Safety Advisor',
        note: 'Sunset fog advisory · wrap up ridge drive before 18:00.',
      },
    ],
  },
  2: {
    route: 'Munnar -> Alleppey Backwaters',
    distance: '172 km · 4h 50m drive',
    budget: 'Rs. 5,400 / day',
    stops: [
      {
        time: '07:45 IST',
        place: 'Mattupetty Dam Boat Jetty',
        agent: 'Itinerary Planner',
        note: 'Morning clear-sky window with offline directions cached.',
      },
      {
        time: '13:30 IST',
        place: 'Thaff Kodanad Banana Leaf Meals',
        agent: 'Food Expert',
        note: 'Regional vegetarian & coastal menu filter matched.',
      },
      {
        time: '17:00 IST',
        place: 'Alappuzha Finishing Point Pier',
        agent: 'Translation + Guide',
        note: 'Malayalam jetty phrasebook & registered operator check.',
      },
    ],
  },
};

export default function SmartTourWidget() {
  const [day, setDay] = useState(1);
  const [offline, setOffline] = useState(false);
  const [malformed, setMalformed] = useState(false);

  const current = TRIP_DAYS[day];

  return (
    <div className="workbench-shell" aria-label="SmartTour offline resilience and schema card">
      <div className="workbench-topbar">
        <div className="workbench-title-group">
          <span className="workbench-dot" aria-hidden="true" />
          <span className="workbench-title">SmartTour · Route &amp; Resilience Console</span>
        </div>
        <span className="sim-badge">
          {offline ? 'Dexie · IndexedDB Cache' : 'Gemini 2.5 + Zod Guard'}
        </span>
      </div>

      <div className="flighty-body">
        <div className="flighty-telemetry-bar">
          <div>
            <div className="flighty-route-title">{current.route}</div>
            <div className="flighty-route-meta tabular-nums">
              {current.distance} · Est. {malformed ? 'N/A (schema fallback)' : current.budget}
            </div>
          </div>

          <div className="sim-controls-row" style={{ margin: 0 }}>
            {[1, 2].map((d) => (
              <button
                key={d}
                type="button"
                className={`sim-seg-btn ${day === d ? 'active' : ''}`}
                onClick={() => setDay(d)}
              >
                Day {d}
              </button>
            ))}
          </div>
        </div>

        <div className="sim-controls-row">
          <button
            type="button"
            className={`sim-seg-btn ${offline ? 'active' : ''}`}
            aria-pressed={offline}
            onClick={() => setOffline((v) => !v)}
          >
            {offline ? <WifiOff size={14} /> : <Wifi size={14} />}
            <span>{offline ? 'Offline Mode: Dexie Active' : 'Simulate Offline (Dexie Cache)'}</span>
          </button>

          <button
            type="button"
            className={`sim-seg-btn ${malformed ? 'active' : ''}`}
            aria-pressed={malformed}
            onClick={() => setMalformed((v) => !v)}
          >
            {malformed ? <ShieldAlert size={14} /> : <ShieldCheck size={14} />}
            <span>{malformed ? 'Zod Guard: Fallback Active' : 'Toggle Zod Schema Guard'}</span>
          </button>
        </div>

        <div className="flighty-stops" aria-live="polite">
          {current.stops.map((stop) => (
            <div key={stop.place} className="flighty-stop-row">
              <div className="flighty-stop-time tabular-nums">
                <MapPin size={13} aria-hidden="true" />
                <span>{stop.time}</span>
              </div>
              <div className="flighty-stop-main">
                <div className="flighty-stop-head">
                  <strong>{stop.place}</strong>
                  <span className="flighty-agent-pill">{stop.agent}</span>
                </div>
                <p>{stop.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="sim-result-box code-mono" aria-live="polite">
          {offline ? (
            <div className="sim-status-ok">
              offline · SmartTourDB.trips.where(&apos;destination&apos;) hit → 0 network requests · UI readable
            </div>
          ) : malformed ? (
            <div className="sim-status-err">
              ZodError intercepted (missing totalEstimatedCost) → retry + ItinerarySchema defaults keep cards intact
            </div>
          ) : (
            <div className="sim-status-ok">
              200 OK · 6-agent Orchestrator validated against ItinerarySchema → saved to Dexie cache
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
