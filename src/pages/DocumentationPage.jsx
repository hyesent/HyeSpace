import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { documentation, getDocumentation } from "../data/documentation";

const PageImage = ({ doc, page, zoom, registerPage }) => (
  <article className="doc-page" ref={(node) => registerPage(page, node)} data-page={page}>
    <img
      src={`/document-pages/${doc.id}/page-${String(page).padStart(3, "0")}.webp`}
      alt={`${doc.title}, page ${page} of ${doc.pages}`}
      loading="eager"
      draggable="false"
      onContextMenu={(event) => event.preventDefault()}
      style={{ width: `${zoom}%` }}
    />
    <div className="doc-print-watermark" aria-hidden="true">
      {[0, 1, 2].map((stamp) => <span className="doc-watermark-stamp" key={stamp}><strong>HYESENT</strong><small>{doc.title.toUpperCase()} · DOCUMENT PREVIEW · NOT FOR REDISTRIBUTION</small></span>)}
    </div>
    <span className="doc-page-number">{page} / {doc.pages}</span>
  </article>
);

const DocumentationPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get("doc");
  const [selectedId, setSelectedId] = useState(getDocumentation(initialId)?.id || "craxxus");
  const [zoom, setZoom] = useState(100);
  const [selectedPage, setSelectedPage] = useState(1);
  const [search, setSearch] = useState("");
  const [fullscreen, setFullscreen] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const viewerRef = useRef(null);
  const pageRefs = useRef({});
  const doc = getDocumentation(selectedId);

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return documentation;
    return documentation.filter((item) =>
      `${item.title} ${item.subtitle} ${item.category} ${item.description}`.toLowerCase().includes(q)
    );
  }, [search]);

  useEffect(() => {
    const next = getDocumentation(searchParams.get("doc"));
    if (next && next.id !== selectedId) setSelectedId(next.id);
  }, [searchParams]);

  useEffect(() => {
    setSelectedPage(1);
    setZoom(100);
    setLoadError(false);
    pageRefs.current = {};
  }, [selectedId]);

  useEffect(() => {
    if (!doc) return;
    const image = new Image();
    image.onload = () => setLoadError(false);
    image.onerror = () => setLoadError(true);
    image.src = `/document-pages/${doc.id}/page-001.webp`;
  }, [doc]);

  const chooseDocument = (id) => {
    setSelectedId(id);
    setSearchParams({ doc: id });
  };

  const registerPage = (page, node) => {
    if (node) pageRefs.current[page] = node;
  };

  const goToPage = (nextPage) => {
    const page = Math.max(1, Math.min(doc.pages, Number(nextPage) || 1));
    setSelectedPage(page);
    pageRefs.current[page]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await viewerRef.current?.requestFullscreen?.();
        setFullscreen(true);
      } else {
        await document.exitFullscreen?.();
        setFullscreen(false);
      }
    } catch {
      setFullscreen(false);
    }
  };

  useEffect(() => {
    const update = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  useEffect(() => {
    if (!doc || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setSelectedPage(Number(visible.target.dataset.page) || 1);
    }, { root: null, rootMargin: "-18% 0px -58% 0px", threshold: [0.15, 0.35, 0.55] });
    Object.values(pageRefs.current).forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [doc, selectedId]);

  const printDocument = async () => {
    const images = Array.from(viewerRef.current?.querySelectorAll("img") || []);
    await Promise.all(images.map((image) => image.complete ? Promise.resolve() : new Promise((resolve) => {
      image.addEventListener("load", resolve, { once: true });
      image.addEventListener("error", resolve, { once: true });
    })));
    await Promise.all(images.map((image) => typeof image.decode === "function" ? image.decode().catch(() => undefined) : Promise.resolve()));
    window.print();
  };

  return (
    <div className="documentation-page">
      <div className="docs-intro">
        <Link to="/meet-the-devs" className="text-back-link">← Meet the Devs</Link>
        <p className="eyebrow">HYESENT LIBRARY</p>
        <h1>Project documentation</h1>
        <p>Read the technical reports and project handbooks in the Hyesent portfolio. Documents are presented in a view-only reader.</p>
      </div>

      <div className="docs-layout">
        <aside className="docs-sidebar glass">
          <div className="docs-sidebar-heading">
            <div><span className="eyebrow">LIBRARY</span><h2>Documents</h2></div>
            <span className="docs-count">{documentation.length}</span>
          </div>
          <label className="docs-search">
            <span className="sr-only">Search documents</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search library..." />
          </label>
          <div className="docs-list">
            {filteredDocs.map((item) => (
              <button key={item.id} className={`docs-list-item ${selectedId === item.id ? "active" : ""}`} onClick={() => chooseDocument(item.id)}>
                <span className="docs-item-monogram">{item.title.slice(0, 2).toUpperCase()}</span>
                <span className="docs-item-copy"><strong>{item.title}</strong><small>{item.subtitle}</small></span>
                <span className="docs-item-pages">{item.pages}p</span>
              </button>
            ))}
            {filteredDocs.length === 0 && <p className="docs-empty">No documents match that search.</p>}
          </div>
          <p className="docs-sidebar-note">Print output includes a subtle HYESENT watermark.</p>
        </aside>

        <section className="docs-reader-column">
          <div className="doc-toolbar glass">
            <div className="doc-toolbar-title"><strong>{doc.title}</strong><span>{doc.subtitle} · {doc.pages} pages</span></div>
            <div className="doc-toolbar-controls">
              <div className="doc-page-controls">
                <button className="icon-btn" onClick={() => goToPage(selectedPage - 1)} disabled={selectedPage <= 1} aria-label="Previous page">‹</button>
                <label><span className="sr-only">Current page</span><input type="number" min="1" max={doc.pages} value={selectedPage} onChange={(event) => goToPage(event.target.value)} /></label>
                <span>/ {doc.pages}</span>
                <button className="icon-btn" onClick={() => goToPage(selectedPage + 1)} disabled={selectedPage >= doc.pages} aria-label="Next page">›</button>
              </div>
              <div className="doc-zoom-controls">
                <button className="icon-btn" onClick={() => setZoom((value) => Math.max(60, value - 10))} disabled={zoom <= 60} aria-label="Zoom out">−</button>
                <span>{zoom}%</span>
                <button className="icon-btn" onClick={() => setZoom((value) => Math.min(180, value + 10))} disabled={zoom >= 180} aria-label="Zoom in">+</button>
              </div>
              <button className="btn btn-outline doc-action-btn" onClick={toggleFullscreen}>{fullscreen ? "Exit full screen" : "Full screen"}</button>
              <button className="btn btn-primary doc-action-btn" onClick={printDocument}>Print</button>
            </div>
          </div>

          <div className="doc-viewer glass" ref={viewerRef}>
            {fullscreen && <button className="doc-fullscreen-exit" onClick={toggleFullscreen}>Exit full screen</button>}
            <div className="doc-viewer-heading">
              <div><span className="eyebrow">NOW READING</span><h2>{doc.title}</h2><p>{doc.description}</p></div>
              <span className="doc-category">{doc.category}</span>
            </div>
            {loadError ? (
              <div className="doc-error"><h3>Document pages unavailable</h3><p>The selected page images could not be loaded. Check that the document assets are present in <code>public/document-pages/{doc.id}</code>.</p></div>
            ) : (
              <div className="doc-pages-stack">
                {Array.from({ length: doc.pages }, (_, index) => (
                  <PageImage key={`${doc.id}-${index + 1}`} doc={doc} page={index + 1} zoom={zoom} registerPage={registerPage} />
                ))}
              </div>
            )}
          </div>
          <p className="docs-reader-footnote">For personal reading, use the page controls and zoom. Printing adds a faint ownership watermark to each printed page.</p>
        </section>
      </div>
    </div>
  );
};

export default DocumentationPage;
