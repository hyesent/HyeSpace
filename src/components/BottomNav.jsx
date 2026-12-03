import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// ==================== BOTTOM NAV ====================

const BottomNav = ({ search = "", onSearchChange }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const isHome = location.pathname === "/";

  const toggleSearch = () => {
    if (!isHome) navigate("/");
    setSearchOpen((v) => !v);
  };

  return (
    <nav className="bottom-nav glass" aria-label="Primary navigation">
      <button
        className={`bottom-nav-item ${isHome && !searchOpen ? "active" : ""}`}
        onClick={() => {
          setSearchOpen(false);
          navigate("/");
        }}
        aria-label="Apps"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
        <span>Apps</span>
      </button>

      <button
        className={`bottom-nav-item ${searchOpen ? "active" : ""}`}
        onClick={toggleSearch}
        aria-label="Search"
        aria-expanded={searchOpen}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span>Search</span>
      </button>

      {searchOpen && (
        <div className="bottom-nav-search glass">
          <input
            type="text"
            className="search-input"
            placeholder="Search apps..."
            value={search}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            autoFocus
          />
        </div>
      )}
    </nav>
  );
};

export default BottomNav;
