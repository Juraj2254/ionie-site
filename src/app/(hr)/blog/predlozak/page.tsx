import { DesignScripts } from "@/components/design-scripts";
import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_ORIGIN } from "@/config/seo";

/**
 * Post template route (AC-9). Marked placeholder, never presented as a
 * published article, always noindex, not in the sitemap.
 * Chrome is not from design/copy.md — logged in build-notes for Brand Guardian.
 */
export const metadata: Metadata = {
  title: { absolute: "Predložak članka | ionie" },
  description: "Predložak članka. Nije objava.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${SITE_ORIGIN}/blog/predlozak`,
    languages: {
      hr: `${SITE_ORIGIN}/blog/predlozak`,
      en: `${SITE_ORIGIN}/en/blog/predlozak`,
      "x-default": `${SITE_ORIGIN}/blog/predlozak`,
    },
  },
};

export default function BlogPostTemplatePage() {
  return (
    <>
      <SiteHeader current="/blog" ctaHref="/kontakt" languageHref="/en/blog/predlozak"></SiteHeader>
      <main id="sadrzaj">
        <section className="board" aria-labelledby="h1">
          <div className="lead-tile">
            <p className="t-lead" data-placeholder="true">
              Ovo je predložak. Nije objava.
            </p>
            <h1 id="h1">[PLACEHOLDER] Naslov</h1>
            <p className="t-lead" data-placeholder="true">
              <time dateTime="1970-01-01">[PLACEHOLDER] Datum</time>
            </p>
            <p className="t-body" data-placeholder="true">
              [PLACEHOLDER] Tekst članka.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter></SiteFooter>
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
