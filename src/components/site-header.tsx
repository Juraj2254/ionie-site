import { isCurrent, languageHref, navigationFor } from "@/config/nav";
import type { Locale } from "@/config/seo";
import { SiteLogo } from "@/components/site-logo";

const labels = {
  hr: {
    skip: "Preskoči na sadržaj",
    home: "ionie, početna",
    main: "Glavna",
    menu: "Izbornik",
    cta: "Javite se",
    language: "Engleska verzija",
  },
  en: {
    skip: "Skip to content",
    home: "ionie, home",
    main: "Main navigation",
    menu: "Menu",
    cta: "Get in touch",
    language: "Croatian version",
  },
} as const;

/** Sticky header with the primary CTA and a reciprocal language switch. */
export function SiteHeader({
  current,
  skipTo = "#sadrzaj",
  ctaHref,
  locale = "hr",
  languageHref: explicitLanguageHref,
}: {
  current?: string;
  skipTo?: string;
  ctaHref?: string;
  locale?: Locale;
  languageHref?: string;
}) {
  const copy = labels[locale];
  const homeHref = locale === "en" ? "/en" : "/";
  const resolvedCtaHref = ctaHref ?? (locale === "en" ? "/en/kontakt" : "/kontakt");
  const switchHref = explicitLanguageHref ?? languageHref(current, locale);
  const links = navigationFor(locale).headerItems.map((item) => (
    <a key={item.href} href={item.href} aria-current={isCurrent(item, current) ? "page" : undefined}>
      {item.label}
    </a>
  ));
  return (
    <>
      <a className="skip" href={skipTo}>
        {copy.skip}
      </a>
      <header className="site-header">
        <a className="site-logo" href={homeHref} aria-label={copy.home}>
          <SiteLogo />
        </a>
        <div className="head-right">
          <nav className="site-nav" aria-label={copy.main}>
            {links}
          </nav>
          <a className="language-switch" href={switchHref} aria-label={copy.language} hrefLang={locale === "hr" ? "en" : "hr"}>
            {locale === "hr" ? "EN" : "HR"}
          </a>
          <a className="btn site-cta" href={resolvedCtaHref}>
            {copy.cta}
          </a>
          <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label={copy.menu}>
            <span></span>
          </button>
        </div>
        <nav id="nav-panel" className="nav-panel" data-ui="" hidden aria-label={copy.menu}>
          {links}
        </nav>
      </header>
    </>
  );
}
