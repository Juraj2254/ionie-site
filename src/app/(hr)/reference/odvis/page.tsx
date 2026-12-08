import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CaseStudyPage } from "@/components/work/case-study-page";
import { pageMetadata } from "@/config/seo";
import { odvisCaseHr } from "@/content/work-hr";

export const metadata = pageMetadata("/reference/odvis");

export default function OdvisCasePage() {
  return (
    <>
      <SiteHeader current="/reference/odvis" />
      <CaseStudyPage data={odvisCaseHr} />
      <SiteFooter />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
