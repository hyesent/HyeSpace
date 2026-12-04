import { useMemo, useState, useEffect, useCallback } from "react";
import { useStore } from "../context/StoreContext";
import { apps } from "../data/apps";
import { manualNotifications } from "../data/notifications";

// ==================== NOTIFICATIONS HOOK ====================

const getStorageKey = (userId) =>
  userId ? `hyespace-notif-read-${userId}` : "hyespace-notif-read-guest";

const loadReadIds = (userId) => {
  try {
    return new Set(
      JSON.parse(localStorage.getItem(getStorageKey(userId)) || "[]")
    );
  } catch {
    return new Set();
  }
};

const saveReadIds = (userId, ids) => {
  try {
    localStorage.setItem(getStorageKey(userId), JSON.stringify([...ids]));
  } catch {
    /* ignore quota errors */
  }
};

// Update + new-app notifications derived from apps.js
const buildAppNotifications = () => {
  const now = Date.now();
  const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
  const list = [];

  apps.forEach((app) => {
    if (app.isNew && app.lastUpdated) {
      list.push({
        id: `new:${app.id}`,
        type: "new",
        title: `New app: ${app.name}`,
        body: app.shortDescription,
        date: app.lastUpdated,
        actionLabel: "View app",
        actionUrl: `/app/${app.id}`,
      });
    }

    const latest = (app.changelog || [])
      .slice()
      .sort((a, b) => new Date(b.date) - new Date(a.date))[0];

    if (latest && now - new Date(latest.date).getTime() <= THIRTY_DAYS) {
      list.push({
        id: `update:${app.id}:${latest.version}`,
        type: "update",
        title: `${app.name} updated to ${latest.version}`,
        body: latest.notes,
        date: latest.date,
        actionLabel: "See what's new",
        actionUrl: `/app/${app.id}`,
      });
    }
  });

  return list;
};

// Subscription-ending + come-back notifications from live subscriptions
const buildSubscriptionNotifications = (subscriptions = []) => {
  const now = Date.now();
  const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
  const list = [];

  const activeSubs = subscriptions.filter((s) => s.status === "active");
  const pastSubs = subscriptions.filter(
    (s) => s.status !== "active" && s.expires_at
  );

  // Expiring soon (within 7 days, still active)
  activeSubs.forEach((sub) => {
    if (!sub.expires_at) return;
    const expiresAt = new Date(sub.expires_at).getTime();
    const diff = expiresAt - now;
    if (diff > 0 && diff <= SEVEN_DAYS) {
      const app = apps.find((a) => a.id === sub.app_id);
      const appName = app?.name || sub.app_id;
      list.push({
        id: `sub-expiring:${sub.id}`,
        type: "subscription",
        title: `Your ${appName} subscription ends soon`,
        body: `Renews on ${new Date(sub.expires_at).toLocaleDateString()}. Tap to renew.`,
        date: sub.expires_at,
        actionLabel: "Renew",
        actionUrl: `/app/${sub.app_id}`,
      });
    }
  });

  // Come back — had subs, none active
  if (activeSubs.length === 0 && pastSubs.length > 0) {
    const recent = pastSubs
      .slice()
      .sort((a, b) => new Date(b.expires_at) - new Date(a.expires_at))[0];
    const app = apps.find((a) => a.id === recent.app_id);
    const appName = app?.name || recent.app_id;
    list.push({
      id: `come-back:${recent.id}`,
      type: "subscription",
      title: `Come back to ${appName}`,
      body: `Your ${appName} subscription has ended. Resubscribe to keep your access.`,
      date: recent.expires_at || recent.created_at,
      actionLabel: "Resubscribe",
      actionUrl: `/app/${recent.app_id}`,
    });
  }

  return list;
};

export const useNotifications = () => {
  const { user, subscriptions } = useStore();
  const [readIds, setReadIds] = useState(() => loadReadIds(user?.id));

  useEffect(() => {
    setReadIds(loadReadIds(user?.id));
  }, [user?.id]);

  const notifications = useMemo(() => {
    const manual = (manualNotifications || []).map((n) => ({ ...n, source: "manual" }));
    const appNotifs = buildAppNotifications();
    const subNotifs = buildSubscriptionNotifications(subscriptions);

    return [...manual, ...appNotifs, ...subNotifs].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
  }, [subscriptions]);

  const unread = useMemo(
    () => notifications.filter((n) => !readIds.has(n.id)),
    [notifications, readIds]
  );

  const markRead = useCallback(
    (id) => {
      setReadIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        saveReadIds(user?.id, next);
        return next;
      });
    },
    [user?.id]
  );

  const markAllRead = useCallback(() => {
    setReadIds(() => {
      const next = new Set(notifications.map((n) => n.id));
      saveReadIds(user?.id, next);
      return next;
    });
  }, [notifications, user?.id]);

  return {
    notifications,
    unreadCount: unread.length,
    isUnread: (id) => !readIds.has(id),
    markRead,
    markAllRead,
  };
};
