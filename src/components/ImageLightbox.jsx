import { useState, useEffect, useCallback } from "react";

// ==================== IMAGE LIGHTBOX ====================
// Full-screen swipeable viewer. Shows images at natural aspect ratio (contain).
// Keyboard: ← → to navigate, Esc to close.

const ImageLightbox = ({ images = [], startIndex = 0, onClose }) => {
  const [index, setIndex] = useState(startIndex);
  const [touchStart, setTouchStart] = useState(null);

  const total = images.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, next, prev]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    setTouchStart(null);
  };

  if (!total) return null;

  return (
    <div
      className="img-lightbox"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <style>{`
        .img-lightbox {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(2, 6, 23, 0.94);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
          animation: img-lightbox-in 0.2s ease;
        }

        @keyframes img-lightbox-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .img-lightbox-img {
          max-width: 92vw;
          max-height: 86vh;
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 10px;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
          user-select: none;
          -webkit-user-drag: none;
          animation: img-lightbox-img-in 0.25s ease;
        }

        @keyframes img-lightbox-img-in {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }

        .img-lightbox-close {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .img-lightbox-close:hover {
          background: rgba(255, 255, 255, 0.18);
        }

        .img-lightbox-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          z-index: 2;
        }

        .img-lightbox-arrow:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .img-lightbox-arrow.prev { left: 18px; }
        .img-lightbox-arrow.next { right: 18px; }

        .img-lightbox-counter {
          position: absolute;
          bottom: 22px;
          left: 50%;
          transform: translateX(-50%);
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        @media (max-width: 640px) {
          .img-lightbox { padding: 20px 12px; }
          .img-lightbox-img { max-height: 78vh; }
          .img-lightbox-arrow { width: 40px; height: 40px; }
          .img-lightbox-arrow.prev { left: 8px; }
          .img-lightbox-arrow.next { right: 8px; }
          .img-lightbox-close { top: 10px; right: 10px; width: 38px; height: 38px; }
        }
      `}</style>

      <button
        className="img-lightbox-close"
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label="Close"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {total > 1 && (
        <>
          <button
            className="img-lightbox-arrow prev"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            className="img-lightbox-arrow next"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </>
      )}

      <img
        className="img-lightbox-img"
        src={images[index]}
        alt={`Image ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        draggable="false"
      />

      {total > 1 && (
        <span className="img-lightbox-counter">{index + 1} / {total}</span>
      )}
    </div>
  );
};

export default ImageLightbox;
