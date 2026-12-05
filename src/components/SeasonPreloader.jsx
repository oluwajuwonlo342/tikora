import React, { useEffect, useState, useMemo } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

const DURATION_MS = 20000; // 20 seconds

// Active every year from December 1 through January 5 (Lagos time)
export const isFestiveSeason = () => {
  const lagosNow = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Africa/Lagos" })
  );
  const month = lagosNow.getMonth() + 1; // 1 = Jan, 12 = Dec
  const day = lagosNow.getDate();

  return (month === 12 && day >= 1) || (month === 1 && day <= 5);
};

const SeasonPreloader = ({ role = "user", userName = "", onComplete }) => {
  const active = isFestiveSeason();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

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

  useEffect(() => {
    // If festive period has ended, notify parent immediately and render nothing
    if (!active) {
      if (onComplete) onComplete();
      return;
    }

    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / DURATION_MS) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active]);

  // Vanish completely outside the festive period
  if (!active) return null;

  const triggerExit = () => {
    setExiting((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 650);
      return true;
    });
  };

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
  const secondsLeft = Math.max(
    0,
    Math.ceil(((100 - progress) / 100) * (DURATION_MS / 1000))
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
          max-width: 560px;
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

      <div className={`tk-snow-preloader ${exiting ? "exiting" : ""}`} role="status" aria-live="polite">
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
            <div className="tk-season-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="tk-season-timer">
            Entering dashboard in {secondsLeft}s...
          </div>
        </div>

        <button type="button" className="tk-season-skip" onClick={triggerExit}>
          Continue to Dashboard <ArrowRight size={14} />
        </button>
      </div>
    </>
  );
};

export default SeasonPreloader;
