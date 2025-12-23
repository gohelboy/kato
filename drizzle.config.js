import { defineConfig } from "drizzle-kit";
const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://postgres.chjhmoszwdbmdisjrhga:YVATn1eEN8jfQTWM@aws-1-ap-south-1.pooler.supabase.com:6543/postgres";
export default defineConfig({
  schema: "./src/db/schema.js",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
