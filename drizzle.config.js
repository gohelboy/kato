import { defineConfig } from "drizzle-kit";
import { resolveDatabaseUrl } from "./src/lib/database-url.js";

export default defineConfig({
  schema: "./src/db/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: resolveDatabaseUrl(),
  },
});
