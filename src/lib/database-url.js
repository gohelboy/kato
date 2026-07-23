import { env, getSupabaseProjectRefFromEnv } from "./env.js";

const DEFAULT_POOLER_REGION = "ap-southeast-1";

export function getSupabaseProjectRef() {
  const fromEnv = process.env.SUPABASE_PROJECT_REF?.trim();
  if (fromEnv) return fromEnv;

  const projectRef = getSupabaseProjectRefFromEnv();
  return projectRef || null;
}

export function buildSupabasePoolerUrl({
  projectRef,
  password,
  region = env.supabasePoolerRegion || DEFAULT_POOLER_REGION,
}) {
  if (!projectRef || !password) {
    throw new Error(
      "Missing Supabase project ref or database password for pooler URL.",
    );
  }

  const encodedPassword = encodeURIComponent(password);
  return `postgresql://postgres.${projectRef}:${encodedPassword}@aws-0-${region}.pooler.supabase.com:6543/postgres?pgbouncer=true`;
}

export function resolveDatabaseUrl() {
  if (env.supabaseDbPassword) {
    const projectRef = getSupabaseProjectRef();
    if (!projectRef) {
      throw new Error(
        "supabaseDbPassword is set in env.config.js but supabaseUrl is invalid.",
      );
    }

    return buildSupabasePoolerUrl({
      projectRef,
      password: env.supabaseDbPassword,
    });
  }

  if (env.databaseUrl) {
    return normalizeDatabaseUrl(env.databaseUrl);
  }

  throw new Error(
    "Database is not configured. Add supabaseDbPassword or databaseUrl to env.config.js.",
  );
}

export function normalizeDatabaseUrl(rawUrl) {
  if (!rawUrl) {
    throw new Error(
      "databaseUrl is not set. Add it to env.config.js — see env.config.example.js.",
    );
  }

  let url = rawUrl.trim();

  while (url.startsWith("DATABASE_URL=")) {
    url = url.replace(/^DATABASE_URL=/, "");
  }

  if (
    (url.startsWith('"') && url.endsWith('"')) ||
    (url.startsWith("'") && url.endsWith("'"))
  ) {
    url = url.slice(1, -1);
  }

  url = encodeDatabasePassword(url);

  if (!url.startsWith("postgresql://") && !url.startsWith("postgres://")) {
    throw new Error(
      "databaseUrl must start with postgresql://. Check env.config.js.",
    );
  }

  if (url.includes("pooler.supabase.com") && !url.includes("pgbouncer=true")) {
    url += (url.includes("?") ? "&" : "?") + "pgbouncer=true";
  }

  return url;
}

function encodeDatabasePassword(url) {
  const schemeMatch = url.match(/^(postgres(?:ql)?:\/\/)/);
  if (!schemeMatch) {
    return url;
  }

  const afterScheme = url.slice(schemeMatch[0].length);
  const atIndex = afterScheme.lastIndexOf("@");
  if (atIndex === -1) {
    return url;
  }

  const credentials = afterScheme.slice(0, atIndex);
  const hostAndRest = afterScheme.slice(atIndex + 1);
  const colonIndex = credentials.indexOf(":");

  if (colonIndex === -1) {
    return url;
  }

  const user = credentials.slice(0, colonIndex);
  const rawPassword = credentials.slice(colonIndex + 1);

  let password = rawPassword;
  try {
    password = decodeURIComponent(rawPassword);
  } catch {
    password = rawPassword;
  }

  return `${schemeMatch[0]}${user}:${encodeURIComponent(password)}@${hostAndRest}`;
}

export function getDatabaseHost(url) {
  try {
    const parsed = new URL(url.replace(/^postgres(ql)?:\/\//, "http://"));
    return parsed.hostname;
  } catch {
    const match = url.match(/@([^/?]+)/);
    return match?.[1] ?? "unknown";
  }
}
