import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

/** @type {Record<string, string>} */
let fileConfig = {};

try {
  fileConfig = require("./env.config.js").default ?? {};
} catch {
  // Optional when using platform env vars.
}

function pick(fileValue, envValue) {
  const fromFile = typeof fileValue === "string" ? fileValue.trim() : fileValue;
  if (fromFile) return fromFile;

  const fromEnv = typeof envValue === "string" ? envValue.trim() : envValue;
  return fromEnv || "";
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["ol"],
  },
  env: {
    NEXT_PUBLIC_SUPABASE_URL: pick(
      fileConfig.supabaseUrl,
      process.env.NEXT_PUBLIC_SUPABASE_URL,
    ),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: pick(
      fileConfig.supabaseAnonKey,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    ),
  },
};

export default nextConfig;
