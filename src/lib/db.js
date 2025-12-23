import * as schema from "@/db/schema";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

// Get database connection string from Supabase URL
// Supports both direct connection (port 5432) and connection pooling (port 6543)
function getDatabaseUrl() {
  let url =
    process.env.DATABASE_URL ||
    "postgresql://postgres.chjhmoszwdbmdisjrhga:YVATn1eEN8jfQTWM@aws-1-ap-south-1.pooler.supabase.com:6543/postgres";

  // Fix: Remove "DATABASE_URL=" prefix if present (common .env file issue)
  if (url.startsWith("DATABASE_URL=")) {
    url = url.replace(/^DATABASE_URL=/, "");
  }

  // Remove surrounding quotes if present
  url = url.trim();
  if (
    (url.startsWith('"') && url.endsWith('"')) ||
    (url.startsWith("'") && url.endsWith("'"))
  ) {
    url = url.slice(1, -1);
  }

  // Ensure pgbouncer=true is added for Session Pooler connections
  if (url.includes("pooler.supabase.com") && !url.includes("pgbouncer=true")) {
    url += (url.includes("?") ? "&" : "?") + "pgbouncer=true";
  }

  return url;
}

// Initialize database connection
const connectionString = getDatabaseUrl();

// Disable prefetch as it is not supported for "Transaction" pool mode
// Connection options optimized for Supabase Session Pooler
const client = postgres(connectionString, {
  prepare: false,
  max: 1, // Use single connection for serverless/API routes
  idle_timeout: 20,
  connect_timeout: 30, // Increased timeout for initial connection
  onnotice: () => {}, // Suppress notices
  transform: {
    undefined: null, // Transform undefined to null
  },
});

export const db = drizzle(client, { schema });
