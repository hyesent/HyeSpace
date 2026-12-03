
import { useEffect, useState } from "react";

// ==================== LOADING SCREEN ====================

const LoadingScreen = ({ onComplete, duration = 3400 }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(
      () => setIsExiting(true),
      duration - 500
    );

    const doneTimer = setTimeout(
      () => onComplete && onComplete(),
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

        .hsl-svg-wrap {
          transform-origin: center center;
          animation:
            hsl-shrink
            0.6s
            cubic-bezier(0.4, 0, 0.2, 1)
            2.4s
            forwards;
        }

        .hsl-svg {
          width: 168px;
          height: 168px;
          display: block;
        }

        .hsl-hex {
          stroke-dasharray: 1100;
          stroke-dashoffset: 1100;
          animation:
            hsl-draw
            1.1s
            cubic-bezier(0.65, 0, 0.35, 1)
            0.1s
            forwards;
        }

        .hsl-core {
          stroke-dasharray: 700;
          stroke-dashoffset: 700;
          animation:
            hsl-draw
            0.9s
            cubic-bezier(0.65, 0, 0.35, 1)
            0.9s
            forwards;
        }

        .hsl-point {
          opacity: 0;
          animation: hsl-fade 0.5s ease 1.6s forwards;
        }

        .hsl-reflection {
          opacity: 0;
          animation: hsl-fade 0.5s ease 1.75s forwards;
        }

        .hsl-glow {
          opacity: 0;
          animation: hsl-fade 0.8s ease 0.3s forwards;
        }

        .hsl-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          text-align: center;
          opacity: 0;
          transform: translateY(10px);
          animation: hsl-rise 0.55s ease 2.7s forwards;
        }

        .hsl-title {
          margin: 0;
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

        .hsl-subtitle {
          margin: 0;
          font-size: 1rem;
          line-height: 1.5;
          color: #94a3b8;
          max-width: 360px;
        }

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

        @keyframes hsl-rise {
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

        @media (prefers-reduced-motion: reduce) {
          .hsl-hex,
          .hsl-core {
            stroke-dashoffset: 0;
            animation: none;
          }

          .hsl-point,
          .hsl-reflection,
          .hsl-glow {
            opacity: 1;
            animation: none;
          }

          .hsl-svg-wrap {
            animation: none;
            transform: translateY(-64px) scale(0.62);
          }

          .hsl-text {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }
      `}</style>

      {/* ==================== CRYSTAL LOGO ==================== */}

      <div className="hsl-svg-wrap">
        <svg
          className="hsl-svg"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="HyeSpace"
        >
          <defs>
            {/* Original background gradient */}
            <linearGradient
              id="hslOriginBg"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#020617" />
              <stop offset="50%" stopColor="#111827" />
              <stop offset="100%" stopColor="#164E63" />
            </linearGradient>

            {/* Corrected crystal gradient */}
            <linearGradient
              id="hslCrystal"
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

            {/* Crystal ambient glow */}
            <filter
              id="hslSoftGlow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>

          {/* Original rounded background */}
          <rect
            width="512"
            height="512"
            rx="128"
            fill="url(#hslOriginBg)"
          />

          {/* Ambient cyan glow */}
          <circle
            className="hsl-glow"
            cx="256"
            cy="256"
            r="150"
            fill="#22D3EE"
            opacity=".15"
            filter="url(#hslSoftGlow)"
          />

          {/* Outer crystal hexagon */}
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
            stroke="url(#hslCrystal)"
            strokeWidth="18"
            strokeLinejoin="round"
          />

          {/* Inner H-shaped crystal core */}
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
            stroke="url(#hslCrystal)"
            strokeWidth="34"
            strokeLinecap="round"
            fill="none"
          />

          {/* Central crystal point */}
          <circle
            className="hsl-point"
            cx="256"
            cy="256"
            r="22"
            fill="#FFFFFF"
          />

          {/* Upper crystal reflection */}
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

      {/* ==================== LOADING TEXT ==================== */}

      <div className="hsl-text">
        <h1 className="hsl-title">
          Your apps.
          <br />
          One space.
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
      
