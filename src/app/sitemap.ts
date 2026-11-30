import type { MetadataRoute } from "next";

import { pages, pageUrl, type PagePath } from "@/config/seo";

/** Croatian is the default. The noindex article templates stay out of the sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pages) as PagePath[]).flatMap((path) => {
    const languages = { hr: pageUrl(path, "hr"), en: pageUrl(path, "en"), "x-default": pageUrl(path, "hr") };
    return [
      { url: pageUrl(path, "hr"), alternates: { languages } },
      { url: pageUrl(path, "en"), alternates: { languages } },
    ];
  });
}
