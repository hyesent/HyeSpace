
import { useEffect, useState } from "react";

// ==================== HYESPACE LOADING SCREEN ====================

const LoadingScreen = ({ onComplete, duration = 4000 }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(
      () => setIsExiting(true),
      Math.max(0, duration - 500)
    );

    const doneTimer = setTimeout(
      () => onComplete?.(),
      duration
    );

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [duration, onComplete]);

  return (
    <div
      className={`hsl-overlay ${isExiting ? "hsl-exit" : ""}`}
      aria-hidden="true"
    >
      <style>{`
        .hsl-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 26px;
          overflow: hidden;

          background:
            radial-gradient(
              ellipse at 50% 42%,
              rgba(22, 78, 99, 0.35),
              transparent 60%
            ),
            #020617;

          opacity: 1;
          transition: opacity 0.5s ease;
        }

        .hsl-overlay.hsl-exit {
          opacity: 0;
          pointer-events: none;
        }

        /* ================= LOGO CONTAINER ================= */

        .hsl-svg-wrap {
          position: relative;
          transform-origin: center center;
          animation:
            hsl-shrink
            0.6s
            cubic-bezier(0.4, 0, 0.2, 1)
            3.25s
            forwards;
        }

        .hsl-svg {
          width: 168px;
          height: 168px;
          display: block;
          overflow: visible;
        }

        /* ================= CRYSTAL FORMATION ================= */

        .hsl-hex {
          stroke-dasharray: 1100;
          stroke-dashoffset: 1100;

          animation:
            hsl-draw
            1.1s
            cubic-bezier(0.65, 0, 0.35, 1)
            0.45s
            forwards;
        }

        .hsl-core {
          stroke-dasharray: 700;
          stroke-dashoffset: 700;

          animation:
            hsl-draw
            0.85s
            cubic-bezier(0.65, 0, 0.35, 1)
            1.35s
            forwards;
        }

        /* ================= CENTRAL POINT ================= */

        .hsl-point {
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;

          animation:
            hsl-point-activate
            0.65s
            cubic-bezier(0.2, 0.8, 0.2, 1)
            2.05s
            forwards;
        }

        .hsl-reflection {
          opacity: 0;
          animation:
            hsl-fade
            0.5s
            ease
            2.15s
            forwards;
        }

        /* ================= AMBIENT GLOW ================= */

        .hsl-glow {
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;

          animation:
            hsl-glow-breathe
            2s
            ease-in-out
            0.35s
            infinite;
        }

        /* ================= LIGHT SWEEP ================= */

        .hsl-sweep {
          fill: none;
          stroke: #FFFFFF;
          stroke-width: 5;
          stroke-linecap: round;
          stroke-linejoin: round;

          stroke-dasharray: 65 1035;
          stroke-dashoffset: 1100;

          opacity: 0;

          animation:
            hsl-sweep
            1.1s
            ease-in-out
            2.3s
            forwards;
        }

        /* ================= FLOATING PARTICLES ================= */

        .hsl-particles {
          position: absolute;
          inset: -35px;
          pointer-events: none;
        }

        .hsl-particle {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #67E8F9;
          opacity: 0;
          box-shadow: 0 0 9px rgba(103, 232, 249, 0.6);
        }

        .hsl-particle:nth-child(1) {
          left: 12%;
          top: 30%;
          animation: hsl-particle-float 2.2s ease-in-out 1.5s infinite;
        }

        .hsl-particle:nth-child(2) {
          right: 13%;
          top: 23%;
          animation: hsl-particle-float 2.5s ease-in-out 1.9s infinite;
        }

        .hsl-particle:nth-child(3) {
          right: 18%;
          bottom: 20%;
          animation: hsl-particle-float 2.4s ease-in-out 2.1s infinite;
        }

        /* ================= TEXT ENTRANCE ================= */

        .hsl-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          text-align: center;
          opacity: 0;
          transform: translateY(14px);

          animation:
            hsl-rise
            0.65s
            cubic-bezier(0.2, 0.7, 0.3, 1)
            2.55s
            forwards;
        }

        .hsl-title {
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: center;

          font-size: 2.4rem;
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -1px;

          color: #f1f5f9;

          background: linear-gradient(
            135deg,
            #f1f5f9,
            #94a3b8
          );

          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hsl-title-line {
          display: block;
          opacity: 0;
          transform: translateY(12px);
          animation: hsl-line-enter 0.55s ease forwards;
        }

        .hsl-title-line:first-child {
          animation-delay: 2.65s;
        }

        .hsl-title-line:last-child {
          animation-delay: 2.82s;
        }

        .hsl-subtitle {
          margin: 0;
          font-size: 1rem;
          line-height: 1.5;
          color: #94a3b8;
          max-width: 360px;

          opacity: 0;
          transform: translateY(8px);

          animation:
            hsl-subtitle-enter
            0.65s
            ease
            2.95s
            forwards;
        }

        /* ================= KEYFRAMES ================= */

        @keyframes hsl-draw {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes hsl-fade {
          to {
            opacity: 1;
          }
        }

        @keyframes hsl-point-activate {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }

          65% {
            opacity: 1;
            transform: scale(1.4);
          }

          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes hsl-glow-breathe {
          0% {
            opacity: 0;
            transform: scale(0.85);
          }

          30% {
            opacity: 1;
            transform: scale(1.05);
          }

          60% {
            opacity: 0.55;
            transform: scale(1.12);
          }

          100% {
            opacity: 0.85;
            transform: scale(0.95);
          }
        }

        @keyframes hsl-sweep {
          0% {
            opacity: 0;
            stroke-dashoffset: 1100;
          }

          15% {
            opacity: 0.9;
          }

          75% {
            opacity: 0.8;
          }

          100% {
            opacity: 0;
            stroke-dashoffset: 0;
          }
        }

        @keyframes hsl-particle-float {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.5);
          }

          35% {
            opacity: 0.8;
          }

          70% {
            opacity: 0.45;
            transform: translateY(-12px) scale(1);
          }

          100% {
            opacity: 0;
            transform: translateY(-20px) scale(0.5);
          }
        }

        @keyframes hsl-rise {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes hsl-line-enter {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes hsl-subtitle-enter {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes hsl-shrink {
          to {
            transform: translateY(-64px) scale(0.62);
          }
        }

        /* ================= MOBILE ================= */

        @media (max-width: 480px) {
          .hsl-svg {
            width: 132px;
            height: 132px;
          }

          .hsl-title {
            font-size: 1.9rem;
          }

          .hsl-subtitle {
            font-size: 0.9rem;
            max-width: 300px;
          }

          @keyframes hsl-shrink {
            to {
              transform: translateY(-52px) scale(0.6);
            }
          }
        }

        /* ================= REDUCED MOTION ================= */

        @media (prefers-reduced-motion: reduce) {
          .hsl-hex,
          .hsl-core {
            stroke-dashoffset: 0;
            animation: none;
          }

          .hsl-point,
          .hsl-reflection {
            opacity: 1;
            animation: none;
          }

          .hsl-glow {
            opacity: 0.7;
            animation: none;
          }

          .hsl-sweep,
          .hsl-particle {
            display: none;
            animation: none;
          }

          .hsl-svg-wrap {
            animation: none;
            transform: none;
          }

          .hsl-text,
          .hsl-title-line,
          .hsl-subtitle {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }
      `}</style>

      {/* ==================== LOGO ==================== */}

      <div className="hsl-svg-wrap">

        {/* Floating particles outside the SVG artwork */}
        <div className="hsl-particles">
          <span className="hsl-particle" />
          <span className="hsl-particle" />
          <span className="hsl-particle" />
        </div>

        <svg
          className="hsl-svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          role="img"
          aria-label="HyeSpace"
        >
          <defs>

            {/* ORIGINAL BACKGROUND GRADIENT */}

            <linearGradient
              id="originBg"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#020617" />
              <stop offset="50%" stopColor="#111827" />
              <stop offset="100%" stopColor="#164E63" />
            </linearGradient>

            {/* ORIGINAL CRYSTAL GRADIENT */}

            <linearGradient
              id="crystal"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="25%" stopColor="#DBEAFE" />
              <stop offset="60%" stopColor="#67E8F9" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>

            {/* ORIGINAL GLOW FILTER */}

            <filter id="softGlow">
              <feGaussianBlur stdDeviation="18" />
            </filter>

          </defs>

          {/* ORIGINAL BACKGROUND */}

          <rect
            width="512"
            height="512"
            rx="128"
            fill="url(#originBg)"
          />

          {/* ORIGINAL AMBIENT LIGHT */}

          <circle
            className="hsl-glow"
            cx="256"
            cy="256"
            r="150"
            fill="#22D3EE"
            opacity=".15"
            filter="url(#softGlow)"
          />

          {/* ORIGINAL OUTER CRYSTAL */}

          <path
            className="hsl-hex"
            d="
              M256 90
              L390 168
              L390 344
              L256 422
              L122 344
              L122 168
              Z
            "
            fill="none"
            stroke="url(#crystal)"
            strokeWidth="18"
            strokeLinejoin="round"
          />

          {/* LIGHT SWEEP - OVERLAY ONLY */}

          <path
            className="hsl-sweep"
            d="
              M256 90
              L390 168
              L390 344
              L256 422
              L122 344
              L122 168
              Z
            "
          />

          {/* ORIGINAL INNER CORE */}

          <path
            className="hsl-core"
            d="
              M190 175
              V337

              M322 175
              V337

              M190 256
              H322
            "
            stroke="url(#crystal)"
            strokeWidth="34"
            strokeLinecap="round"
          />

          {/* ORIGINAL CENTRAL POINT */}

          <circle
            className="hsl-point"
            cx="256"
            cy="256"
            r="22"
            fill="#FFFFFF"
          />

          {/* ORIGINAL REFLECTION */}

          <path
            className="hsl-reflection"
            d="
              M160 150
              L256 95
              L350 150
            "
            stroke="#FFFFFF"
            strokeOpacity=".35"
            strokeWidth="5"
            fill="none"
          />

        </svg>
      </div>

      {/* ==================== BRAND TEXT ==================== */}

      <div className="hsl-text">

        <h1 className="hsl-title">
          <span className="hsl-title-line">
            Your apps.
          </span>

          <span className="hsl-title-line">
            One space.
          </span>
        </h1>

        <p className="hsl-subtitle">
          Discover, download, and subscribe to apps from Hyesent.
          One account, all your apps.
        </p>

      </div>
    </div>
  );
};

export default LoadingScreen;
        
