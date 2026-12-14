import { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'motion/react';
import { Wifi, WifiOff, ChevronDown, CheckCircle2 } from 'lucide-react';
import { SWISS_SPRING } from '../../data/editorial';

const DAYS = {
  1: {
    originCode: 'COK',
    originName: 'Kochi',
    destCode: 'MNR',
    destName: 'Munnar',
    meta: '128 km · 4h 10m',
    progressPct: 38,
    stops: [
      { time: '08:30', name: 'Kochi Terminal Departure', note: 'OSM route verified' },
      { time: '12:15', name: 'Cheeyappara Waterfalls', note: 'Weather: 23°C clear' },
      { time: '16:00', name: 'Munnar Tea Ridge Check-in', note: 'Base camp saved' },
    ],
  },
  2: {
    originCode: 'MNR',
    originName: 'Munnar',
    destCode: 'ALP',
    destName: 'Alleppey',
    meta: '172 km · 4h 45m',
    progressPct: 74,
    stops: [
      { time: '07:45', name: 'Top Station Mist Lookout', note: '1,700m elevation' },
      { time: '12:30', name: 'Kuttanad Backwater Ferry', note: 'Dock coordinates pinned' },
      { time: '16:15', name: 'Alleppey Houseboat Pier', note: 'Final leg saved' },
    ],
  },
};

export default function SmartTourInstrument() {
  const [day, setDay] = useState(1);
  const [offline, setOffline] = useState(false);
  const [inspectSchema, setInspectSchema] = useState(false);

  const current = DAYS[day];

  return (
    <div className="inst-light" style={{ padding: 18 }} data-testid="instrument-smarttour">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div
          style={{
            display: 'inline-flex',
            padding: 3,
            borderRadius: 8,
            background: 'var(--bg-surface-sub)',
            border: '1px solid var(--hairline)',
            gap: 2,
          }}
        >
          {[1, 2].map((d) => {
            const active = day === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setDay(d)}
                data-testid={`smarttour-day-0${d}`}
                style={{
                  position: 'relative',
                  padding: '6px 12px',
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 500,
                  color: active ? 'var(--bg-paper)' : 'var(--ink-2)',
                  zIndex: 1,
                  transition: 'color 160ms ease',
                }}
              >
                {active && (
                  <Motion.span
                    layoutId="smarttour-day-pill"
                    transition={SWISS_SPRING}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 6,
                      background: 'var(--ink-1)',
                      zIndex: -1,
                    }}
                  />
                )}
                Day 0{d}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={offline}
          data-testid="smarttour-airplane-toggle"
          onClick={() => setOffline((o) => !o)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '4px 4px 4px 10px',
            borderRadius: 999,
            border: '1px solid var(--hairline-strong)',
            background: offline ? 'var(--amber-bg)' : 'var(--bg-surface-sub)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 500, color: offline ? 'var(--amber-ink)' : 'var(--ink-2)' }}>
            {offline ? <WifiOff size={12} aria-hidden="true" /> : <Wifi size={12} aria-hidden="true" />}
            <span className="mono">{offline ? 'Airplane Mode · Dexie 0ms' : 'Online · Zod OK'}</span>
          </span>
          <span className={`ios-switch ${offline ? 'is-on' : ''}`} aria-hidden="true">
            <Motion.span
              className="ios-knob"
              animate={{ x: offline ? 16 : 0 }}
              transition={SWISS_SPRING}
            />
          </span>
        </button>
      </div>

      <div className="flighty-strip" style={{ marginTop: 14 }}>
        <div>
          <div className="iata-code" data-testid="smarttour-origin">{current.originCode}</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 3 }}>{current.originName}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>
            {current.meta}
          </div>
          <div className="route-track" style={{ width: '100%' }}>
            <Motion.div
              animate={{ width: `${current.progressPct}%` }}
              transition={SWISS_SPRING}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                height: 2,
                background: 'var(--ink-1)',
              }}
            />
            <Motion.span
              animate={{ left: `${current.progressPct}%` }}
              transition={SWISS_SPRING}
              style={{
                position: 'absolute',
                top: -3,
                width: 8,
                height: 8,
                marginLeft: -4,
                borderRadius: 999,
                background: 'var(--signal)',
                border: '1.5px solid #FFFFFF',
              }}
            />
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div className="iata-code" data-testid="smarttour-dest">{current.destCode}</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 3 }}>{current.destName}</div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {offline && (
          <Motion.div
            key="offline-banner"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={SWISS_SPRING}
            style={{ overflow: 'hidden' }}
          >
            <div
              data-testid="smarttour-offline-pill"
              className="mono"
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                background: 'var(--amber-bg)',
                border: '1px solid rgba(217, 119, 6, 0.25)',
                color: 'var(--amber-ink)',
                fontSize: 11.5,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <WifiOff size={12} aria-hidden="true" />
              <span>Offline · Serving from IndexedDB in 0ms</span>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      <div style={{ marginTop: 12, borderTop: '1px solid var(--hairline)' }}>
        {current.stops.map((stop) => (
          <div
            key={`${day}-${stop.time}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '10px 2px',
              borderBottom: '1px solid var(--hairline)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, minWidth: 0 }}>
              <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)', flexShrink: 0 }}>
                {stop.time}
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-1)' }}>
                  {stop.name}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{stop.note}</div>
              </div>
            </div>

            <span
              className="mono"
              style={{
                fontSize: 10.5,
                padding: '3px 8px',
                borderRadius: 999,
                flexShrink: 0,
                background: offline ? 'var(--amber-bg)' : 'var(--emerald-bg)',
                color: offline ? 'var(--amber-ink)' : 'var(--emerald-ink)',
              }}
            >
              {offline ? 'Cached' : 'Synced'}
            </span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12 }}>
        <button
          type="button"
          onClick={() => setInspectSchema((s) => !s)}
          data-testid="smarttour-zod-toggle"
          className="mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 11px',
            borderRadius: 999,
            border: '1px solid var(--hairline-strong)',
            background: 'var(--bg-surface-sub)',
            fontSize: 11,
            color: 'var(--ink-2)',
          }}
        >
          <CheckCircle2 size={12} color="var(--emerald)" aria-hidden="true" />
          <span>Inspect Zod Schema Guard</span>
          <ChevronDown
            size={12}
            aria-hidden="true"
            style={{
              transform: inspectSchema ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 180ms var(--ease-out)',
            }}
          />
        </button>

        <AnimatePresence initial={false}>
          {inspectSchema && (
            <Motion.div
              key="zod-readout"
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={SWISS_SPRING}
              style={{ overflow: 'hidden' }}
            >
              <div
                data-testid="smarttour-zod-readout"
                className="mono"
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: '#131312',
                  color: '#E7E5DC',
                  fontSize: 11,
                  lineHeight: 1.55,
                }}
              >
                <div>ItinerarySchema.safeParse(day0{day}) → OK</div>
                <div style={{ color: '#6EE7B7' }}>3/3 stops typed · 0 missing coords · fallback: IndexedDB</div>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
