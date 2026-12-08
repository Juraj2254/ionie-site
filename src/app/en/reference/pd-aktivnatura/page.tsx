import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CaseStudyPage } from "@/components/work/case-study-page";
import { pageMetadata } from "@/config/seo";
import { pdAktivnaturaCaseEn } from "@/content/work-en";

export const metadata = pageMetadata("/reference/pd-aktivnatura", "en");

export default function PdAktivnaturaCasePageEn() {
  return (
    <>
      <SiteHeader locale="en" current="/en/reference/pd-aktivnatura" ctaHref="/en/kontakt" />
      <CaseStudyPage data={pdAktivnaturaCaseEn} />
      <SiteFooter locale="en" />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
