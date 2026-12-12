import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  compress: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 60 * 60 * 24 * 30 },
  experimental: { optimizePackageImports: ["framer-motion"] },
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  // Static media in /public: cache for a day, serve stale for a week while revalidating (files can be swapped by name).
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return ["agenda", "idols", "gallery", "brand", "people", "photos", "mascot"].map((d) => ({ source: `/${d}/:path*`, headers: cache }));
  },
  async redirects() {
    return [
      { source: "/", destination: "/hi", permanent: false },
      // pages that were merged keep working
      { source: "/:lang/leadership", destination: "/:lang/about#leadership", permanent: true },
      { source: "/:lang/organisation", destination: "/:lang/about#organisation", permanent: true },
      { source: "/:lang/initiatives", destination: "/:lang/ideology#initiatives", permanent: true },
      { source: "/:lang/news", destination: "/:lang/views", permanent: true },
      { source: "/:lang/articles", destination: "/:lang/views", permanent: true },
      { source: "/:lang/contribute", destination: "/:lang/join?tab=contribute", permanent: true },
    ];
  },
};
export default config;
