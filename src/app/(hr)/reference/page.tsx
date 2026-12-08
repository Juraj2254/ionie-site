import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ReferenceWorkPage } from "@/components/work/reference-work-page";
import { pageMetadata } from "@/config/seo";
import { workPageHr } from "@/content/work-hr";

export const metadata = pageMetadata("/reference");

export default function ReferencePage() {
  return (
    <>
      <SiteHeader current="/reference" />
      <ReferenceWorkPage data={workPageHr} />
      <SiteFooter />
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
