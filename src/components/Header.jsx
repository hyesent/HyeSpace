import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { useNotifications } from "../hooks/useNotifications";
import NotificationPanel from "./NotificationPanel";

// ==================== HEADER ====================

const Header = () => {
  const {
    theme,
    toggleTheme,
    user,
    signInWithGoogle,
    openWishlist,
  } = useStore();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [menuOpen]);

  const handleOpenNotifications = () => {
    setMenuOpen(false);
    setNotifOpen(true);
  };

  return (
    <>
      <header className="header">
        <div className="header-inner header-inner-v2">
          {/* Left — profile / sign in */}
          <div className="header-left">
            {user ? (
              <button
                className="icon-btn profile-btn"
                onClick={() => navigate("/account")}
                aria-label="Account"
              >
                {user.user_metadata?.avatar_url ? (
                  <img
                    src={user.user_metadata.avatar_url}
                    alt="Profile"
                    className="profile-avatar"
                  />
                ) : (
                  <div className="profile-avatar-placeholder">
                    {(user.email || "?")[0].toUpperCase()}
                  </div>
                )}
              </button>
            ) : (
              <button className="btn btn-primary btn-sm" onClick={signInWithGoogle}>
                Sign In
              </button>
            )}
          </div>

          {/* Center — logo */}
          <button
            className="logo logo-center"
            onClick={() => navigate("/")}
            aria-label="HyeSpace home"
          >
            <svg
              className="logo-icon"
              width="32"
              height="32"
              viewBox="0 0 512 512"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="originBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#020617" />
                  <stop offset="50%" stopColor="#111827" />
                  <stop offset="100%" stopColor="#164E63" />
                </linearGradient>
                <linearGradient id="crystal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="25%" stopColor="#DBEAFE" />
                  <stop offset="60%" stopColor="#67E8F9" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
                <filter id="softGlow">
                  <feGaussianBlur stdDeviation="18" />
                </filter>
              </defs>
              <rect width="512" height="512" rx="128" fill="url(#originBg)" />
              <circle cx="256" cy="256" r="150" fill="#22D3EE" opacity=".15" filter="url(#softGlow)" />
              <path
                d="M256 90 L390 168 L390 344 L256 422 L122 344 L122 168 Z"
                fill="none"
                stroke="url(#crystal)"
                strokeWidth="18"
                strokeLinejoin="round"
              />
              <path
                d="M190 175 V337 M322 175 V337 M190 256 H322"
                stroke="url(#crystal)"
                strokeWidth="34"
                strokeLinecap="round"
              />
              <circle cx="256" cy="256" r="22" fill="#FFFFFF" />
              <path
                d="M160 150 L256 95 L350 150"
                stroke="#FFFFFF"
                strokeOpacity=".35"
                strokeWidth="5"
                fill="none"
              />
            </svg>
            <span className="logo-text">HyeSpace</span>
          </button>

          {/* Right — hamburger */}
          <div className="header-right" ref={menuRef}>
            <button
              className="icon-btn hamburger-btn"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              {unreadCount > 0 && <span className="hamburger-dot" aria-hidden="true" />}
            </button>

            {menuOpen && (
              <div className="header-menu">
                <button
                  className="header-menu-item"
                  onClick={() => {
                    toggleTheme();
                    setMenuOpen(false);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {theme === "dark" ? (
                      <>
                        <circle cx="12" cy="12" r="5" />
                        <line x1="12" y1="1" x2="12" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="23" />
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                        <line x1="1" y1="12" x2="3" y2="12" />
                        <line x1="21" y1="12" x2="23" y2="12" />
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                      </>
                    ) : (
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    )}
                  </svg>
                  {theme === "dark" ? "Light theme" : "Dark theme"}
                </button>

                <button
                  className="header-menu-item"
                  onClick={() => {
                    openWishlist();
                    setMenuOpen(false);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  Wishlist
                </button>

                <button
                  className="header-menu-item"
                  onClick={handleOpenNotifications}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  Notifications
                  {unreadCount > 0 && (
                    <span className="notif-count">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </button>

                <button
                  className="header-menu-item"
                  onClick={() => {
                    navigate("/meet-the-devs");
                    setMenuOpen(false);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  Developer
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Notification Panel moved outside of <header> so it centers properly on the screen */}
      <NotificationPanel isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  );
};

export default Header;
