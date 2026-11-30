import type { MetadataRoute } from "next";

import { pages, SITE_ORIGIN } from "@/config/seo";

/**
 * Production sitemap: the routes in seo.ts (including /blog), no lastmod until go-live
 * (seo-content.md). seo-content.md listed only / and /privatnost because it predates
 * the /usluge, /reference and /kontakt pages; those now exist and are linked from the nav.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((path) => ({ url: `${SITE_ORIGIN}${path === "/" ? "/" : path}` }));
}
