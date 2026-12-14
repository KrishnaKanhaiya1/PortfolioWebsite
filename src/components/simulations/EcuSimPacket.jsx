import { useState, useMemo } from 'react';
import { Play, RotateCcw } from 'lucide-react';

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

function buildWireBytes(ecuId, rpm, speed, corruptBit) {
  const bytes = new Array(16).fill(0);
  bytes[0] = 0xaa; // PROTOCOL_MAGIC
  bytes[1] = 0x01; // MSG_TYPE_TELEMETRY
  bytes[2] = 0x00; // htons(10)
  bytes[3] = 0x0a;
  bytes[4] = (ecuId >> 8) & 0xff;
  bytes[5] = ecuId & 0xff;
  const ts = 48210; // sample ms since ECU boot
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
    bytes[11] ^= 0x01; // Flip LSB in transit without recomputing wire checksum
  }
  return { bytes, expectedXor: xor };
}

const CHUNK_SIZES = [5, 4, 7]; // 5 + 4 + 7 = 16 bytes across 3 split TCP send() calls

export default function EcuSimPacket() {
  const [rpm, setRpm] = useState(3250);
  const [speed, setSpeed] = useState(84);
  const [corruptBit, setCorruptBit] = useState(false);
  const [chunksReceived, setChunksReceived] = useState(0); // 0..3

  const { bytes, expectedXor } = useMemo(
    () => buildWireBytes(104, rpm, speed, corruptBit),
    [rpm, speed, corruptBit]
  );

  const bytesArrived = CHUNK_SIZES.slice(0, chunksReceived).reduce((a, b) => a + b, 0);

  let computedXor = 0;
  for (let i = 0; i < 15; i++) computedXor ^= bytes[i];
  const frameComplete = bytesArrived === 16;
  const checksumValid = frameComplete && bytes[0] === 0xaa && computedXor === bytes[15];

  const streamNextChunk = () => {
    setChunksReceived((prev) => (prev >= 3 ? 1 : prev + 1));
  };

  return (
    <div className="sim-shell">
      <div className="sim-shell-head">
        <h4>16-Byte Split-TCP Reassembly &amp; XOR Checksum</h4>
        <span className="sim-badge">Interactive simulation · mirrors protocol.h &amp; server.cpp</span>
      </div>

      <p className="sim-desc">
        Streams one 16-byte packed <code className="code-mono">TelemetryPacket</code> across three split TCP chunks into <code className="code-mono">read_exact()</code>, then verifies <code className="code-mono">compute_xor(&amp;pkt)</code>.
      </p>

      <div className="sim-agents-grid">
        <div className="sim-pane">
          <div className="sim-pane-head">
            <span>Engine RPM</span>
            <span className="code-mono tabular-nums">{rpm}</span>
          </div>
          <input
            type="range"
            min="800"
            max="7500"
            step="50"
            value={rpm}
            onChange={(e) => {
              setRpm(Number(e.target.value));
              setChunksReceived(0);
            }}
            className="sim-slider"
            aria-label="Engine RPM"
          />
        </div>

        <div className="sim-pane">
          <div className="sim-pane-head">
            <span>Vehicle Speed</span>
            <span className="code-mono tabular-nums">{speed} km/h</span>
          </div>
          <input
            type="range"
            min="0"
            max="220"
            step="2"
            value={speed}
            onChange={(e) => {
              setSpeed(Number(e.target.value));
              setChunksReceived(0);
            }}
            className="sim-slider"
            aria-label="Vehicle speed km/h"
          />
        </div>
      </div>

      <div className="sim-controls-row">
        <button type="button" className="btn btn-primary btn-sm" onClick={streamNextChunk}>
          <Play size={14} />
          {chunksReceived === 0
            ? 'Send Chunk 1 (5 B)'
            : chunksReceived === 1
            ? 'Send Chunk 2 (4 B)'
            : chunksReceived === 2
            ? 'Send Chunk 3 (7 B)'
            : 'Replay Split Stream'}
        </button>

        <button
          type="button"
          className={`sim-seg-btn ${corruptBit ? 'active' : ''}`}
          onClick={() => setCorruptBit((v) => !v)}
        >
          {corruptBit ? 'Bit-Flip Byte[11]: ON' : 'Corrupt Byte[11]'}
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setCorruptBit(false);
            setChunksReceived(0);
          }}
        >
          <RotateCcw size={14} />
          Reset Buffer
        </button>
      </div>

      <div className="packet-grid code-mono" aria-label="16-byte binary wire frame">
        {bytes.map((b, idx) => {
          const arrived = idx < bytesArrived;
          const isBad = frameComplete && corruptBit && (idx === 11 || idx === 15);
          return (
            <div
              key={idx}
              className={`packet-byte ${arrived ? 'arrived' : ''} ${isBad ? 'corrupted' : ''}`}
            >
              <span className="packet-byte-idx">{idx}</span>
              <span className="packet-byte-hex">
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
          <div>waiting for remaining {16 - bytesArrived} bytes before decoding...</div>
        )}
      </div>
    </div>
  );
}
