import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../hooks/useNotifications";
import { timeAgo } from "../utils/formatters";

// ==================== NOTIFICATION PANEL ====================

const TYPE_FILTERS = [
  { id: "all", label: "All" },
  { id: "update", label: "Updates" },
  { id: "new", label: "New" },
  { id: "promo", label: "Promos" },
  { id: "subscription", label: "Subs" },
];

const TypeIcon = ({ type }) => {
  switch (type) {
    case "update":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 2v6h-6" />
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
          <path d="M3 22v-6h6" />
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
        </svg>
      );
    case "new":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4-6.2-4.6-6.2 4.6 2.4-7.4L2 9.4h7.6z" />
        </svg>
      );
    case "promo":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      );
    case "subscription":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      );
    default:
      return null;
  }
};

const NotificationPanel = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { notifications, unreadCount, isUnread, markRead, markAllRead } = useNotifications();
  
  const [filter, setFilter] = useState("all");
  const [selectedNotif, setSelectedNotif] = useState(null);

  if (!isOpen) return null;

  const visible = filter === "all" ? notifications : notifications.filter((n) => n.type === filter);

  // When a notification is clicked, open the inner detail modal & mark read
  const handleNotificationClick = (notif) => {
    markRead(notif.id);
    setSelectedNotif(notif);
  };

  // When the "Go to / Action" button is clicked inside the inner modal
  const handleActionClick = () => {
    if (selectedNotif?.actionUrl) {
      setSelectedNotif(null); // Close inner modal
      onClose(); // Close the main notification panel
      navigate(selectedNotif.actionUrl); // Navigate to the page
    }
  };

  return (
    <>
      <style>{`
        /* Scoped fixes for the main panel */
        .notif-panel-head {
          padding-right: 28px; /* Prevents overlap with X button */
        }
        .notif-tab {
          padding: 8px 14px; 
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        /* ==================== INNER MODAL ==================== */
        .notif-inner-overlay {
          position: absolute;
          inset: 0;
          z-index: 10;
          background: rgba(2, 6, 23, 0.75);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          border-radius: var(--radius-xl);
          animation: fadeIn 0.2s ease;
        }

        .notif-inner-modal {
          width: 100%;
          max-width: 380px;
          max-height: 85%; /* Prevents it from exceeding the parent panel */
          background: var(--bg-secondary);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
          position: relative;
          animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .notif-inner-header {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          flex-shrink: 0; /* Header stays fixed at top */
        }

        .notif-inner-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
          line-height: 1.4;
        }

        /* THIS MAKES THE TEXT SCROLLABLE */
        .notif-inner-body {
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--text-secondary);
          white-space: pre-wrap; 
          
          max-height: 250px; /* Limits height for long text */
          overflow-y: auto;  /* Enables scrolling */
          padding-right: 6px; /* Room for scrollbar */
        }

        /* Custom scrollbar for the text area */
        .notif-inner-body::-webkit-scrollbar {
          width: 4px;
        }
        .notif-inner-body::-webkit-scrollbar-track {
          background: transparent;
        }
        .notif-inner-body::-webkit-scrollbar-thumb {
          background: var(--border);
          border-radius: 4px;
        }
        .notif-inner-body::-webkit-scrollbar-thumb:hover {
          background: var(--text-tertiary);
        }

        .notif-inner-meta {
          font-size: 0.75rem;
          color: var(--text-tertiary);
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border);
          padding-top: 12px;
          margin-top: 4px;
          flex-shrink: 0; /* Meta stays fixed */
        }

        .notif-inner-actions {
          display: flex;
          gap: 10px;
          flex-shrink: 0; /* Buttons stay fixed at bottom */
          margin-top: 4px;
        }

        .notif-inner-actions button {
          flex: 1;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      <div className="modal-overlay" onClick={onClose}>
        <div className="modal notif-panel glass" onClick={(e) => e.stopPropagation()} style={{ position: "relative" }}>
          
          {/* Main Panel Content */}
          <button className="modal-close" onClick={onClose} aria-label="Close notifications">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="notif-panel-head">
            <div>
              <h3>Notifications</h3>
              <p className="notif-panel-sub">
                {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
              </p>
            </div>
            {unreadCount > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={markAllRead}>
                Mark all read
              </button>
            )}
          </div>

          <div className="notif-tabs">
            {TYPE_FILTERS.map((t) => (
              <button
                key={t.id}
                className={`notif-tab ${filter === t.id ? "active" : ""}`}
                onClick={() => setFilter(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="notif-list">
            {visible.length === 0 ? (
              <div className="empty-state" style={{ padding: "40px 20px" }}>
                <p>No notifications here yet.</p>
              </div>
            ) : (
              visible.map((n) => (
                <button
                  key={n.id}
                  className={`notif-item ${isUnread(n.id) ? "unread" : ""}`}
                  onClick={() => handleNotificationClick(n)}
                >
                  <div className={`notif-icon notif-icon-${n.type}`}>
                    <TypeIcon type={n.type} />
                  </div>
                  <div className="notif-body">
                    <strong>{n.title}</strong>
                    <p>{n.body}</p>
                    <span className="notif-meta">{timeAgo(n.date)}</span>
                  </div>
                  {isUnread(n.id) && <span className="notif-unread-dot" />}
                </button>
              ))
            )}
          </div>

          {/* INNER MODAL OVERLAY */}
          {selectedNotif && (
            <div className="notif-inner-overlay" onClick={(e) => { e.stopPropagation(); setSelectedNotif(null); }}>
              <div className="notif-inner-modal" onClick={(e) => e.stopPropagation()}>
                
                <div className="notif-inner-header">
                  <div className={`notif-icon notif-icon-${selectedNotif.type}`}>
                    <TypeIcon type={selectedNotif.type} />
                  </div>
                  <h3 className="notif-inner-title">{selectedNotif.title}</h3>
                </div>

                <div className="notif-inner-body">
                  {selectedNotif.body}
                </div>

                <div className="notif-inner-meta">
                  <span>{timeAgo(selectedNotif.date)}</span>
                  <span style={{ textTransform: 'capitalize' }}>{selectedNotif.type}</span>
                </div>

                <div className="notif-inner-actions">
                  <button 
                    className="btn btn-outline" 
                    onClick={() => setSelectedNotif(null)}
                  >
                    Close
                  </button>
                  
                  {selectedNotif.actionUrl && (
                    <button 
                      className="btn btn-primary" 
                      onClick={handleActionClick}
                    >
                      {selectedNotif.actionLabel || "Go to App"}
                    </button>
                  )}
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default NotificationPanel;
