import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

if (!env.supabaseUrl || !env.supabaseAnonKey) {
  throw new Error(
    "Missing Supabase config. Add supabaseUrl and supabaseAnonKey to env.config.js.",
  );
}

export const supabase = createClient(env.supabaseUrl, env.supabaseAnonKey);

export function createServerSupabaseClient() {
  if (!env.supabaseUrl || !env.supabaseServiceRoleKey) {
    throw new Error(
      "Missing Supabase server config. Add supabaseServiceRoleKey to env.config.js.",
    );
  }

  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
