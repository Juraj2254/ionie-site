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
  title: { absolute: "Article template | ionie" },
  description: "Article template. This is not a published post.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${SITE_ORIGIN}/en/blog/predlozak`,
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
      <SiteHeader locale="en" current="/en/blog" ctaHref="/en/kontakt" languageHref="/blog/predlozak"></SiteHeader>
      <main id="sadrzaj">
        <section className="board" aria-labelledby="h1">
          <div className="lead-tile">
            <p className="t-lead" data-placeholder="true">
              This is a template. It is not a published post.
            </p>
            <h1 id="h1">[PLACEHOLDER] Title</h1>
            <p className="t-lead" data-placeholder="true">
              <time dateTime="1970-01-01">[PLACEHOLDER] Date</time>
            </p>
            <p className="t-body" data-placeholder="true">
              [PLACEHOLDER] Article body.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter locale="en"></SiteFooter>
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
