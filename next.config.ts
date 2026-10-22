import type { NextConfig } from "next";

// Treatment and healer pages keep their original URLs as real pages (app/[slug]).
// The old section pages now live on the one-page site, so they redirect to their section.
const sectionPages: Record<string, string> = {
  service: "service",
  packages: "packages",
  course: "course",
  charity: "course",
  detox: "detox",
  compassion: "compassion",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [75],
    // Sources are pre-sized to ≤1200px (scripts/optimize-assets.mjs), so fewer
    // breakpoints = fewer optimized variants generated and cached on Vercel.
    deviceSizes: [640, 828, 1080, 1200],
    imageSizes: [64, 128, 256, 384],
    // File names never change in place (new photo → new name), so cache for 31 days.
    minimumCacheTTL: 2678400,
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    return [
      ...Object.entries(sectionPages).map(([slug, id]) => ({
        source: `/${slug}`,
        destination: `/#${id}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
