import { useMemo, useState, useRef, useEffect } from "react";
import { apps, categories } from "../data/apps";
import { useStore } from "../context/StoreContext";
import { useDebounce } from "../hooks/hooks";
import AppCard from "./AppCard";

// ==================== APP GRID ====================

const SORT_OPTIONS = [
  { id: "newest", label: "Newest" },
  { id: "downloads", label: "Most Downloaded" },
  { id: "updated", label: "Recently Updated" },
  { id: "rating", label: "Highest Rated" },
  { id: "name", label: "Name A–Z" },
];

const AppGrid = ({ search = "" }) => {
  const { downloadCounts, reviewStats } = useStore();
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [catOpen, setCatOpen] = useState(false);
  const catRef = useRef(null);

  const debouncedSearch = useDebounce(search, 200);

  useEffect(() => {
    if (!catOpen) return;
    const onClick = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [catOpen]);

  const filteredApps = useMemo(() => {
    let result = [...apps];

    if (activeCategory !== "All") {
      result = result.filter((app) => app.category === activeCategory);
    }

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (app) =>
          app.name.toLowerCase().includes(q) ||
          app.shortDescription.toLowerCase().includes(q) ||
          app.category.toLowerCase().includes(q) ||
          (app.tags && app.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    switch (sortBy) {
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "downloads":
        result.sort((a, b) => (downloadCounts[b.id] || 0) - (downloadCounts[a.id] || 0));
        break;
      case "rating":
        result.sort((a, b) => (reviewStats[b.id]?.average || 0) - (reviewStats[a.id]?.average || 0));
        break;
      case "updated":
      case "newest":
      default:
        result.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
        break;
    }

    return result;
  }, [activeCategory, debouncedSearch, sortBy, downloadCounts, reviewStats]);

  return (
    <section className="apps-section" id="app-catalogue">
      {/* Sort pills + category dropdown */}
      <div className="sort-and-cat-row">
        <div className="sort-pills" role="tablist" aria-label="Sort apps">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              className={`pill ${sortBy === opt.id ? "active" : ""}`}
              onClick={() => setSortBy(opt.id)}
              role="tab"
              aria-selected={sortBy === opt.id}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="category-dropdown" ref={catRef}>
          <button
            className={`pill pill-dropdown ${activeCategory !== "All" ? "active" : ""}`}
            onClick={() => setCatOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={catOpen}
          >
            {activeCategory}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 4 }}>
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {catOpen && (
            <div className="category-dropdown-menu glass" role="listbox">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-dropdown-item ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    setCatOpen(false);
                  }}
                  role="option"
                  aria-selected={activeCategory === cat}
                >
                  {cat}
                  {activeCategory === cat && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Grid */}
      {filteredApps.length > 0 ? (
        <div className="apps-grid apps-grid-compact">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <h3>No apps found</h3>
          <p>Try adjusting your search or category to find what you're looking for.</p>
        </div>
      )}
    </section>
  );
};

export default AppGrid;
