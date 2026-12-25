// Supabase se connection. Ye file sirf server par chalti hai.
import { createClient } from "@supabase/supabase-js";

export function db() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("SUPABASE_URL ya SUPABASE_SECRET_KEY .env.local mein nahi hai");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

// Database error ko chupne nahi dena
export function check({ data, error }) {
  if (error) throw error;
  return data;
}