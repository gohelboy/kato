import * as schema from "@/db/schema";
import { normalizeDatabaseUrl } from "@/lib/database-url";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const connectionString = normalizeDatabaseUrl(process.env.DATABASE_URL);

const client = postgres(connectionString, {
  prepare: false,
  max: 1,
  idle_timeout: 20,
  connect_timeout: 30,
  onnotice: () => {},
  transform: {
    undefined: null,
  },
});

export const db = drizzle(client, { schema });
