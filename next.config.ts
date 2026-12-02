import type { NextConfig } from "next";

const isCloudflareBuild = process.env.IONIE_CLOUDFLARE_BUILD === "1";

const nextConfig: NextConfig = {
  /** Old static-site URLs (frozen design) keep working: /privatnost.html and any .../index.html. */
  async redirects() {
    return [
      { source: "/privatnost.html", destination: "/privatnost", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*/index.html", destination: "/:path*", permanent: true },
    ];
  },
  cacheComponents: !isCloudflareBuild,
  partialPrefetching: !isCloudflareBuild,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
