import { useState, useRef, useEffect } from "react";

// ==================== IMAGE CAROUSEL ====================
// Contain-fit images, swipeable, auto-scroll, dots, arrows, counter.
// Never crops or distorts — letterboxes against a soft gradient when shapes don't match.

const ImageCarousel = ({
  images = [],
  alt = "Image",
  autoScroll = false,
  autoScrollInterval = 4000,
  showArrows = true,
  showDots = true,
  showCounter = true,
  onImageClick,
  height = 440,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);
  const autoScrollRef = useRef(null);

  const scrollToIndex = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const safe = Math.max(0, Math.min(index, images.length - 1));
    track.scrollTo({ left: safe * track.clientWidth, behavior: "smooth" });
    setActiveIndex(safe);
  };

  const next = () => scrollToIndex((activeIndex + 1) % images.length);
  const prev = () => scrollToIndex((activeIndex - 1 + images.length) % images.length);

  // Track scroll position (keeps activeIndex in sync with manual swipe)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      setActiveIndex(index);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (!autoScroll || images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    autoScrollRef.current = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const nextIdx = (Math.round(track.scrollLeft / track.clientWidth) + 1) % images.length;
      track.scrollTo({ left: nextIdx * track.clientWidth, behavior: "smooth" });
    }, autoScrollInterval);

    return () => clearInterval(autoScrollRef.current);
  }, [autoScroll, autoScrollInterval, images.length]);

  const pauseAuto = () => clearInterval(autoScrollRef.current);

  if (!images.length) return null;

  return (
    <div
      className="img-carousel"
      onMouseEnter={pauseAuto}
      onTouchStart={pauseAuto}
    >
      <style>{`
        .img-carousel {
          position: relative;
          width: 100%;
          user-select: none;
        }

        .img-carousel-track {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
          border-radius: 16px;
          background: linear-gradient(135deg, rgba(99,102,241,0.05), rgba(139,92,246,0.05));
          border: 1px solid var(--border);
        }

        .img-carousel-track::-webkit-scrollbar { display: none; }

        .img-carousel-slide {
          flex: 0 0 100%;
          width: 100%;
          min-width: 0;
          height: ${height}px;
          scroll-snap-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          box-sizing: border-box;
          cursor: zoom-in;
        }

        .img-carousel-slide img {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 10px;
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.14);
          pointer-events: none;
          -webkit-user-drag: none;
        }

        .img-carousel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid var(--glass-border);
          background: var(--surface);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
        }

        .img-carousel-arrow:hover {
          background: var(--accent);
          color: #fff;
          border-color: var(--accent);
        }

        .img-carousel-arrow.prev { left: 12px; }
        .img-carousel-arrow.next { right: 12px; }

        .img-carousel-counter {
          position: absolute;
          top: 12px;
          right: 12px;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(2, 6, 23, 0.72);
          color: #fff;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.4px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 2;
        }

        .img-carousel-dots {
          display: flex;
          justify-content: center;
          gap: 6px;
          padding: 12px 0 4px;
        }

        .img-carousel-dot {
          width: 7px;
          height: 7px;
          border-radius: 999px;
          border: 0;
          background: var(--border);
          cursor: pointer;
          padding: 0;
          transition: all 0.25s ease;
        }

        .img-carousel-dot.active {
          background: var(--accent);
          width: 22px;
        }

        @media (max-width: 640px) {
          .img-carousel-slide { height: 320px; padding: 12px; }
          .img-carousel-arrow { width: 32px; height: 32px; }
          .img-carousel-arrow.prev { left: 6px; }
          .img-carousel-arrow.next { right: 6px; }
        }
      `}</style>

      <div className="img-carousel-track" ref={trackRef}>
        {images.map((src, i) => (
          <div
            key={i}
            className="img-carousel-slide"
            onClick={() => onImageClick && onImageClick(src, i)}
          >
            <img
              src={src}
              alt={`${alt} ${i + 1}`}
              loading={i === 0 ? "eager" : "lazy"}
              draggable="false"
            />
          </div>
        ))}
      </div>

      {showArrows && images.length > 1 && (
        <>
          <button className="img-carousel-arrow prev" onClick={prev} aria-label="Previous image">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="img-carousel-arrow next" onClick={next} aria-label="Next image">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </>
      )}

      {showCounter && images.length > 1 && (
        <span className="img-carousel-counter">{activeIndex + 1} / {images.length}</span>
      )}

      {showDots && images.length > 1 && (
        <div className="img-carousel-dots">
          {images.map((_, i) => (
            <button
              key={i}
              className={`img-carousel-dot ${activeIndex === i ? "active" : ""}`}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;
