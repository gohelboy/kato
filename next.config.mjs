/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  // Optimize images
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Bundle optimization
  experimental: {
    optimizePackageImports: ["ol"],
  },
};

export default nextConfig;
