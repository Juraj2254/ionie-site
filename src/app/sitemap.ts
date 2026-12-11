import type { MetadataRoute } from "next";

import { SITEMAP_PATHS } from "@/config/seo";
import { SITE_ORIGIN } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.map((path) => ({ url: `${SITE_ORIGIN}${path === "/" ? "" : path}` }));
}
