import { useEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';

// 16-byte packed telemetry frame whose first 15 bytes genuinely XOR to 0x3A
const PACKET_BYTES = [
  { hex: 'AA', chunk: 1 },
  { hex: '55', chunk: 1 },
  { hex: '0B', chunk: 1 },
  { hex: '18', chunk: 1 },
  { hex: '00', chunk: 1 },
  { hex: '58', chunk: 2 },
  { hex: '00', chunk: 2 },
  { hex: '8A', chunk: 2 },
  { hex: '01', chunk: 2 },
  { hex: '00', chunk: 2 },
  { hex: '42', chunk: 2 },
  { hex: '00', chunk: 3 },
  { hex: '00', chunk: 3 },
  { hex: '04', chunk: 3 },
  { hex: '43', chunk: 3 },
  { hex: '3A', chunk: 3, checksum: true },
];

export default function EcuInstrument() {
  const [stage, setStage] = useState(3);
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = true;
    let rafId = null;
    let phase = 0;

    const drawFrame = (t) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = wrap.clientWidth;
      const height = 166;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Hardware oscilloscope reticle grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 33) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
        ctx.stroke();
      }

      const drawTrace = (color, baseline, amp, freq, speed, harmonic) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.75;
        for (let x = 0; x <= width; x += 2) {
          const norm = x * freq - t * speed;
          const y =
            baseline +
            Math.sin(norm) * amp +
            Math.sin(norm * harmonic) * (amp * 0.28);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };

      drawTrace('#34D399', 44, 15, 0.045, 2.8, 2.3); // RPM
      drawTrace('#60A5FA', 92, 11, 0.025, 1.3, 1.5); // COOLANT
      drawTrace('#F59E0B', 136, 7, 0.06, 2.1, 3.0);  // VOLT

      ctx.restore();
    };

    const tick = () => {
      if (isVisible && !reducedMotion) {
        phase += 0.032;
        drawFrame(phase);
        rafId = requestAnimationFrame(tick);
      }
    };

    drawFrame(0.6);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !reducedMotion) {
          if (!rafId) rafId = requestAnimationFrame(tick);
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(wrap);

    const handleResize = () => drawFrame(phase);
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleReplay = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setStage(0);

    timersRef.current.push(
      setTimeout(() => setStage(1), 110),
      setTimeout(() => setStage(2), 300),
      setTimeout(() => setStage(3), 490)
    );
  };

  return (
    <div className="inst-hardware" data-testid="instrument-ecu">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ minWidth: 0 }}>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.05em', color: 'rgba(244, 243, 238, 0.72)' }}>
            ECU-16B · POSIX C++17 · 8 WORKER THREADS
          </div>
          <div className="mono" style={{ marginTop: 6, display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 10.5 }}>
            <span style={{ color: '#34D399' }}>● RPM 2,840</span>
            <span style={{ color: '#60A5FA' }}>● COOLANT 88°C</span>
            <span style={{ color: '#F59E0B' }}>● VOLT 13.8V</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          data-testid="ecu-replay"
          className="btn-tactile"
          style={{
            background: '#F4F3EE',
            color: '#131312',
            borderRadius: 999,
            padding: '7px 13px',
            fontSize: 11.5,
            fontWeight: 600,
          }}
        >
          <RotateCw size={12} aria-hidden="true" />
          <span>Replay Split Stream</span>
        </button>
      </div>

      <div className="ecu-canvas-wrap" ref={wrapRef}>
        <canvas ref={canvasRef} style={{ display: 'block' }} aria-label="3-channel vehicle telemetry oscilloscope" />
        <div
          className="mono"
          style={{
            position: 'absolute',
            top: 8,
            right: 10,
            fontSize: 10,
            color: 'rgba(244, 243, 238, 0.56)',
            background: 'rgba(10, 10, 9, 0.75)',
            padding: '2px 7px',
            borderRadius: 4,
          }}
        >
          CH1–CH3 · 60Hz SAMPLE
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.05em', color: 'rgba(244, 243, 238, 0.56)' }}>
            read_exact() · C1 [0..4] · C2 [5..10] · C3 [11..15]
          </span>

          <span
            data-testid="ecu-xor-badge"
            className="inst-pill"
            style={{
              background: stage === 3 ? 'rgba(16, 185, 129, 0.18)' : 'rgba(245, 158, 11, 0.16)',
              color: stage === 3 ? '#6EE7B7' : '#FCD34D',
              border: stage === 3
                ? '1px solid rgba(16, 185, 129, 0.42)'
                : '1px solid rgba(245, 158, 11, 0.36)',
            }}
          >
            {stage === 3 ? 'XOR 0x3A VERIFIED' : `BUFFERING CHUNK ${stage + 1}/3`}
          </span>
        </div>

        <div className="ecu-packet-grid" data-testid="ecu-packet-grid">
          {PACKET_BYTES.map((b, idx) => {
            const received = stage >= b.chunk;
            return (
              <div
                key={idx}
                className={`hex-cell ${received ? 'is-received' : ''} ${b.checksum ? 'is-checksum' : ''}`}
                title={`Byte ${idx} (Chunk C${b.chunk})`}
              >
                {b.hex}
              </div>
            );
          })}
        </div>

        <div
          className="mono"
          style={{
            marginTop: 9,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 8,
            fontSize: 10.5,
            color: 'rgba(244, 243, 238, 0.48)',
          }}
        >
          <span>htons/htonl 16B binary frame · 100-fd bounded queue</span>
          <span>50 clients · 50k pkts · TSan clean</span>
        </div>
      </div>
    </div>
  );
}
