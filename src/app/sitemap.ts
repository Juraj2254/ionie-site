import type { MetadataRoute } from "next";

import { pages, pageUrl, type PagePath } from "@/config/seo";

/** Croatian is the default. The noindex article templates stay out of the sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pages) as PagePath[]).flatMap((path) => {
    const hrUrl = pageUrl(path, "hr");
    if (path === "/blog") return [{ url: hrUrl }];

    const enUrl = pageUrl(path, "en");
    const languages = { hr: hrUrl, en: enUrl, "x-default": hrUrl };
    return [
      { url: hrUrl, alternates: { languages } },
      { url: enUrl, alternates: { languages } },
    ];
  });
}
