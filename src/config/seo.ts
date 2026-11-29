import type { Metadata } from "next";

/**
 * Per-page head tags.
 * `/` and `/privatnost`: team-inputs/seo-content.md (verbatim).
 * `/usluge`, `/reference`, `/kontakt`: seo-content.md predates these pages, so title and
 * description come verbatim from the frozen design's own <title> / <meta name="description">.
 * og:image is the static card public/og/ionie-og-1200x630.jpg (scripts/build-og.mjs).
 * No prices anywhere (Juraj 22:02: "makni cijene sa stranice"): not in descriptions, OG or JSON-LD.
 */
export const SITE_ORIGIN = "https://ionie.io";

/** Only the production deployment may be indexed; every preview carries noindex, nofollow (AC-18). */
export const isProduction = process.env.VERCEL_ENV === "production";

export const pages = {
  "/": {
    title: "Izrada web stranica | ionie: prodajni prostor, online",
    description:
      "Izrada web stranica, video, mreže i oglasi — u ionieu radimo cijeli put do upita. Brzo, uz AI, dovršeno rukom. Napišite što trebate. Odgovaramo e-mailom.",
  },
  "/usluge": {
    title: "Usluge · ionie",
    description:
      "Web ili cijeli put do upita: stranica, video, mreže, oglasi i prihvat upita. Cijenu dobivate u ponudi nakon kratkog razgovora.",
  },
  "/reference": {
    title: "Reference — ionie",
    description: "Stranice koje smo izradili: pd-aktivnatura.hr i odvis.hr. Otvorite ih i pogledajte kako rade.",
  },
  "/kontakt": {
    title: "Kontakt · ionie",
    description: "Napišite što trebate: web stranicu, Cijeli put ili mjesečnu brigu. Odgovaramo e-mailom.",
  },
  "/privatnost": {
    title: "Obavijest o privatnosti | ionie",
    description:
      "Podatke iz obrasca na ionie.io (ime, e-mail i poruku) koristimo samo da odgovorimo na upit, ne za marketing. Vaša prava i pravo na pritužbu AZOP-u.",
  },
} as const satisfies Record<string, { title: string; description: string }>;

export type PagePath = keyof typeof pages;

export const OG_IMAGE = {
  url: `${SITE_ORIGIN}/og/ionie-og-1200x630.jpg`,
  width: 1200,
  height: 630,
  alt: "ionie — Prodajni prostor, online.",
} as const;

/**
 * JSON-LD for `/`: Organization + WebSite from seo-content.md, minus the "studio" wording
 * (Juraj banned studio framing) and minus anything not in the sources: no address, e-mail,
 * phone, founding date, sameAs, offers or prices. The description is the home hero lead.
 */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: "ionie",
      url: `${SITE_ORIGIN}/`,
      description: "Radimo cijeli put do upita: stranicu, video, mreže i oglase.",
      founder: { "@type": "Person", name: "Juraj Vešligaj" },
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_ORIGIN}/#logo`,
        url: `${SITE_ORIGIN}/og/logo-lockup.png`,
        contentUrl: `${SITE_ORIGIN}/og/logo-lockup.png`,
        width: 1024,
        height: 305,
        caption: "ionie",
      },
      image: { "@type": "ImageObject", url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: "ionie",
      inLanguage: "hr",
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    },
  ],
} as const;

export function pageMetadata(path: PagePath): Metadata {
  const { title, description } = pages[path];
  const url = `${SITE_ORIGIN}${path === "/" ? "/" : path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { hr: url, "x-default": url } },
    openGraph: { type: "website", locale: "hr_HR", siteName: "ionie", url, title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }] },
  };
}
