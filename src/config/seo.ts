import type { Metadata } from "next";

/**
 * Per-page head tags.
 * `/` and `/privatnost`: team-inputs/seo-content.md (verbatim).
 * `/usluge`, `/reference`, `/kontakt`: seo-content.md predates these pages, so title and
 * description come verbatim from the frozen design's own <title> / <meta name="description">.
 * og:image is left out until /og/ionie-og-1200x630.jpg exists (seo-content.md TODO); a tag
 * pointing at a missing file would be worse than none.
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
    title: "Usluge i cijene · ionie",
    description:
      "Web od 750 €. Cijeli put do upita, sa stranicom, videom, mrežama, oglasima i prihvatom upita, od 1.690 €. Cijene su konačne, s PDV-om.",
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

export function pageMetadata(path: PagePath): Metadata {
  const { title, description } = pages[path];
  const url = `${SITE_ORIGIN}${path === "/" ? "/" : path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { hr: url, "x-default": url } },
    openGraph: { type: "website", locale: "hr_HR", siteName: "ionie", url, title, description },
    twitter: { title, description },
  };
}
