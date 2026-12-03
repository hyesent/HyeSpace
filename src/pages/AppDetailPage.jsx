import { useState, useEffect, useRef, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { apps } from "../data/apps";
import { StarRating } from "../components/UI";
import {
  formatDate,
  formatCurrency,
  formatInterval,
  formatDownloadCount,
} from "../utils/formatters";
import { getDirectDownloadUrl } from "../utils/googleDrive";
import { initializePayment } from "../utils/paystack";

// ==================== APP DETAIL PAGE ====================

const AppDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    user,
    profile,
    signInWithGoogle,
    downloadCounts,
    incrementDownload,
    reviewStats,
    userReviews,
    appReviews,
    reviewLoading,
    reviewPageInfo,
    fetchAppReviews,
    submitAppReview,
    deleteAppReview,
    reportAppReview,
    isWishlisted,
    toggleWishlist,
    showToast,
    fetchSubscriptions,
  } = useStore();

  const app = apps.find((a) => a.id === id);

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewSaving, setReviewSaving] = useState(false);
  const [reviewSort, setReviewSort] = useState("newest");
  const [reviewPage, setReviewPage] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);

  const trackRef = useRef(null);
  const autoScrollRef = useRef(null);

  if (!app) {
    return (
      <div className="app-detail-page">
        <div className="empty-state">
          <h3>App not found</h3>
          <button className="btn btn-outline" onClick={() => navigate("/")}>Back to apps</button>
        </div>
      </div>
    );
  }

  const downloadUrl = getDirectDownloadUrl(app.apkUrl);
  const downloadCount = downloadCounts[app.id] || 0;
  const appRating = reviewStats[app.id]?.average || 0;
  const ratingCount = reviewStats[app.id]?.total || 0;
  const myReview = userReviews[app.id] || null;
  const reviews = appReviews[app.id] || [];
  const wishlisted = isWishlisted(app.id);
  const isPaid = app.subscriptionTiers.length > 0;
  const recentChangelog = (app.changelog || [])
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  // Auto-scroll screenshots
  useEffect(() => {
    if (!app.screenshots.length) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const start = () => {
      autoScrollRef.current = setInterval(() => {
        const track = trackRef.current;
        if (!track) return;
        const next = (activeSlide + 1) % app.screenshots.length;
        track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
        setActiveSlide(next);
      }, 4000);
    };
    start();
    return () => clearInterval(autoScrollRef.current);
  }, [app.screenshots.length, activeSlide]);

  const goToSlide = (i) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
    setActiveSlide(i);
  };

  const pauseAuto = () => clearInterval(autoScrollRef.current);

  const handleDownload = () => {
    if (downloadUrl) {
      incrementDownload(app.id);
      window.open(downloadUrl, "_blank");
      showToast("Download started");
    }
  };

  const handleSubscribe = async (tier, billingType = "one-time") => {
    if (!user) { signInWithGoogle(); return; }
    initializePayment({
      email: user.email,
      amount: tier.price,
      currency: tier.currency,
      planCode: billingType === "recurring" ? tier.paystackPlanCode : null,
      metadata: {
        userId: user.id,
        appId: app.id,
        tierId: tier.id,
        storeId: profile?.store_id,
        interval: tier.interval,
        billingType,
      },
      onSuccess: async () => {
        showToast("Payment successful. Activating subscription...");
        await fetchSubscriptions();
      },
      onClose: () => showToast("Payment cancelled"),
    });
  };

  const handleOpenReview = () => {
    if (!user) { signInWithGoogle(); return; }
    setReviewRating(myReview?.rating || (ratingCount ? Math.round(appRating) : 5));
    setReviewText(myReview?.review || "");
    setShowReviewForm(true);
  };

  const handlePublishReview = async () => {
    setReviewSaving(true);
    const result = await submitAppReview(app.id, reviewRating, reviewText);
    setReviewSaving(false);
    if (result.error) { showToast(result.error.message); return; }
    setShowReviewForm(false);
    showToast("Your review has been saved");
  };

  const loadReviews = async (sort = reviewSort) => {
    setReviewPage(0);
    const result = await fetchAppReviews(app.id, 0, false, sort);
    if (result.error) showToast("Shared reviews are not configured yet. Apply the Supabase migration.");
  };

  return (
    <div className="app-detail-page">
      {/* Top bar */}
      <div className="app-detail-topbar">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          className={`icon-btn ${wishlisted ? "wishlisted" : ""}`}
          onClick={() => { toggleWishlist(app.id); showToast(wishlisted ? "Removed from wishlist" : "Added to wishlist"); }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24"
            fill={wishlisted ? "currentColor" : "none"}
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Logo block — 2 lines */}
      <div className="app-detail-logo-block">
        <div className="app-detail-logo">
          {app.icon ? (
            <img src={app.icon} alt={app.name} />
          ) : (
            <div className="app-detail-logo-placeholder">{app.name.charAt(0)}</div>
          )}
        </div>
        <h1 className="app-detail-name">{app.name}</h1>
        <span className={`app-detail-paid ${isPaid ? "paid" : "free"}`}>
          {isPaid ? "Paid" : "Free"}
        </span>
      </div>

      {/* Actions */}
      <div className="app-detail-actions">
        {app.webAppUrl && (
          <a className="btn btn-outline" href={app.webAppUrl} target="_blank" rel="noopener noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            Open Web App
          </a>
        )}
        {downloadUrl && (
          <button className="btn btn-primary" onClick={handleDownload}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download APK
          </button>
        )}
      </div>

      {/* Screenshots carousel */}
      {app.screenshots.length > 0 && (
        <div className="app-detail-screenshots" onMouseEnter={pauseAuto} onTouchStart={pauseAuto}>
          <div className="screenshots-track" ref={trackRef}>
            {app.screenshots.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${app.name} screenshot ${i + 1}`}
                className="screenshot-slide"
                onClick={() => setLightboxImg(src)}
                loading="lazy"
              />
            ))}
          </div>
          <div className="screenshot-dots">
            {app.screenshots.map((_, i) => (
              <button
                key={i}
                className={`dot ${activeSlide === i ? "active" : ""}`}
                onClick={() => goToSlide(i)}
                aria-label={`Go to screenshot ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Full description */}
      <section className="app-detail-section">
        <h2>About</h2>
        <p className="app-detail-description">{app.description}</p>
      </section>

      {/* Reviews */}
      <section className="app-detail-section">
        <div className="app-detail-section-head">
          <h2>Reviews</h2>
          <button className="btn btn-outline btn-sm" onClick={handleOpenReview}>
            {myReview ? "Edit your review" : "Leave a review"}
          </button>
        </div>

        {ratingCount > 0 && (
          <div className="review-distribution">
            <div className="review-average">
              <strong>{appRating.toFixed(1)}</strong>
              <span>out of 5</span>
            </div>
            <div className="review-bars">
              {[5, 4, 3, 2, 1].map((star) => {
                const amount = reviewStats[app.id]?.distribution?.[star - 1] || 0;
                const width = ratingCount ? (amount / ratingCount) * 100 : 0;
                return (
                  <div className="review-bar-row" key={star}>
                    <span>{star}★</span>
                    <div><i style={{ width: `${width}%` }} /></div>
                    <small>{amount}</small>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="reviews-sort-row">
          <span>{reviewPageInfo[app.id]?.count ?? ratingCount} community ratings</span>
          <select
            value={reviewSort}
            onChange={async (e) => {
              const next = e.target.value;
              setReviewSort(next);
              await loadReviews(next);
            }}
            aria-label="Sort reviews"
          >
            <option value="newest">Newest</option>
            <option value="highest">Highest rated</option>
            <option value="lowest">Lowest rated</option>
          </select>
        </div>

        {!reviews.length && !reviewLoading[app.id] && (
          <button className="reviews-load-more" onClick={() => loadReviews()}>
            Load community reviews
          </button>
        )}

        {reviewLoading[app.id] ? (
          <p className="reviews-empty">Loading reviews…</p>
        ) : reviews.length ? (
          reviews.map((item) => (
            <article className="community-review" key={item.id}>
              <div className="community-review-top">
                <strong>{item.display_name || "Hyesent member"}</strong>
                <span>{formatDate(item.updated_at || item.created_at)}</span>
              </div>
              <div className="community-review-stars">
                {"★".repeat(item.rating)}<span>{"☆".repeat(5 - item.rating)}</span>
              </div>
              {item.review && <p>{item.review}</p>}
              <div className="community-review-actions">
                {user?.id === item.user_id ? (
                  <>
                    <button onClick={handleOpenReview}>Edit</button>
                    <button onClick={async () => {
                      const result = await deleteAppReview(app.id);
                      if (result.error) showToast(result.error.message);
                      else showToast("Review deleted");
                    }}>Delete</button>
                  </>
                ) : (
                  <button onClick={async () => {
                    if (!user) { signInWithGoogle(); return; }
                    const result = await reportAppReview(item.id);
                    showToast(result.error
                      ? (result.error.code === "23505" ? "You already reported this review" : result.error.message)
                      : "Review reported for moderation");
                  }}>Report</button>
                )}
              </div>
            </article>
          ))
        ) : (
          <p className="reviews-empty">No written reviews yet. Be the first to share your experience.</p>
        )}

        {reviewPageInfo[app.id]?.hasMore && (
          <button
            className="reviews-load-more"
            disabled={reviewLoading[app.id]}
            onClick={async () => {
              const nextPage = reviewPage + 1;
              setReviewPage(nextPage);
              const result = await fetchAppReviews(app.id, nextPage, true, reviewSort);
              if (result.error) showToast("Unable to load more reviews");
            }}
          >
            Load more reviews
          </button>
        )}
      </section>

      {/* Subscription tiers */}
      {isPaid && (
        <section className="app-detail-section">
          <h2>Subscription</h2>
          <div className="tiers-grid">
            {app.subscriptionTiers.map((tier) => (
              <div key={tier.id} className={`tier-card ${tier.highlighted ? "highlighted" : ""}`}>
                <h4 className="tier-name">{tier.name}</h4>
                <div className="tier-price">
                  <span className="tier-amount">{formatCurrency(tier.price, tier.currency)}</span>
                  <span className="tier-interval">{formatInterval(tier.interval)}</span>
                </div>
                <p className="tier-description">{tier.description}</p>
                {tier.features && (
                  <ul className="tier-features">
                    {tier.features.map((feat, i) => (
                      <li key={i}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {feat}
                      </li>
                    ))}
                  </ul>
                )}
                <button className="btn btn-outline tier-subscribe-btn" onClick={() => handleSubscribe(tier, "one-time")}>
                  Pay Once
                </button>
                {tier.paystackPlanCode && (
                  <button className="btn btn-primary tier-subscribe-btn" onClick={() => handleSubscribe(tier, "recurring")}>
                    Subscribe & Auto-Renew
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* What's New — latest 3 changelog for this app */}
      {recentChangelog.length > 0 && (
        <section className="app-detail-section">
          <h2>What's New</h2>
          <div className="app-detail-changelog">
            {recentChangelog.map((entry, i) => (
              <article key={i} className="changelog-card glass">
                <div className="changelog-card-head">
                  <strong>{entry.version}</strong>
                  <span>{formatDate(entry.date)}</span>
                </div>
                <p>{entry.notes}</p>
                {entry.images?.length > 0 && (
                  <div className="changelog-card-images">
                    {entry.images.map((src, j) => (
                      <img
                        key={j}
                        src={src}
                        alt=""
                        loading="lazy"
                        onClick={() => setLightboxImg(src)}
                      />
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          <button className="btn btn-primary explore-devs-btn" onClick={() => navigate("/meet-the-devs")}>
            Explore Devs
          </button>
        </section>
      )}

      {/* Info table */}
      <section className="app-detail-section">
        <h2>App Info</h2>
        <div className="info-table">
          {app.size && (
            <div className="info-row"><span>APK Size</span><strong>{app.size}</strong></div>
          )}
          {app.androidCompatibility && (
            <div className="info-row"><span>Android Compatibility</span><strong>{app.androidCompatibility}</strong></div>
          )}
          {app.permissions?.length > 0 && (
            <div className="info-row">
              <span>Permissions</span>
              <strong>{app.permissions.join(", ")}</strong>
            </div>
          )}
          <div className="info-row">
            <span>Categories</span>
            <strong>{[app.category, ...(app.tags || [])].join(", ")}</strong>
          </div>
          <div className="info-row"><span>Pricing</span><strong>{isPaid ? "Paid" : "Free"}</strong></div>
          {isPaid && (
            <div className="info-row">
              <span>Tiers</span>
              <strong>
                {app.subscriptionTiers
                  .map((t) => `${t.name} — ${formatCurrency(t.price, t.currency)}${formatInterval(t.interval)}`)
                  .join(" · ")}
              </strong>
            </div>
          )}
          <div className="info-row">
            <span>Downloads</span>
            <strong>{formatDownloadCount(downloadCount)}</strong>
          </div>
        </div>
      </section>

      {/* Review form modal */}
      {showReviewForm && (
        <div className="modal-overlay" onClick={() => !reviewSaving && setShowReviewForm(false)}>
          <div className="modal review-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowReviewForm(false)} aria-label="Close review editor">×</button>
            <span className="eyebrow">COMMUNITY FEEDBACK</span>
            <h3>{myReview ? "Update your review" : `Rate ${app.name}`}</h3>
            <p className="review-modal-hint">Your rating and review are shared with other HyeSpace visitors.</p>
            <div className="review-rating-picker" role="group" aria-label="Choose a rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  className={value <= reviewRating ? "selected" : ""}
                  onClick={() => setReviewRating(value)}
                  aria-label={`${value} star${value > 1 ? "s" : ""}`}
                >★</button>
              ))}
            </div>
            <label className="review-input-label">
              Your review <span>Optional · up to 2,000 characters</span>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value.slice(0, 2000))}
                maxLength={2000}
                placeholder={`What do you think about ${app.name}?`}
                rows={5}
              />
            </label>
            <div className="review-modal-footer">
              <span>{reviewText.length}/2000</span>
              <button className="btn btn-primary" disabled={reviewSaving} onClick={handlePublishReview}>
                {reviewSaving ? "Saving…" : "Publish review"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <img src={lightboxImg} alt="Screenshot" />
        </div>
      )}
    </div>
  );
};

export default AppDetailPage;
