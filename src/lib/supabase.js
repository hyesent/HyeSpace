import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Keep the app shell renderable in a fresh checkout without environment
// variables. Auth and shared backend actions still require real Vercel envs.
export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const supabase = createClient(
  supabaseUrl || "https://hyespace-unconfigured.supabase.co",
  supabaseAnonKey || "hyespace-public-anon-key-not-configured"
);
