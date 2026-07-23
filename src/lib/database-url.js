/**
 * Normalize and fix Supabase/Postgres connection strings from .env files.
 */
export function normalizeDatabaseUrl(rawUrl) {
  if (!rawUrl) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env.local — see SUPABASE_SETUP.md."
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

  url = encodeDatabasePasswordIfNeeded(url);

  if (!url.startsWith("postgresql://") && !url.startsWith("postgres://")) {
    throw new Error(
      "DATABASE_URL must start with postgresql://. Check .env.local for a malformed value."
    );
  }

  if (url.includes("pooler.supabase.com") && !url.includes("pgbouncer=true")) {
    url += (url.includes("?") ? "&" : "?") + "pgbouncer=true";
  }

  return url;
}

function encodeDatabasePasswordIfNeeded(url) {
  try {
    new URL(url);
    return url;
  } catch {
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
    const password = credentials.slice(colonIndex + 1);
    const encodedPassword = encodeURIComponent(password);

    return `${schemeMatch[0]}${user}:${encodedPassword}@${hostAndRest}`;
  }
}
