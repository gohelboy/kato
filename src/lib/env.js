import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

/** @type {Record<string, string>} */
let fileConfig = {};

try {
  fileConfig = require("../../env.config.js").default ?? {};
} catch {
  // Local-only secrets file. Production can use platform env vars.
}

function pick(fileValue, envValue) {
  const fromFile = typeof fileValue === "string" ? fileValue.trim() : fileValue;
  if (fromFile) return fromFile;

  const fromEnv = typeof envValue === "string" ? envValue.trim() : envValue;
  return fromEnv || "";
}

export const env = {
  supabaseUrl: pick(
    fileConfig.supabaseUrl,
    process.env.NEXT_PUBLIC_SUPABASE_URL,
  ),
  supabaseAnonKey: pick(
    fileConfig.supabaseAnonKey,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  ),
  supabaseServiceRoleKey: pick(
    fileConfig.supabaseServiceRoleKey,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
  ),
  supabaseDbPassword: pick(
    fileConfig.supabaseDbPassword,
    process.env.SUPABASE_DB_PASSWORD,
  ),
  supabasePoolerRegion: pick(
    fileConfig.supabasePoolerRegion,
    process.env.SUPABASE_POOLER_REGION,
  ),
  databaseUrl: pick(fileConfig.databaseUrl, process.env.DATABASE_URL),
};

export function getSupabaseProjectRefFromEnv() {
  const match = env.supabaseUrl.match(/^https:\/\/([^.]+)\.supabase\.co\/?$/);
  return match?.[1] ?? "";
}

export function hasEnvConfigFile() {
  return Object.keys(fileConfig).length > 0;
}
