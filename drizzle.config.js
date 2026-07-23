import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";
import { normalizeDatabaseUrl } from "./src/lib/database-url.js";

dotenv.config({ path: ".env.local" });
dotenv.config();

const databaseUrl = normalizeDatabaseUrl(process.env.DATABASE_URL);

export default defineConfig({
  schema: "./src/db/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
