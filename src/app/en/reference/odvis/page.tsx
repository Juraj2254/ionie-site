import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CaseStudyPage } from "@/components/work/case-study-page";
import { pageMetadata } from "@/config/seo";
import { odvisCaseEn } from "@/content/work-en";

export const metadata = pageMetadata("/reference/odvis", "en");

export default function OdvisCasePageEn() {
  return (
    <>
      <SiteHeader locale="en" current="/en/reference/odvis" ctaHref="/en/kontakt" />
      <CaseStudyPage data={odvisCaseEn} />
      <SiteFooter locale="en" />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
