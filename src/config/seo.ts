import type { Metadata } from "next";

/** Per-page head tags for the Croatian default and its English adaptation. */
export const SITE_ORIGIN = "https://ionie.io";

/** Only the production deployment may be indexed; every preview carries noindex, nofollow (AC-18). */
export const isProduction =
  process.env.VERCEL_ENV === "production" || process.env.NEXT_PUBLIC_IONIE_PRODUCTION === "true";

export type Locale = "hr" | "en";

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
    description: "Novi klijenti, brže. Pogledajte radove na koje smo ponosni: pd-aktivnatura.hr i odvis.hr.",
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

export const englishPages = {
  "/": {
    title: "ionie: the sales floor, online",
    description:
      "ionie is a web design studio for websites, video, social media, and ads. Tell us what you need and we will reply by email.",
  },
  "/usluge": {
    title: "Web and Full package | ionie",
    description:
      "Get new clients faster. Web is delivered in 7 days, and Full package adds video, social media, and ads. You receive the price in a quote.",
  },
  "/reference": {
    title: "Work | ionie",
    description: "New clients, faster. See projects we are proud of: pd-aktivnatura.hr and odvis.hr.",
  },
  "/kontakt": {
    title: "Contact | ionie",
    description: "The first step towards new clients is one message. Tell us what you need or book a call.",
  },
  "/privatnost": {
    title: "Privacy notice | ionie",
    description:
      "How we process the name, email, and message submitted through the ionie.io form: purpose, legal basis, recipients, retention, and your rights.",
  },
} as const satisfies Record<Exclude<PagePath, "/blog">, { title: string; description: string }>;

export type PagePath = keyof typeof pages;

export const OG_IMAGE = {
  url: `${SITE_ORIGIN}/og/ionie-og-1200x630.jpg`,
  width: 1200,
  height: 630,
  alt: "ionie — Prodajni prostor, online.",
} as const;

export const EN_OG_IMAGE = {
  url: `${SITE_ORIGIN}/og/ionie-en-og-1200x630.jpg`,
  width: 1200,
  height: 630,
  alt: "ionie: the sales floor, online.",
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

export const homeJsonLdEn = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: "ionie",
      url: `${SITE_ORIGIN}/en`,
      description:
        "ionie is a web design studio. We take care of the website, video, social media, and ads that lead to enquiries.",
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_ORIGIN}/#logo`,
        url: `${SITE_ORIGIN}/og/logo-lockup.png`,
        contentUrl: `${SITE_ORIGIN}/og/logo-lockup.png`,
        width: 1024,
        height: 305,
        caption: "ionie",
      },
      image: { "@type": "ImageObject", url: EN_OG_IMAGE.url, width: EN_OG_IMAGE.width, height: EN_OG_IMAGE.height },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/en`,
      name: "ionie",
      inLanguage: "en",
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    },
  ],
} as const;

export function pageUrl(path: PagePath, locale: Locale): string {
  const localizedPath = locale === "en" ? `/en${path === "/" ? "" : path}` : path;
  return `${SITE_ORIGIN}${localizedPath}`;
}

export function pageMetadata(path: PagePath, locale: Locale = "hr"): Metadata {
  const { title, description } = locale === "en" && path !== "/blog" ? englishPages[path] : pages[path];
  const url = pageUrl(path, locale);
  const hrUrl = pageUrl(path, "hr");
  const languages = path === "/blog"
    ? { hr: hrUrl, "x-default": hrUrl }
    : { hr: hrUrl, en: pageUrl(path, "en"), "x-default": hrUrl };
  const image = locale === "en" ? EN_OG_IMAGE : OG_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_GB" : "hr_HR",
      siteName: "ionie",
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
