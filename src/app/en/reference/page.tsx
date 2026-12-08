import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ReferenceWorkPage } from "@/components/work/reference-work-page";
import { pageMetadata } from "@/config/seo";
import { workPageEn } from "@/content/work-en";

export const metadata = pageMetadata("/reference", "en");

export default function ReferencePageEn() {
  return (
    <>
      <SiteHeader locale="en" current="/en/reference" ctaHref="/en/kontakt" />
      <ReferenceWorkPage data={workPageEn} />
      <SiteFooter locale="en" />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
