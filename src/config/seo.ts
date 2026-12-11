import type { Metadata } from "next";

import { SITE_ORIGIN } from "@/config/site";

/** Only the production deployment may be indexed. Every preview carries noindex. */
export const isProduction =
  process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_IONIE_PRODUCTION === "true";

export const SITE_DESCRIPTION =
  "ionie builds 3D motion websites for service businesses. Each one starts from the sentence that sets you apart and ends on a call button.";

/** Every page that should be in the sitemap. Add a page here when you add its folder. */
export const SITEMAP_PATHS = [
  "/",
  "/work",
  "/work/fallow",
  "/work/halfhour",
  "/work/headroom",
  "/work/pd-aktivnatura",
  "/work/odvis",
  "/services",
  "/contact",
  "/privacy",
] as const;

/** Head tags for one page: `export const metadata = pageMetadata({ path: "/services", title: "Services", description: "…" })`. */
export function pageMetadata({ path, title, description = SITE_DESCRIPTION }: { path: string; title?: string; description?: string }): Metadata {
  const full = title ? `${title} | ionie` : "ionie: motion that makes the phone ring";
  const url = `${SITE_ORIGIN}${path === "/" ? "" : path}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_GB", siteName: "ionie", url, title: full, description },
    twitter: { card: "summary_large_image", title: full, description },
  };
}

/** JSON-LD for the home page. No personal name, no address, no prices. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: "ionie", url: `${SITE_ORIGIN}/`, description: SITE_DESCRIPTION, logo: `${SITE_ORIGIN}/logo/primary.svg` },
    { "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, url: `${SITE_ORIGIN}/`, name: "ionie", inLanguage: "en", publisher: { "@id": `${SITE_ORIGIN}/#organization` } },
  ],
} as const;
