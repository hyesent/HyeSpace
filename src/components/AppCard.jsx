import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { StarRating } from "./UI";
import { formatDownloadCount } from "../utils/formatters";

// ==================== COMPACT APP CARD ====================

const AppCard = ({ app }) => {
  const navigate = useNavigate();
  const { reviewStats, downloadCounts, isWishlisted, toggleWishlist, showToast } = useStore();

  const [showQR, setShowQR] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState(null);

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
      try { await navigator.share({ title: app.name, text: app.shortDescription, url }); } catch { /* cancelled */ }
    } else {
      navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard");
    }
  };

  const handleQR = async (e) => {
    e.stopPropagation();
    if (!qrDataUrl) {
      const { generateQR } = await import("../utils/qr");
      const url = app.webAppUrl || `${window.location.origin}/app/${app.id}`;
      const dataUrl = await generateQR(url);
      setQrDataUrl(dataUrl);
    }
    setShowQR(true);
  };

  return (
    <>
      <article
        className="app-compact-card glass"
        onClick={goDetail}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter") goDetail(); }}
        aria-label={`${app.name} details`}
      >
        <div className="app-compact-logo">
          {app.icon ? (
            <img src={app.icon} alt={app.name} />
          ) : (
            <div className="app-compact-logo-placeholder">{app.name.charAt(0)}</div>
          )}
        </div>

        <div className="app-compact-body">
          <div className="app-compact-line1">
            <div className="app-compact-name-row">
              <h3 className="app-compact-name">{app.name}</h3>
              {ratingCount > 0 && <StarRating rating={rating} totalRatings={ratingCount} readonly />}
            </div>
            <button
              className="get-btn"
              onClick={(e) => { e.stopPropagation(); goDetail(); }}
              aria-label={`Get ${app.name}`}
            >
              Get
            </button>
          </div>

          <p className="app-compact-desc">{app.shortDescription}</p>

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

      {showQR && (
        <div className="modal-overlay" onClick={() => setShowQR(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowQR(false)} aria-label="Close QR">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h3>Scan to Open</h3>
            {qrDataUrl && <img src={qrDataUrl} alt="QR Code" className="qr-image" />}
            <p className="qr-hint">Point your phone camera at the QR code</p>
          </div>
        </div>
      )}
    </>
  );
};

export default AppCard;
