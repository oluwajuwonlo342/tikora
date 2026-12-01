import React, { useEffect, useState } from 'react';
import { Ticket, QrCode, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

const DURATION_MS = 15000; // 15 seconds

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(1);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / DURATION_MS) * 100, 100);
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
  }, []);

  const triggerExit = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 850);
  };

  const stageLabels = {
    1: 'TUNING STAGE SPOTLIGHTS & VENUE ACOUSTICS...',
    2: 'MINTING HOLOGRAPHIC VIP PASS & QR MATRIX...',
    3: 'VERIFYING GATE ACCESS & DETACHING STUB...',
    4: 'DOORS OPEN — WELCOME TO TIKORA',
  };

  const isScanned = stage >= 3;
  const isTorn = progress >= 65;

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
          max-width: 440px;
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
          animation: tkFadeDown 0.8s ease forwards;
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

        <div className="tk-stage-content">
          <div className="tk-brand-pill">
            <Sparkles size={13} /> LIVE EXPERIENCES • INSTANT ACCESS
          </div>

          <h1 className="tk-logo-title">TIKORA</h1>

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
              <span>NO. TKR-2026-VIP</span>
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
        </div>

        <button type="button" className="tk-skip-btn" onClick={triggerExit}>
          Skip Intro <ArrowRight size={14} />
        </button>
      </div>
    </>
  );
};

export default Preloader;
