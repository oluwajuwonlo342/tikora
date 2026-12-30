import React, { useEffect, useRef, useState } from 'react';
import { Ticket, QrCode, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

const NORMAL_DURATION_MS = 4500; // Change to 15000 for 15 seconds
const NEW_YEAR_DURATION_MS = 5000; // 10 seconds

// Lagos time (WAT = UTC+1)
const NEW_YEAR_2027_MS = new Date('2027-01-01T00:00:00+01:00').getTime();
const END_OF_JAN_1_2027_MS = new Date('2027-01-02T00:00:00+01:00').getTime();

const getTimeLeft = () => {
  const diff = NEW_YEAR_2027_MS - Date.now();
  if (diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const pad = (n) => String(n).padStart(2, '0');

const NEW_YEAR_WISHES = [
  'Happy New Year 2027 from Tickora!',
  'Wishing you unforgettable events, joy & big wins in 2027!',
  'Thank you for celebrating with Tickora — cheers to 2027!',
];

// Fireworks Canvas animation (red, cyan, white & gold bursts)
const FireworksCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const palettes = [
      ['#ff2e63', '#ffffff', '#ff5a36'],
      ['#08f7fe', '#ffffff', '#ff2e63'],
      ['#ffd166', '#ff5a36', '#ffffff'],
      ['#00f5d4', '#ff4d6d', '#ffffff'],
    ];

    let particles = [];
    let animationId;

    const spawnBurst = (x, y) => {
      const palette = palettes[Math.floor(Math.random() * palettes.length)];
      const count = 80;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.6 + Math.random() * 5.4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          color: palette[Math.floor(Math.random() * palette.length)],
          size: 1.8 + Math.random() * 2.2,
          trail: [],
        });
      }
    };

    // Launch initial bursts right away
    spawnBurst(canvas.width * 0.5, canvas.height * 0.34);
    const t1 = setTimeout(() => spawnBurst(canvas.width * 0.25, canvas.height * 0.3), 220);
    const t2 = setTimeout(() => spawnBurst(canvas.width * 0.75, canvas.height * 0.32), 450);

    const burstInterval = setInterval(() => {
      spawnBurst(
        canvas.width * (0.14 + Math.random() * 0.72),
        canvas.height * (0.15 + Math.random() * 0.45)
      );
    }, 620);

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 10, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter((p) => p.alpha > 0.02);

      for (const p of particles) {
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.alpha -= p.decay;

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (const pt of p.trail) ctx.lineTo(pt.x, pt.y);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.alpha * 0.5);
          ctx.lineWidth = p.size * 0.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(burstInterval);
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 3,
      }}
    />
  );
};

const Preloader = ({ onComplete }) => {
  const [phase, setPhase] = useState(() => {
    const now = Date.now();
    if (now < NEW_YEAR_2027_MS) return 'countdown';
    if (now < END_OF_JAN_1_2027_MS) return 'newyear';
    return 'normal';
  });

  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(1);
  const [exiting, setExiting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [wishIndex, setWishIndex] = useState(0);

  const triggerExit = () => {
    setExiting((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 850);
      return true;
    });
  };

  // PHASE 1: Live countdown to Jan 1, 2027 12:00 AM (WAT)
  useEffect(() => {
    if (phase !== 'countdown') return;

    const interval = setInterval(() => {
      const updated = getTimeLeft();
      setTimeLeft(updated);
      if (updated.total <= 0) {
        clearInterval(interval);
        setProgress(0);
        setPhase('newyear');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [phase]);

  // PHASE 2: Happy New Year 2027 fireworks & wishes for 10 seconds
  useEffect(() => {
    if (phase !== 'newyear') return;

    const wishInterval = setInterval(() => {
      setWishIndex((prev) => (prev + 1) % NEW_YEAR_WISHES.length);
    }, 3300);

    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / NEW_YEAR_DURATION_MS) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      clearInterval(wishInterval);
      cancelAnimationFrame(frameId);
    };
  }, [phase]);

  // PHASE 3: Normal VIP Pass Preloader (after Jan 1, 2027)
  useEffect(() => {
    if (phase !== 'normal') return;

    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / NORMAL_DURATION_MS) * 100, 100);
      setProgress(pct);

      if (pct < 24) setStage(1);
      else if (pct < 52) setStage(2);
      else if (pct < 78) setStage(3);
      else setStage(4);

      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [phase]);

  const stageLabels = {
    1: 'TUNING STAGE SPOTLIGHTS & VENUE ACOUSTICS...',
    2: 'MINTING HOLOGRAPHIC VIP PASS & QR MATRIX...',
    3: 'VERIFYING GATE ACCESS & DETACHING STUB...',
    4: 'DOORS OPEN — WELCOME TO TIKORA',
  };

  const isScanned = stage >= 3;
  const isTorn = progress >= 65;
  const secondsLeft = Math.max(
    0,
    Math.ceil(((100 - progress) / 100) * (NEW_YEAR_DURATION_MS / 1000))
  );

  return (
    <>
      <style>{`
        .tk-preloader {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: #070709;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          font-family: 'Space Grotesk', system-ui, -apple-system, sans-serif;
          user-select: none;
        }

        /* Curtain Reveal Panels */
        .tk-curtain-left,
        .tk-curtain-right {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 50.5%;
          background: radial-gradient(circle at center, #141118 0%, #070709 100%);
          z-index: 1;
          transition: transform 0.85s cubic-bezier(0.77, 0, 0.175, 1);
        }
        .tk-curtain-left { left: 0; border-right: 1px solid rgba(255, 90, 54, 0.15); }
        .tk-curtain-right { right: 0; border-left: 1px solid rgba(255, 90, 54, 0.15); }

        .tk-preloader.exiting .tk-curtain-left { transform: translateX(-100%); }
        .tk-preloader.exiting .tk-curtain-right { transform: translateX(100%); }
        .tk-preloader.exiting .tk-stage-content {
          opacity: 0;
          transform: scale(0.95);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        /* Animated Perspective Grid Floor */
        .tk-grid-bg {
          position: absolute;
          inset: -20%;
          background-image:
            linear-gradient(rgba(255, 90, 54, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 90, 54, 0.08) 1px, transparent 1px);
          background-size: 48px 48px;
          transform: perspective(600px) rotateX(55deg) translateY(15%);
          animation: tkGridMove 8s linear infinite;
          z-index: 2;
          pointer-events: none;
          mask-image: radial-gradient(circle at center, black 25%, transparent 75%);
        }

        @keyframes tkGridMove {
          0% { background-position: 0 0; }
          100% { background-position: 0 48px; }
        }

        /* Volumetric Sweeping Spotlights */
        .tk-spotlight {
          position: absolute;
          top: -25%;
          width: 45vw;
          height: 120vh;
          background: conic-gradient(from 170deg at 50% 0%, transparent 0deg, rgba(255, 90, 54, 0.16) 15deg, transparent 30deg);
          transform-origin: 50% 0%;
          pointer-events: none;
          z-index: 2;
          filter: blur(8px);
        }
        .tk-spotlight.left {
          left: 10%;
          animation: tkSweepLeft 6s ease-in-out infinite alternate;
        }
        .tk-spotlight.right {
          right: 10%;
          background: conic-gradient(from 170deg at 50% 0%, transparent 0deg, rgba(255, 170, 54, 0.12) 15deg, transparent 30deg);
          animation: tkSweepRight 7s ease-in-out infinite alternate;
        }

        @keyframes tkSweepLeft {
          0% { transform: rotate(-22deg); }
          100% { transform: rotate(18deg); }
        }
        @keyframes tkSweepRight {
          0% { transform: rotate(22deg); }
          100% { transform: rotate(-18deg); }
        }

        /* Main Center Stage */
        .tk-stage-content {
          position: relative;
          z-index: 5;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 560px;
          padding: 0 20px;
          text-align: center;
        }

        /* Brand Header */
        .tk-brand-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255, 90, 54, 0.12);
          border: 1px solid rgba(255, 90, 54, 0.35);
          color: #ff7b5e;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 14px;
        }

        .tk-logo-title {
          font-size: clamp(36px, 7vw, 52px);
          font-weight: 800;
          letter-spacing: 6px;
          margin: 0 0 28px;
          background: linear-gradient(135deg, #ffffff 30%, #ff5a36 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 10px 30px rgba(255, 90, 54, 0.25);
        }

        /* New Year 2027 Countdown & Wishes */
        .tk-ny-title {
          font-size: clamp(34px, 7vw, 56px);
          font-weight: 900;
          margin: 0 0 12px;
          line-height: 1.08;
          background: linear-gradient(90deg, #ff5a36, #ffd166, #08f7fe, #ff2e63);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: tkGlowPulse 1.8s ease-in-out infinite;
        }

        @keyframes tkGlowPulse {
          0%, 100% { filter: drop-shadow(0 0 12px rgba(255, 90, 54, 0.45)); }
          50% { filter: drop-shadow(0 0 24px rgba(8, 247, 254, 0.55)); }
        }

        @keyframes tkPopIn {
          0% { opacity: 0; transform: scale(0.86) translateY(14px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }

        .tk-ny-grid {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin: 12px 0 28px;
        }

        .tk-ny-box {
          min-width: 74px;
          padding: 14px 12px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 90, 54, 0.42);
          backdrop-filter: blur(8px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
        }

        .tk-ny-num {
          display: block;
          font-size: 32px;
          font-weight: 800;
          line-height: 1;
          color: #ffffff;
        }

        .tk-ny-label {
          display: block;
          margin-top: 6px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #ff8a70;
        }

        /* 3D Holographic Ticket Card */
        .tk-ticket-wrapper {
          width: 100%;
          max-width: 330px;
          perspective: 1000px;
          margin-bottom: 32px;
          opacity: 0;
          transform: translateY(30px) scale(0.92);
          transition: all 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .tk-ticket-wrapper.visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .tk-ticket-body {
          position: relative;
          background: linear-gradient(145deg, #17171f 0%, #0f0f14 100%);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-bottom: 2px dashed rgba(255, 90, 54, 0.5);
          border-radius: 20px 20px 10px 10px;
          padding: 22px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(255, 90, 54, 0.15);
          overflow: hidden;
          animation: tkTicketFloat 4s ease-in-out infinite;
        }

        /* Holographic Foil Sheen */
        .tk-ticket-body::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -60%;
          width: 220%;
          height: 200%;
          background: linear-gradient(
            115deg,
            transparent 35%,
            rgba(255, 255, 255, 0.08) 48%,
            rgba(255, 90, 54, 0.18) 52%,
            transparent 65%
          );
          animation: tkHoloSweep 3.5s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes tkHoloSweep {
          0% { transform: translateX(-35%) rotate(10deg); }
          100% { transform: translateX(35%) rotate(10deg); }
        }

        @keyframes tkTicketFloat {
          0%, 100% { transform: rotateY(-4deg) rotateX(3deg) translateY(0px); }
          50% { transform: rotateY(4deg) rotateX(-2deg) translateY(-6px); }
        }

        .tk-ticket-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .tk-vip-badge {
          background: #ff5a36;
          color: #fff;
          font-size: 11px;
          font-weight: 800;
          padding: 4px 10px;
          border-radius: 6px;
          letter-spacing: 1.5px;
        }

        .tk-ticket-meta {
          text-align: left;
          margin-bottom: 18px;
        }
        .tk-ticket-meta h4 {
          margin: 0 0 4px;
          font-size: 18px;
          color: #fff;
          letter-spacing: 0.5px;
        }
        .tk-ticket-meta p {
          margin: 0;
          font-size: 12px;
          color: #9ca3af;
        }

        /* QR Scanner Box */
        .tk-qr-box {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 12px 14px;
          overflow: hidden;
        }

        .tk-laser-line {
          position: absolute;
          left: 0;
          right: 0;
          height: 2px;
          background: #00f59b;
          box-shadow: 0 0 12px #00f59b, 0 0 24px #00f59b;
          animation: tkLaserScan 1.6s ease-in-out infinite alternate;
        }

        @keyframes tkLaserScan {
          0% { top: 8%; opacity: 0.4; }
          100% { top: 90%; opacity: 1; }
        }

        /* Tear-Off Stub */
        .tk-ticket-stub {
          position: relative;
          background: linear-gradient(145deg, #14141c 0%, #0b0b10 100%);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-top: none;
          border-radius: 10px 10px 20px 20px;
          padding: 12px 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: monospace;
          font-size: 12px;
          color: #a1a1aa;
          transform-origin: left center;
          transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.8s ease;
        }

        /* Side Perforation Notches */
        .tk-ticket-stub::before,
        .tk-ticket-stub::after {
          content: '';
          position: absolute;
          top: -8px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #070709;
        }
        .tk-ticket-stub::before { left: -9px; }
        .tk-ticket-stub::after { right: -9px; }

        .tk-ticket-stub.torn {
          transform: translateY(14px) rotate(4deg);
          border-color: rgba(0, 245, 155, 0.4);
          color: #00f59b;
        }

        /* Equalizer + Progress Bar */
        .tk-equalizer {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 4px;
          height: 22px;
          margin-bottom: 12px;
        }
        .tk-eq-bar {
          width: 4px;
          background: #ff5a36;
          border-radius: 4px;
          animation: tkEqualize 0.8s ease-in-out infinite alternate;
        }

        @keyframes tkEqualize {
          0% { height: 5px; opacity: 0.4; }
          100% { height: 22px; opacity: 1; }
        }

        .tk-status-text {
          font-size: 11px;
          letter-spacing: 1.8px;
          color: #d1d5db;
          margin-bottom: 12px;
          min-height: 16px;
          font-weight: 600;
        }

        .tk-progress-track {
          width: 100%;
          max-width: 360px;
          height: 5px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 999px;
          overflow: hidden;
          margin-bottom: 8px;
        }

        .tk-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #ff5a36 0%, #ff9a36 50%, #00f59b 100%);
          border-radius: 999px;
          transition: width 0.1s linear;
        }

        .tk-progress-meta {
          width: 100%;
          max-width: 360px;
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          color: #6b7280;
          font-family: monospace;
        }

        /* Skip Button */
        .tk-skip-btn {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 10;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #d1d5db;
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          backdrop-filter: blur(8px);
          transition: all 0.2s ease;
        }
        .tk-skip-btn:hover {
          background: rgba(255, 90, 54, 0.2);
          border-color: #ff5a36;
          color: #ffffff;
        }
      `}</style>

      <div className={`tk-preloader ${exiting ? 'exiting' : ''}`} role="status" aria-live="polite">
        <div className="tk-curtain-left" />
        <div className="tk-curtain-right" />
        <div className="tk-grid-bg" />
        <div className="tk-spotlight left" />
        <div className="tk-spotlight right" />

        {/* PHASE 2: FIREWORKS CANVAS */}
        {phase === 'newyear' && <FireworksCanvas />}

        <div className="tk-stage-content">
          {/* PHASE 1: COUNTDOWN TO 2027 */}
          {phase === 'countdown' && (
            <div style={{ animation: 'tkPopIn 0.5s ease' }}>
              <div className="tk-brand-pill">
                <Sparkles size={13} /> TICKORA • COUNTDOWN TO 2027
              </div>

              <h1 className="tk-ny-title">2027 is Almost Here</h1>

              <p style={{ color: '#cbd5e1', fontSize: '15px', margin: '0 0 18px' }}>
                Counting down to 2027 (WAT) with TICKORA. A very big thank you to everyone that supported us this year 
              </p>

              <div className="tk-ny-grid">
                <div className="tk-ny-box">
                  <span className="tk-ny-num">{pad(timeLeft.days)}</span>
                  <span className="tk-ny-label">Days</span>
                </div>
                <div className="tk-ny-box">
                  <span className="tk-ny-num">{pad(timeLeft.hours)}</span>
                  <span className="tk-ny-label">Hours</span>
                </div>
                <div className="tk-ny-box">
                  <span className="tk-ny-num">{pad(timeLeft.minutes)}</span>
                  <span className="tk-ny-label">Mins</span>
                </div>
                <div className="tk-ny-box">
                  <span className="tk-ny-num">{pad(timeLeft.seconds)}</span>
                  <span className="tk-ny-label">Secs</span>
                </div>
              </div>

              <button
                type="button"
                onClick={triggerExit}
                style={{
                  background: '#ff5a36',
                  color: '#ffffff',
                  border: 'none',
                  padding: '12px 26px',
                  borderRadius: '999px',
                  fontSize: '14px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 25px rgba(255, 90, 54, 0.45)',
                }}
              >
                Enter Tickora <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* PHASE 2: HAPPY NEW YEAR 2027 WISHES (10 SECONDS) */}
          {phase === 'newyear' && (
            <div style={{ animation: 'tkPopIn 0.6s ease', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="tk-brand-pill">
                <Sparkles size={13} /> WELCOME 2027 • CELEBRATION
              </div>

              <h1 className="tk-ny-title">Happy New Year 2027!</h1>

              <p
                key={wishIndex}
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#f8fafc',
                  margin: '0 0 26px',
                  animation: 'tkPopIn 0.45s ease',
                }}
              >
                {NEW_YEAR_WISHES[wishIndex]}
              </p>

              <div className="tk-progress-track">
                <div className="tk-progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <div className="tk-progress-meta">
                <span>TICKORA 2027</span>
                <span>{secondsLeft}s</span>
              </div>
            </div>
          )}

          {/* PHASE 3: NORMAL 3D VIP PASS PRELOADER (AFTER JAN 1, 2027) */}
          {phase === 'normal' && (
            <>
              <div className="tk-brand-pill">
                <Sparkles size={13} /> LIVE EXPERIENCES • INSTANT ACCESS
              </div>

              <h1 className="tk-logo-title">TICKORA</h1>

              {/* 3D Holographic VIP Pass */}
              <div className={`tk-ticket-wrapper ${progress >= 15 ? 'visible' : ''}`}>
                <div className="tk-ticket-body">
                  <div className="tk-ticket-top">
                    <span className="tk-vip-badge">ALL-ACCESS VIP</span>
                    <Ticket size={20} color="#ff5a36" />
                  </div>

                  <div className="tk-ticket-meta">
                    <h4>UNFORGETTABLE NIGHTS</h4>
                    <p>CONCERTS • TECH • CAMPUS • NIGHTLIFE</p>
                  </div>

                  <div className="tk-qr-box">
                    {isScanned && !isTorn && <div className="tk-laser-line" />}
                    <div style={{ textAlign: 'left' }}>
                      <span style={{ display: 'block', fontSize: '10px', color: '#9ca3af', letterSpacing: '1px' }}>
                        GATE STATUS
                      </span>
                      <strong
                        style={{
                          fontSize: '13px',
                          color: isTorn ? '#00f59b' : isScanned ? '#ff9a36' : '#ffffff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                        }}
                      >
                        {isTorn ? (
                          <>
                            <CheckCircle2 size={14} /> VERIFIED & READY
                          </>
                        ) : isScanned ? (
                          'SCANNING QR PASS...'
                        ) : (
                          'ISSUING SMART TICKET'
                        )}
                      </strong>
                    </div>
                    <QrCode size={42} color={isTorn ? '#00f59b' : '#ffffff'} />
                  </div>
                </div>

                {/* Perforated Tear-Off Stub */}
                <div className={`tk-ticket-stub ${isTorn ? 'torn' : ''}`}>
                  <span>NO. TKR-2027-VIP</span>
                  <span>{isTorn ? 'ADMIT ONE ✓' : 'TEAR HERE'}</span>
                </div>
              </div>

              {/* Live Concert Equalizer Bars */}
              <div className="tk-equalizer" aria-hidden="true">
                {[0.1, 0.35, 0.2, 0.5, 0.15, 0.4, 0.25, 0.45, 0.3].map((delay, i) => (
                  <span
                    key={i}
                    className="tk-eq-bar"
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </div>

              <div className="tk-status-text">{stageLabels[stage]}</div>

              <div className="tk-progress-track">
                <div className="tk-progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <div className="tk-progress-meta">
                <span>STAGE {stage}/4</span>
                <span>{Math.round(progress)}%</span>
              </div>
            </>
          )}
        </div>

        <button type="button" className="tk-skip-btn" onClick={triggerExit}>
          Skip Intro <ArrowRight size={14} />
        </button>
      </div>
    </>
  );
};

export default Preloader;
