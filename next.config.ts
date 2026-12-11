import type { NextConfig } from "next";

const isCloudflareBuild = process.env.IONIE_CLOUDFLARE_BUILD === "1";

const nextConfig: NextConfig = {
  /** The Croatian site and the /en tree are gone. Their addresses lead to the new English pages. */
  async redirects() {
    const moved: [string, string][] = [
      ["/en", "/"],
      ["/usluge", "/services"],
      ["/en/usluge", "/services"],
      ["/reference", "/work"],
      ["/en/reference", "/work"],
      ["/reference/:slug", "/work/:slug"],
      ["/en/reference/:slug", "/work/:slug"],
      ["/kontakt", "/contact"],
      ["/en/kontakt", "/contact"],
      ["/privatnost", "/privacy"],
      ["/en/privatnost", "/privacy"],
      ["/privatnost.html", "/privacy"],
      ["/blog", "/"],
      ["/blog/:path*", "/"],
      ["/index.html", "/"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  cacheComponents: !isCloudflareBuild,
  partialPrefetching: !isCloudflareBuild,
  turbopack: {
    rules: {
      // Tailwind reads the plain stylesheets. CSS Modules are left to Next, or their class names come back empty.
      "*.css": {
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
