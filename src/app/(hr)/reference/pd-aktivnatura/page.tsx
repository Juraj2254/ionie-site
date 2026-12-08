import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CaseStudyPage } from "@/components/work/case-study-page";
import { pageMetadata } from "@/config/seo";
import { pdAktivnaturaCaseHr } from "@/content/work-hr";

export const metadata = pageMetadata("/reference/pd-aktivnatura");

export default function PdAktivnaturaCasePage() {
  return (
    <>
      <SiteHeader current="/reference/pd-aktivnatura" />
      <CaseStudyPage data={pdAktivnaturaCaseHr} />
      <SiteFooter />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
