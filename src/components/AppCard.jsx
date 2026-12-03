import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { StarRating } from "./UI";
import { formatDownloadCount } from "../utils/formatters";

// ==================== COMPACT APP CARD ====================

const AppCard = ({ app }) => {
  const navigate = useNavigate();
  const {
    reviewStats,
    downloadCounts,
    isWishlisted,
    toggleWishlist,
    showToast,
  } = useStore();

  const rating = reviewStats[app.id]?.average || 0;
  const ratingCount = reviewStats[app.id]?.total || 0;
  const downloadCount = downloadCounts[app.id] || 0;
  const wishlisted = isWishlisted(app.id);

  const goDetail = () => navigate(`/app/${app.id}`);

  const handleFavourite = (e) => {
    e.stopPropagation();
    toggleWishlist(app.id);
    showToast(wishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  const handleShare = async (e) => {
    e.stopPropagation();
    const url = app.webAppUrl || `${window.location.origin}/app/${app.id}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: app.name, text: app.shortDescription, url });
      } catch { /* cancelled */ }
    } else {
      navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard");
    }
  };

  const handleQR = async (e) => {
    e.stopPropagation();
    const { generateQR } = await import("../utils/qr");
    const url = app.webAppUrl || `${window.location.origin}/app/${app.id}`;
    try {
      const dataUrl = await generateQR(url);
      const w = window.open("", "_blank", "width=340,height=420");
      if (w) {
        w.document.write(`
          <html><head><title>${app.name} QR</title>
          <style>body{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;margin:0;font-family:system-ui;background:#0f172a;color:#f1f5f9}
          img{width:280px;height:280px;border-radius:12px;background:#fff;padding:12px}
          h3{margin:16px 0 4px}p{color:#94a3b8;font-size:13px;margin:0}</style></head>
          <body><img src="${dataUrl}" alt="QR"/><h3>${app.name}</h3><p>Scan to open</p></body></html>
        `);
      }
    } catch {
      showToast("Could not generate QR code");
    }
  };

  return (
    <article className="app-compact-card glass" onClick={goDetail} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") goDetail(); }}
      aria-label={`${app.name} details`}
    >
      {/* Left: logo */}
      <div className="app-compact-logo">
        {app.icon ? (
          <img src={app.icon} alt={app.name} />
        ) : (
          <div className="app-compact-logo-placeholder">{app.name.charAt(0)}</div>
        )}
      </div>

      {/* Right: 3 lines */}
      <div className="app-compact-body">
        {/* Line 1 — name + rating + Get */}
        <div className="app-compact-line1">
          <div className="app-compact-name-row">
            <h3 className="app-compact-name">{app.name}</h3>
            {ratingCount > 0 && (
              <StarRating rating={rating} totalRatings={ratingCount} readonly />
            )}
          </div>
          <button
            className="get-btn"
            onClick={(e) => { e.stopPropagation(); goDetail(); }}
            aria-label={`Get ${app.name}`}
          >
            Get
          </button>
        </div>

        {/* Line 2 — short description */}
        <p className="app-compact-desc">{app.shortDescription}</p>

        {/* Line 3 — action icons */}
        <div className="app-compact-actions">
          <button
            className={`icon-btn compact-icon ${wishlisted ? "wishlisted" : ""}`}
            onClick={handleFavourite}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <svg width="14" height="14" viewBox="0 0 24 24"
              fill={wishlisted ? "currentColor" : "none"}
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          <button className="icon-btn compact-icon" onClick={handleQR} aria-label="QR code">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="3" height="3" />
              <rect x="18" y="18" width="3" height="3" />
              <rect x="18" y="14" width="3" height="3" />
              <rect x="14" y="18" width="3" height="3" />
            </svg>
          </button>

          <button className="icon-btn compact-icon" onClick={handleShare} aria-label="Share">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>

          <span className="app-compact-downloads">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {formatDownloadCount(downloadCount)}
          </span>
        </div>
      </div>

      {/* Line 4 — full-width leave review */}
      <div className="app-compact-review-row">
        <button
          className="app-compact-review-btn"
          onClick={(e) => { e.stopPropagation(); goDetail(); }}
        >
          {ratingCount > 0 ? `Reviews (${ratingCount})` : "Leave a review"}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </article>
  );
};

export default AppCard;
