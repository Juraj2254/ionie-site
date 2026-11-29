import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Old static-site URLs (frozen design) keep working: /privatnost.html and any .../index.html. */
  async redirects() {
    return [
      { source: "/privatnost.html", destination: "/privatnost", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*/index.html", destination: "/:path*", permanent: true },
    ];
  },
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
};

export default nextConfig;
