import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";

const StoreContext = createContext(null);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};

export const StoreProvider = ({ children }) => {
  // Theme
  const [theme, setTheme] = useState(() => localStorage.getItem("hyespace-theme") || "dark");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("hyespace-theme", theme);
  }, [theme]);
  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  // Authentication
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const fetchProfile = useCallback(async (userId) => {
    if (!userId) return;
    const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).single();
    if (!error) setProfile(data);
  }, []);

  useEffect(() => {
    let alive = true;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!alive) return;
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      setAuthLoading(false);
    }).catch(() => {
      if (alive) setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      else setProfile(null);
    });
    return () => { alive = false; listener?.subscription.unsubscribe(); };
  }, [fetchProfile]);

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) showToast(error.message || "Unable to start sign in");
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  // Subscriptions
  const [subscriptions, setSubscriptions] = useState([]);
  const [subsLoading, setSubsLoading] = useState(false);
  const fetchSubscriptions = useCallback(async () => {
    if (!user) return;
    setSubsLoading(true);
    const { data } = await supabase.from("subscriptions").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
    setSubscriptions(data || []);
    setSubsLoading(false);
  }, [user]);
  useEffect(() => {
    if (user) fetchSubscriptions();
    else setSubscriptions([]);
  }, [user, fetchSubscriptions]);

  // Wishlist
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("hyespace-wishlist") || "[]"));
  useEffect(() => localStorage.setItem("hyespace-wishlist", JSON.stringify(wishlist)), [wishlist]);
  const toggleWishlist = (appId) => setWishlist((prev) => prev.includes(appId) ? prev.filter((id) => id !== appId) : [...prev, appId]);
  const isWishlisted = (appId) => wishlist.includes(appId);

  // Wishlist drawer (NEW)
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const openWishlist = () => setIsWishlistOpen(true);
  const closeWishlist = () => setIsWishlistOpen(false);

  // Download counters (local to this browser as before)
  const [downloadCounts, setDownloadCounts] = useState(() => JSON.parse(localStorage.getItem("hyespace-downloads") || "{}"));
  useEffect(() => localStorage.setItem("hyespace-downloads", JSON.stringify(downloadCounts)), [downloadCounts]);
  const incrementDownload = (appId) => setDownloadCounts((prev) => ({ ...prev, [appId]: (prev[appId] || 0) + 1 }));

  // Shared community ratings and written reviews (Supabase)
  const [reviewStats, setReviewStats] = useState({});
  const [userReviews, setUserReviews] = useState({});
  const [appReviews, setAppReviews] = useState({});
  const [reviewLoading, setReviewLoading] = useState({});
  const [reviewPageInfo, setReviewPageInfo] = useState({});

  const refreshReviewStats = useCallback(async () => {
    const { data, error } = await supabase.from("app_reviews").select("id,app_id,user_id,rating,review,display_name,created_at,updated_at");
    if (error) {
      console.warn("Shared reviews are unavailable. Apply the Supabase app_reviews migration to enable them.", error.message);
      return;
    }
    const nextStats = {};
    const nextMine = {};
    (data || []).forEach((row) => {
      if (!nextStats[row.app_id]) nextStats[row.app_id] = { total: 0, sum: 0, distribution: [0, 0, 0, 0, 0] };
      const entry = nextStats[row.app_id];
      entry.total += 1;
      entry.sum += row.rating;
      entry.distribution[row.rating - 1] += 1;
      if (user?.id && row.user_id === user.id) nextMine[row.app_id] = row;
    });
    Object.keys(nextStats).forEach((id) => {
      const entry = nextStats[id];
      nextStats[id] = { ...entry, average: entry.total ? entry.sum / entry.total : 0 };
      delete nextStats[id].sum;
    });
    setReviewStats(nextStats);
    setUserReviews(nextMine);
  }, [user?.id]);

  useEffect(() => { refreshReviewStats(); }, [refreshReviewStats]);

  const fetchAppReviews = useCallback(async (appId, page = 0, append = false, sort = "newest") => {
    setReviewLoading((prev) => ({ ...prev, [appId]: true }));
    const orderColumn = sort === "newest" ? "created_at" : "rating";
    const ascending = sort === "lowest";
    const from = Math.max(0, page) * 20;
    const { data, error, count } = await supabase
      .from("app_reviews")
      .select("id,app_id,user_id,rating,review,display_name,created_at,updated_at", { count: "exact" })
      .eq("app_id", appId)
      .order(orderColumn, { ascending })
      .order("created_at", { ascending: false })
      .range(from, from + 19);
    if (error) {
      setReviewLoading((prev) => ({ ...prev, [appId]: false }));
      return { error };
    }
    setAppReviews((prev) => {
      const existing = append ? (prev[appId] || []) : [];
      const seen = new Set(existing.map((item) => item.id));
      return { ...prev, [appId]: [...existing, ...(data || []).filter((item) => !seen.has(item.id))] };
    });
    setReviewPageInfo((prev) => ({
      ...prev,
      [appId]: { count: count ?? (data || []).length, hasMore: from + (data || []).length < (count ?? (data || []).length) },
    }));
    setUserReviews((prev) => {
      const own = (data || []).find((item) => item.user_id === user?.id);
      return own ? { ...prev, [appId]: own } : prev;
    });
    setReviewLoading((prev) => ({ ...prev, [appId]: false }));
    return { data: data || [], count };
  }, [user?.id]);

  const submitAppReview = useCallback(async (appId, rating, reviewText) => {
    if (!user) return { error: new Error("Sign in to rate and review an app.") };
    const cleanReview = String(reviewText || "").trim().slice(0, 2000);
    const displayName = String(
      user.user_metadata?.full_name || user.user_metadata?.name || profile?.display_name || "Hyesent member"
    ).slice(0, 60);
    const { data, error } = await supabase.from("app_reviews").upsert({
      app_id: appId,
      user_id: user.id,
      rating,
      review: cleanReview,
      display_name: displayName,
    }, { onConflict: "app_id,user_id" }).select().single();
    if (error) return { error };
    await Promise.all([refreshReviewStats(), fetchAppReviews(appId)]);
    return { data };
  }, [user, profile, refreshReviewStats, fetchAppReviews]);

  const deleteAppReview = useCallback(async (appId) => {
    if (!user) return { error: new Error("Sign in to manage your review.") };
    const { error } = await supabase.from("app_reviews").delete().eq("app_id", appId).eq("user_id", user.id);
    if (error) return { error };
    setUserReviews((prev) => { const next = { ...prev }; delete next[appId]; return next; });
    await Promise.all([refreshReviewStats(), fetchAppReviews(appId)]);
    return { success: true };
  }, [user, refreshReviewStats, fetchAppReviews]);

  const reportAppReview = useCallback(async (reviewId, reason = "Reported for moderator review") => {
    if (!user) return { error: new Error("Sign in to report a review.") };
    const { error } = await supabase.from("review_reports").insert({ review_id: reviewId, reporter_id: user.id, reason: String(reason).slice(0, 500) });
    return error ? { error } : { success: true };
  }, [user]);

  // Toast
  const [toast, setToast] = useState({ message: "", visible: false });
  const showToast = (message) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast({ message: "", visible: false }), 3000);
  };

  // Onboarding
  const [showOnboarding, setShowOnboarding] = useState(() => !localStorage.getItem("hyespace-onboarding-seen"));
  const dismissOnboarding = () => {
    localStorage.setItem("hyespace-onboarding-seen", "true");
    setShowOnboarding(false);
  };

  const value = {
    theme, toggleTheme,
    user, profile, authLoading, signInWithGoogle, signOut,
    subscriptions, subsLoading, fetchSubscriptions,
    wishlist, toggleWishlist, isWishlisted,
    isWishlistOpen, openWishlist, closeWishlist, // NEW
    downloadCounts, incrementDownload,
    reviewStats, userReviews, appReviews, reviewLoading, reviewPageInfo,
    refreshReviewStats, fetchAppReviews, submitAppReview, deleteAppReview, reportAppReview,
    toast, showToast, showOnboarding, dismissOnboarding,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export default StoreContext;
