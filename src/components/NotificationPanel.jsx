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
  { id: "subscription", label: "Subscriptions" },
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
  const { notifications, unreadCount, isUnread, markRead, markAllRead } =
    useNotifications();
  const [filter, setFilter] = useState("all");

  if (!isOpen) return null;

  const visible =
    filter === "all"
      ? notifications
      : notifications.filter((n) => n.type === filter);

  const handleClick = (n) => {
    markRead(n.id);
    if (n.actionUrl) {
      navigate(n.actionUrl);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      {/* Added the 'glass' class here for the blurred glass effect */}
      <div className="modal notif-panel glass" onClick={(e) => e.stopPropagation()}>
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
              {unreadCount > 0
                ? `${unreadCount} unread`
                : "You're all caught up"}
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
                onClick={() => handleClick(n)}
              >
                <div className={`notif-icon notif-icon-${n.type}`}>
                  <TypeIcon type={n.type} />
                </div>
                <div className="notif-body">
                  <strong>{n.title}</strong>
                  <p>{n.body}</p>
                  <span className="notif-meta">
                    {timeAgo(n.date)}
                    {n.actionLabel && ` · ${n.actionLabel} →`}
                  </span>
                </div>
                {isUnread(n.id) && <span className="notif-unread-dot" />}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;
