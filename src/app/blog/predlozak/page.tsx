import type { Metadata } from "next";

import { BlogArticle } from "@/components/blog-article";
import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_ORIGIN } from "@/config/seo";
import "@/styles/design/blog.css";

/** Permanent noindex template. It is not a post and never enters the sitemap. */
export const metadata: Metadata = {
  title: { absolute: "Predložak članka | ionie" },
  description: "Predložak članka. Nije objava.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${SITE_ORIGIN}/blog/predlozak`,
    languages: {
      hr: `${SITE_ORIGIN}/blog/predlozak`,
      "x-default": `${SITE_ORIGIN}/blog/predlozak`,
    },
  },
};

export default function BlogPostTemplatePage() {
  return (
    <>
      <SiteHeader current="/blog" ctaHref="/kontakt" />
      <BlogArticle
        title="[PLACEHOLDER] Naslov"
        date="1970-01-01"
        dateLabel="[PLACEHOLDER] Datum"
        summary="[PLACEHOLDER] Sažetak članka."
        bodyHtml="<p>[PLACEHOLDER] Tekst članka.</p>"
        notice="Ovo je predložak. Nije objava."
      />
      <SiteFooter />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
