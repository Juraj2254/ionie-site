import type { Metadata } from "next";

/**
 * Per-page head tags, verbatim from the C2 design pages / copy.md.
 * og:image is public/og/ionie-og-1200x630.jpg (og-lockup, 1200×630).
 */
export const SITE_ORIGIN = "https://ionie.io";

/** Only the production deployment may be indexed; every preview carries noindex, nofollow (AC-18). */
export const isProduction =
  process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_IONIE_PRODUCTION === "true";

export const pages = {
  "/": {
    title: "ionie: prodajni prostor, online",
    description:
      "Radimo cijeli put do upita: stranicu, video, mreže i oglase. Napišite što trebate, odgovaramo e-mailom.",
  },
  "/usluge": {
    title: "Paketi Web i Cijeli put | ionie",
    description:
      "Brže do novih klijenata. Web je gotov u 7 dana, a Cijeli put dodaje video, mreže i oglase. Cijenu dobivate u ponudi.",
  },
  "/reference": {
    title: "Reference | ionie",
    description:
      "Novi klijenti, brže. Pogledajte radove na koje smo ponosni: pd-aktivnatura.hr i odvis.hr.",
  },
  "/kontakt": {
    title: "Kontakt | ionie",
    description: "Prvi korak do novih klijenata je jedna poruka. Napišite što trebate ili dogovorite poziv.",
  },
  "/privatnost": {
    title: "Obavijest o privatnosti · ionie",
    description:
      "Kako obrađujemo ime, e-mail i poruku iz obrasca na ionie.io: svrha, pravna osnova, primatelji, rok čuvanja i vaša prava.",
  },
  "/blog": {
    title: "Blog | ionie",
    description: "Objave ionie. Trenutačno nema objava.",
  },
} as const satisfies Record<string, { title: string; description: string }>;

export type PagePath = keyof typeof pages;

export const OG_IMAGE = {
  url: `${SITE_ORIGIN}/og/ionie-og-1200x630.jpg`,
  width: 1200,
  height: 630,
  alt: "ionie — Prodajni prostor, online.",
} as const;

/** JSON-LD for `/`: Organization + WebSite. No personal name, address, offers or prices. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: "ionie",
      url: `${SITE_ORIGIN}/`,
      description: "Radimo cijeli put do upita: stranicu, video, mreže i oglase.",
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
