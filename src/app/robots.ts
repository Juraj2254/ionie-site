import type { MetadataRoute } from "next";

import { isProduction } from "@/config/seo";
import { SITE_ORIGIN } from "@/config/site";

/** Previews disallow everything, on top of the noindex meta. */
export default function robots(): MetadataRoute.Robots {
  if (!isProduction) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_ORIGIN}/sitemap.xml` };
}
