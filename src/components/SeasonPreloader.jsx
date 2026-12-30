import React, { useEffect, useRef, useState, useMemo } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

const NORMAL_DURATION_MS = 1000;
const NEW_YEAR_DURATION_MS = 5000; // 10 seconds

// Lagos time (WAT = UTC+1)
const NEW_YEAR_2027_MS = new Date("2027-01-01T00:00:00+01:00").getTime();
const END_OF_JAN_1_2027_MS = new Date("2027-01-02T00:00:00+01:00").getTime();

// Active every year from December 1 through January 5 (Lagos time)
export const isFestiveSeason = () => {
  const lagosNow = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Africa/Lagos" })
  );
  const month = lagosNow.getMonth() + 1; // 1 = Jan, 12 = Dec
  const day = lagosNow.getDate();

  return (month === 12 && day >= 1) || (month === 1 && day <= 5);
};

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

const pad = (n) => String(n).padStart(2, "0");

// Fireworks Canvas animation (red, cyan, white & gold bursts)
const FireworksCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const palettes = [
      ["#ff2e63", "#ffffff", "#ff5a36"],
      ["#08f7fe", "#ffffff", "#ff2e63"],
      ["#ffd166", "#ff5a36", "#ffffff"],
      ["#00f5d4", "#ff4d6d", "#ffffff"],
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

    // Immediate celebratory bursts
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
      ctx.fillStyle = "rgba(5, 5, 10, 0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter((p) => p.alpha > 0.02);

      for (const p of particles) {
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04; // subtle gravity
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
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
};

const NEW_YEAR_WISHES = [
  "Happy New Year 2027 from Tickora!",
  "Wishing you unforgettable events, joy & big wins in 2027!",
  "Thank you for celebrating with Tickora — cheers to 2027!",
];

const SeasonPreloader = ({ role = "user", userName = "", onComplete }) => {
  const active = isFestiveSeason();

  const [phase, setPhase] = useState(() => {
    const now = Date.now();
    if (now < NEW_YEAR_2027_MS) return "countdown";
    if (now < END_OF_JAN_1_2027_MS) return "newyear";
    return "normal";
  });

  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [wishIndex, setWishIndex] = useState(0);

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 45 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: 6 + Math.random() * 12,
        duration: 4 + Math.random() * 6,
        delay: -(Math.random() * 6),
        opacity: 0.4 + Math.random() * 0.6,
      })),
    []
  );

  const triggerExit = () => {
    setExiting((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 650);
      return true;
    });
  };

  // Outside festive season -> exit immediately
  useEffect(() => {
    if (!active) {
      if (onComplete) onComplete();
    }
  }, [active, onComplete]);

  // Phase 1: Live countdown to Jan 1, 2027 12:00 AM (WAT)
  useEffect(() => {
    if (!active || phase !== "countdown") return;

    const interval = setInterval(() => {
      const updated = getTimeLeft();
      setTimeLeft(updated);
      if (updated.total <= 0) {
        clearInterval(interval);
        setProgress(0);
        setPhase("newyear");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [active, phase]);

  // Phase 2: Happy New Year 2027 fireworks & rotating wishes for 10 seconds
  useEffect(() => {
    if (!active || phase !== "newyear") return;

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
  }, [active, phase]);

  // Phase 3: Normal festive preloader after Jan 1, 2027
  useEffect(() => {
    if (!active || phase !== "normal") return;

    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / NORMAL_DURATION_MS) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, phase]);

  if (!active) return null;

  const roleConfig = {
    organizer: {
      badge: "ORGANIZER PORTAL • DETTY DECEMBER & HOLIDAYS",
      subtitle:
        "Wishing you sold-out venues, joyful crowds, and record ticket sales this festive season!",
    },
    admin: {
      badge: "ADMIN COMMAND CENTER • HOLIDAY EDITION",
      subtitle:
        "Season's Greetings! Keeping Tikora running smoothly through every celebration and event.",
    },
    user: {
      badge: "TIKORA HOLIDAY WISHES",
      subtitle:
        "Wishing you joy, unforgettable concerts, and magical moments all season long!",
    },
  };

  const current = roleConfig[role] || roleConfig.user;
  const firstName = userName ? userName.split(" ")[0] : "";

  const activeDuration =
    phase === "newyear" ? NEW_YEAR_DURATION_MS : NORMAL_DURATION_MS;
  const secondsLeft = Math.max(
    0,
    Math.ceil(((100 - progress) / 100) * (activeDuration / 1000))
  );

  return (
    <>
      <style>{`
        .tk-snow-preloader {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: radial-gradient(circle at 50% 25%, #16233b 0%, #0b1120 65%, #060913 100%);
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          font-family: 'Space Grotesk', system-ui, -apple-system, sans-serif;
          user-select: none;
          transition: opacity 0.65s ease, transform 0.65s ease;
        }

        .tk-snow-preloader.ny-bg {
          background: radial-gradient(circle at 50% 35%, #13111c 0%, #05050a 75%);
        }

        .tk-snow-preloader.exiting {
          opacity: 0;
          transform: scale(1.03);
          pointer-events: none;
        }

        .tk-snowflake {
          position: absolute;
          top: -24px;
          color: #ffffff;
          pointer-events: none;
          animation: tkSnowFall linear infinite;
          filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.75));
        }

        @keyframes tkSnowFall {
          0% { transform: translateY(-20px) translateX(0px) rotate(0deg); }
          50% { transform: translateY(50vh) translateX(18px) rotate(180deg); }
          100% { transform: translateY(105vh) translateX(-12px) rotate(360deg); }
        }

        .tk-snow-ground {
          position: absolute;
          bottom: -45px;
          left: -10%;
          right: -10%;
          height: 150px;
          background: linear-gradient(180deg, #f8fafc 0%, #cbd5e1 100%);
          border-radius: 50% 50% 0 0;
          box-shadow: 0 -10px 40px rgba(255, 255, 255, 0.25);
          z-index: 2;
        }

        .tk-season-content {
          position: relative;
          z-index: 5;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 600px;
          padding: 0 20px 40px;
        }

        .tk-season-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 15px;
          border-radius: 999px;
          background: rgba(255, 90, 54, 0.16);
          border: 1px solid rgba(255, 90, 54, 0.45);
          color: #ff8a70;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.8px;
          margin-bottom: 14px;
        }

        .tk-season-title {
          font-size: clamp(32px, 6vw, 48px);
          font-weight: 800;
          margin: 0 0 10px;
          line-height: 1.12;
          background: linear-gradient(135deg, #ffffff 25%, #fde047 65%, #ff5a36 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
        }

        .tk-ny-title {
          font-size: clamp(34px, 7vw, 58px);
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
          margin: 6px 0 28px;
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

        .tk-season-sub {
          font-size: 15px;
          line-height: 1.6;
          color: #cbd5e1;
          margin: 0 0 26px;
          max-width: 440px;
        }

        .tk-snowmen-trio {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: clamp(12px, 3vw, 26px);
          margin-bottom: 24px;
        }

        .tk-snowman {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          transform-origin: bottom center;
        }

        .tk-snowman.left {
          transform: scale(0.84);
          animation: tkSnowmanSwayLeft 2.4s ease-in-out infinite alternate;
        }

        .tk-snowman.center {
          transform: scale(1.06);
          z-index: 2;
          animation: tkSnowmanBounce 2s ease-in-out infinite alternate;
        }

        .tk-snowman.right {
          transform: scale(0.84);
          animation: tkSnowmanSwayRight 2.6s ease-in-out infinite alternate;
        }

        @keyframes tkSnowmanSwayLeft {
          0% { transform: scale(0.84) rotate(-5deg); }
          100% { transform: scale(0.84) rotate(5deg); }
        }

        @keyframes tkSnowmanBounce {
          0% { transform: scale(1.06) translateY(0px) rotate(-2deg); }
          100% { transform: scale(1.08) translateY(-8px) rotate(2deg); }
        }

        @keyframes tkSnowmanSwayRight {
          0% { transform: scale(0.84) rotate(5deg); }
          100% { transform: scale(0.84) rotate(-5deg); }
        }

        .tk-hat-top {
          width: 30px;
          height: 22px;
          background: #1e293b;
          border-radius: 5px 5px 0 0;
          position: relative;
          z-index: 3;
          border-bottom: 4px solid #ff5a36;
        }
        .tk-hat-top.santa {
          background: #ef4444;
          border-radius: 16px 16px 2px 2px;
          border-bottom: 5px solid #ffffff;
        }
        .tk-hat-brim {
          width: 44px;
          height: 6px;
          background: #0f172a;
          border-radius: 999px;
          margin-bottom: -4px;
          z-index: 3;
        }

        .tk-snow-head {
          width: 44px;
          height: 44px;
          background: radial-gradient(circle at 35% 30%, #ffffff, #e2e8f0);
          border-radius: 50%;
          position: relative;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
          z-index: 2;
        }

        .tk-eye {
          position: absolute;
          top: 15px;
          width: 5px;
          height: 5px;
          background: #0f172a;
          border-radius: 50%;
        }
        .tk-eye.l { left: 13px; }
        .tk-eye.r { right: 13px; }

        .tk-carrot {
          position: absolute;
          top: 21px;
          left: 21px;
          width: 0;
          height: 0;
          border-top: 3px solid transparent;
          border-bottom: 3px solid transparent;
          border-left: 13px solid #ff5a36;
        }

        .tk-smile {
          position: absolute;
          bottom: 9px;
          left: 14px;
          width: 16px;
          height: 6px;
          border-bottom: 2px dotted #0f172a;
          border-radius: 50%;
        }

        .tk-scarf {
          width: 40px;
          height: 9px;
          background: #ff5a36;
          border-radius: 999px;
          margin-top: -5px;
          z-index: 3;
          position: relative;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
        }
        .tk-scarf.blue { background: #38bdf8; }
        .tk-scarf.gold { background: #facc15; }

        .tk-scarf-tail {
          position: absolute;
          right: 6px;
          top: 6px;
          width: 8px;
          height: 20px;
          background: inherit;
          border-radius: 4px;
          transform: rotate(-12deg);
        }

        .tk-snow-body {
          width: 66px;
          height: 64px;
          background: radial-gradient(circle at 35% 30%, #ffffff, #cbd5e1);
          border-radius: 50%;
          margin-top: -6px;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 7px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }

        .tk-button {
          width: 6px;
          height: 6px;
          background: #1e293b;
          border-radius: 50%;
        }

        .tk-arm {
          position: absolute;
          top: 18px;
          width: 28px;
          height: 3px;
          background: #78350f;
          border-radius: 3px;
        }
        .tk-arm.l {
          left: -22px;
          transform-origin: right center;
          animation: tkWaveLeft 1.1s ease-in-out infinite alternate;
        }
        .tk-arm.r {
          right: -22px;
          transform-origin: left center;
          animation: tkWaveRight 1.1s ease-in-out infinite alternate;
        }

        @keyframes tkWaveLeft {
          0% { transform: rotate(25deg); }
          100% { transform: rotate(-20deg); }
        }
        @keyframes tkWaveRight {
          0% { transform: rotate(-25deg); }
          100% { transform: rotate(20deg); }
        }

        .tk-season-progress {
          width: 100%;
          max-width: 300px;
          height: 5px;
          background: rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          overflow: hidden;
        }
        .tk-season-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #38bdf8 0%, #ffffff 50%, #ff5a36 100%);
          border-radius: 999px;
          transition: width 0.1s linear;
        }

        .tk-season-timer {
          margin-top: 8px;
          font-size: 11px;
          font-family: monospace;
          color: #94a3b8;
        }

        .tk-season-skip {
          position: fixed;
          top: 22px;
          right: 22px;
          z-index: 10;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #ffffff;
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          backdrop-filter: blur(8px);
        }
        .tk-season-skip:hover {
          background: #ff5a36;
          border-color: #ff5a36;
        }
      `}</style>

      <div
        className={`tk-snow-preloader ${phase !== "normal" ? "ny-bg" : ""} ${
          exiting ? "exiting" : ""
        }`}
        role="status"
        aria-live="polite"
      >
        {/* PHASE 1: COUNTDOWN TO 2027 */}
        {phase === "countdown" && (
          <>
            <div className="tk-season-content" style={{ animation: "tkPopIn 0.5s ease" }}>
              <div className="tk-season-badge">
                <Sparkles size={13} /> TICKORA • COUNTDOWN TO 2027
              </div>

              <h1 className="tk-ny-title">
                2027 is Almost Here{firstName ? `, ${firstName}` : ""}!
              </h1>

              <p className="tk-season-sub">
                Counting down to 2027 with Tickora. A very big thank you to everyone that support us this year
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
                  background: "#ff5a36",
                  color: "#ffffff",
                  border: "none",
                  padding: "12px 26px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 8px 25px rgba(255, 90, 54, 0.45)",
                }}
              >
                Enter Tickora <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}

        {/* PHASE 2: HAPPY NEW YEAR 2027 FIREWORKS (10 SECONDS) */}
        {phase === "newyear" && (
          <>
            <FireworksCanvas />
            <div className="tk-season-content" style={{ animation: "tkPopIn 0.6s ease" }}>
              <div className="tk-season-badge">
                <Sparkles size={13} /> WELCOME 2027 • CELEBRATION
              </div>

              <h1 className="tk-ny-title">
                Happy New Year 2027{firstName ? `, ${firstName}` : ""}!
              </h1>

              <p
                key={wishIndex}
                className="tk-season-sub"
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#f8fafc",
                  animation: "tkPopIn 0.45s ease",
                }}
              >
                {NEW_YEAR_WISHES[wishIndex]}
              </p>

              <div className="tk-season-progress">
                <div
                  className="tk-season-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="tk-season-timer">
                Entering Tickora in {secondsLeft}s...
              </div>
            </div>
          </>
        )}

        {/* PHASE 3: NORMAL FESTIVE PRELOADER (AFTER JAN 1, 2027) */}
        {phase === "normal" && (
          <>
            {snowflakes.map((flake) => (
              <span
                key={flake.id}
                className="tk-snowflake"
                aria-hidden="true"
                style={{
                  left: flake.left,
                  fontSize: `${flake.size}px`,
                  opacity: flake.opacity,
                  animationDuration: `${flake.duration}s`,
                  animationDelay: `${flake.delay}s`,
                }}
              >
                ❄
              </span>
            ))}

            <div className="tk-snow-ground" aria-hidden="true" />

            <div className="tk-season-content">
              <div className="tk-season-badge">
                <Sparkles size={13} /> {current.badge}
              </div>

              <h1 className="tk-season-title">
                Season’s Greetings{firstName ? `, ${firstName}` : ""}! ❄️
              </h1>

              <p className="tk-season-sub">{current.subtitle}</p>

              <div className="tk-snowmen-trio" aria-hidden="true">
                <div className="tk-snowman left">
                  <div className="tk-hat-top" />
                  <div className="tk-hat-brim" />
                  <div className="tk-snow-head">
                    <span className="tk-eye l" />
                    <span className="tk-eye r" />
                    <span className="tk-carrot" />
                    <span className="tk-smile" />
                  </div>
                  <div className="tk-scarf blue">
                    <span className="tk-scarf-tail" />
                  </div>
                  <div className="tk-snow-body">
                    <span className="tk-arm l" />
                    <span className="tk-arm r" />
                    <span className="tk-button" />
                    <span className="tk-button" />
                  </div>
                </div>

                <div className="tk-snowman center">
                  <div className="tk-hat-top santa" />
                  <div className="tk-snow-head">
                    <span className="tk-eye l" />
                    <span className="tk-eye r" />
                    <span className="tk-carrot" />
                    <span className="tk-smile" />
                  </div>
                  <div className="tk-scarf">
                    <span className="tk-scarf-tail" />
                  </div>
                  <div className="tk-snow-body">
                    <span className="tk-arm l" />
                    <span className="tk-arm r" />
                    <span className="tk-button" />
                    <span className="tk-button" />
                    <span className="tk-button" />
                  </div>
                </div>

                <div className="tk-snowman right">
                  <div className="tk-hat-top" />
                  <div className="tk-hat-brim" />
                  <div className="tk-snow-head">
                    <span className="tk-eye l" />
                    <span className="tk-eye r" />
                    <span className="tk-carrot" />
                    <span className="tk-smile" />
                  </div>
                  <div className="tk-scarf gold">
                    <span className="tk-scarf-tail" />
                  </div>
                  <div className="tk-snow-body">
                    <span className="tk-arm l" />
                    <span className="tk-arm r" />
                    <span className="tk-button" />
                    <span className="tk-button" />
                  </div>
                </div>
              </div>

              <div className="tk-season-progress">
                <div
                  className="tk-season-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="tk-season-timer">
                Entering dashboard in {secondsLeft}s...
              </div>
            </div>
          </>
        )}

        <button type="button" className="tk-season-skip" onClick={triggerExit}>
          Continue to Dashboard <ArrowRight size={14} />
        </button>
      </div>
    </>
  );
};

export default SeasonPreloader;
