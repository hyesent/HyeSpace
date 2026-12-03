import { useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { apps } from "../data/apps";
import { formatDate } from "../utils/formatters";

// ==================== WHAT'S NEW (homepage carousel) ====================

const WhatsNew = ({ limit = 4 }) => {
  const navigate = useNavigate();
  const trackRef = useRef(null);

  const entries = useMemo(() => {
    const flat = [];
    apps.forEach((app) => {
      (app.changelog || []).forEach((entry) => {
        flat.push({ ...entry, app });
      });
    });
    return flat
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit);
  }, [limit]);

  if (!entries.length) return null;

  const scrollBy = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(280, track.clientWidth * 0.8);
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section className="whats-new-section">
      <div className="whats-new-header">
        <div>
          <span className="eyebrow">LATEST UPDATES</span>
          <h2 className="whats-new-title">What's New</h2>
        </div>
        <div className="whats-new-arrows">
          <button className="icon-btn" onClick={() => scrollBy(-1)} aria-label="Previous updates">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="icon-btn" onClick={() => scrollBy(1)} aria-label="Next updates">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="whats-new-track" ref={trackRef}>
        {entries.map((entry, idx) => {
          const app = entry.app;
          return (
            <button
              key={`${app.id}-${entry.version}-${idx}`}
              className="whats-new-card glass"
              onClick={() => navigate(`/app/${app.id}`)}
            >
              <div className="whats-new-card-top">
                <div className="whats-new-app">
                  {app.icon ? (
                    <img src={app.icon} alt={app.name} className="whats-new-app-icon" />
                  ) : (
                    <div className="whats-new-app-placeholder">{app.name.charAt(0)}</div>
                  )}
                  <div className="whats-new-app-meta">
                    <h3>{app.name}</h3>
                    <span>{entry.version} · {formatDate(entry.date)}</span>
                  </div>
                </div>
              </div>

              <p className="whats-new-notes">{entry.notes}</p>

              {entry.images?.length > 0 && (
                <div className="whats-new-images">
                  {entry.images.slice(0, 3).map((src, i) => (
                    <img key={i} src={src} alt="" loading="lazy" />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default WhatsNew;
