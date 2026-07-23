import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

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
