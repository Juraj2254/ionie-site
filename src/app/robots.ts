import type { MetadataRoute } from "next";

import { isProduction, SITE_ORIGIN } from "@/config/seo";

/** seo-content.md on production; previews disallow everything on top of the noindex meta. */
export default function robots(): MetadataRoute.Robots {
  if (!isProduction) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
