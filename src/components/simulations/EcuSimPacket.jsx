import { useState, useMemo, useRef, useEffect } from 'react';
import { Play, RotateCcw, StepForward } from 'lucide-react';

const FIELD_LABELS = [
  'magic',
  'type',
  'len_hi',
  'len_lo',
  'id_hi',
  'id_lo',
  'ts_3',
  'ts_2',
  'ts_1',
  'ts_0',
  'rpm_hi',
  'rpm_lo',
  'spd_hi',
  'spd_lo',
  'rsv',
  'xor',
];

// Bytes 0–4 (Chunk 1 = 5 B), Bytes 5–10 (Chunk 2 = 6 B), Bytes 11–15 (Chunk 3 = 5 B)
const CHUNKS = [
  { id: 1, start: 0, end: 4, label: 'C1' },
  { id: 2, start: 5, end: 10, label: 'C2' },
  { id: 3, start: 11, end: 15, label: 'C3' },
];

function getChunkForByte(idx) {
  return CHUNKS.find((c) => idx >= c.start && idx <= c.end) || CHUNKS[2];
}

function buildWireBytes(ecuId, rpm, speed, corruptBit) {
  const bytes = new Array(16).fill(0);
  bytes[0] = 0xaa;
  bytes[1] = 0x01;
  bytes[2] = 0x00;
  bytes[3] = 0x0a;
  bytes[4] = (ecuId >> 8) & 0xff;
  bytes[5] = ecuId & 0xff;
  const ts = 48210;
  bytes[6] = (ts >>> 24) & 0xff;
  bytes[7] = (ts >>> 16) & 0xff;
  bytes[8] = (ts >>> 8) & 0xff;
  bytes[9] = ts & 0xff;
  bytes[10] = (rpm >> 8) & 0xff;
  bytes[11] = rpm & 0xff;
  bytes[12] = (speed >> 8) & 0xff;
  bytes[13] = speed & 0xff;
  bytes[14] = 0x00;

  let xor = 0;
  for (let i = 0; i < 15; i++) xor ^= bytes[i];
  bytes[15] = xor;

  if (corruptBit) {
    bytes[11] ^= 0x01;
  }
  return { bytes, expectedXor: xor };
}

export default function EcuSimPacket() {
  const [rpm, setRpm] = useState(3250);
  const [speed, setSpeed] = useState(84);
  const [corruptBit, setCorruptBit] = useState(false);
  const [chunksReceived, setChunksReceived] = useState(0); // 0..3
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const { bytes, expectedXor } = useMemo(
    () => buildWireBytes(104, rpm, speed, corruptBit),
    [rpm, speed, corruptBit]
  );

  const bytesArrived = chunksReceived === 0 ? 0 : CHUNKS[chunksReceived - 1].end + 1;

  let computedXor = 0;
  for (let i = 0; i < 15; i++) computedXor ^= bytes[i];
  const frameComplete = bytesArrived === 16;
  const checksumValid = frameComplete && bytes[0] === 0xaa && computedXor === bytes[15];

  const replaySplitStream = () => {
    clearTimers();
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      setChunksReceived(3);
      return;
    }

    setChunksReceived(0);
    timersRef.current.push(setTimeout(() => setChunksReceived(1), 60));
    timersRef.current.push(setTimeout(() => setChunksReceived(2), 420));
    timersRef.current.push(setTimeout(() => setChunksReceived(3), 780));
  };

  const stepOneChunk = () => {
    clearTimers();
    setChunksReceived((prev) => (prev >= 3 ? 1 : prev + 1));
  };

  return (
    <div className="sim-shell">
      <div className="sim-shell-head">
        <h3>Split-TCP Byte Stream Visualizer</h3>
        <span className="sim-badge">mirrors protocol.h + server.cpp</span>
      </div>

      <p className="sim-desc">
        Streams 16 packed bytes sequentially across Chunk 1 (0–4), Chunk 2 (5–10), and Chunk 3
        (11–15) into <code className="code-mono">read_exact()</code> before verifying XOR.
      </p>

      <div className="sim-agents-grid">
        <div className="sim-pane">
          <div className="sim-pane-head">
            <label htmlFor="ecu-rpm">Engine RPM</label>
            <span className="code-mono tabular-nums">{rpm}</span>
          </div>
          <input
            id="ecu-rpm"
            type="range"
            min="800"
            max="7500"
            step="50"
            value={rpm}
            onChange={(e) => {
              clearTimers();
              setRpm(Number(e.target.value));
              setChunksReceived(0);
            }}
            className="sim-slider"
          />
        </div>

        <div className="sim-pane">
          <div className="sim-pane-head">
            <label htmlFor="ecu-speed">Vehicle Speed</label>
            <span className="code-mono tabular-nums">{speed} km/h</span>
          </div>
          <input
            id="ecu-speed"
            type="range"
            min="0"
            max="220"
            step="2"
            value={speed}
            onChange={(e) => {
              clearTimers();
              setSpeed(Number(e.target.value));
              setChunksReceived(0);
            }}
            className="sim-slider"
          />
        </div>
      </div>

      <div className="sim-controls-row">
        <button type="button" className="btn btn-primary btn-sm" onClick={replaySplitStream}>
          <Play size={14} />
          Replay Split Stream
        </button>

        <button type="button" className="btn btn-secondary btn-sm" onClick={stepOneChunk}>
          <StepForward size={14} />
          {chunksReceived >= 3 ? 'Step Chunks' : `Step Chunk ${chunksReceived + 1}/3`}
        </button>

        <button
          type="button"
          className={`sim-seg-btn ${corruptBit ? 'active' : ''}`}
          aria-pressed={corruptBit}
          onClick={() => setCorruptBit((v) => !v)}
        >
          {corruptBit ? 'Bit-Flip Byte[11]: ON' : 'Corrupt Byte[11]'}
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            clearTimers();
            setCorruptBit(false);
            setChunksReceived(0);
          }}
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <div className="chunk-legend" aria-label="TCP chunk boundaries">
        <span className={`chunk-pill c1 ${chunksReceived >= 1 ? 'active' : ''}`}>Chunk 1 · Bytes 0–4</span>
        <span className={`chunk-pill c2 ${chunksReceived >= 2 ? 'active' : ''}`}>Chunk 2 · Bytes 5–10</span>
        <span className={`chunk-pill c3 ${chunksReceived >= 3 ? 'active' : ''}`}>Chunk 3 · Bytes 11–15</span>
      </div>

      <div className="packet-grid code-mono" aria-label="16-byte binary wire frame">
        {bytes.map((b, idx) => {
          const chunk = getChunkForByte(idx);
          const arrived = idx < bytesArrived;
          const isBad = frameComplete && corruptBit && (idx === 11 || idx === 15);
          return (
            <div
              key={idx}
              className={`packet-byte ${arrived ? `arrived chunk-${chunk.id}` : ''} ${
                isBad ? 'corrupted' : ''
              }`}
            >
              <div className="packet-byte-top">
                <span className="packet-byte-idx">{idx}</span>
                {arrived && <span className={`packet-chunk-badge c${chunk.id}`}>{chunk.label}</span>}
              </div>
              <span className="packet-byte-hex tabular-nums">
                {arrived ? `0x${b.toString(16).toUpperCase().padStart(2, '0')}` : '--'}
              </span>
              <span className="packet-byte-field">{FIELD_LABELS[idx]}</span>
            </div>
          );
        })}
      </div>

      <div className="sim-result-box code-mono" aria-live="polite">
        <div>
          read_exact(fd, &amp;pkt, 16): buffered {bytesArrived}/16 bytes ({chunksReceived}/3 TCP chunks)
        </div>
        {frameComplete ? (
          <div className={checksumValid ? 'sim-status-ok' : 'sim-status-err'}>
            {checksumValid
              ? `validate_packet() == true · xor=0x${computedXor.toString(16).toUpperCase().padStart(2, '0')} · sent ACK_OK (0x06)`
              : `validate_packet() == false · computed_xor=0x${computedXor
                  .toString(16)
                  .toUpperCase()
                  .padStart(2, '0')} != pkt.checksum=0x${expectedXor
                  .toString(16)
                  .toUpperCase()
                  .padStart(2, '0')} · frame dropped`}
          </div>
        ) : (
          <div>waiting for remaining {16 - bytesArrived} bytes before decoding…</div>
        )}
      </div>
    </div>
  );
}
