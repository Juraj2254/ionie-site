import type { MetadataRoute } from "next";

import { pages, SITE_ORIGIN, type PagePath } from "@/config/seo";

function url(path: PagePath, locale: "hr" | "en"): string {
  return `${SITE_ORIGIN}${locale === "en" ? `/en${path}` : path}`;
}

/** Croatian is the default. The noindex article templates stay out of the sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pages) as PagePath[]).flatMap((path) => {
    const languages = { hr: url(path, "hr"), en: url(path, "en"), "x-default": url(path, "hr") };
    return [
      { url: url(path, "hr"), alternates: { languages } },
      { url: url(path, "en"), alternates: { languages } },
    ];
  });
}
