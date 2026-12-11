import { OffersAndProcess } from "@/components/services/OffersAndProcess";
import { PhoneThumbStage } from "@/components/services/PhoneThumbStage";
import { SentenceStage } from "@/components/services/SentenceStage";
import { ServicesHero } from "@/components/services/ServicesHero";
import { SevenDaysVanStage } from "@/components/services/SevenDaysVanStage";
import { ToolStage } from "@/components/services/ToolStage";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata({
  path: "/services",
  title: "Services",
  description:
    "What your business gets from ionie: one sentence that sets you apart, 3D motion, one working tool, pictures built for your trade, live in 7 days, plus full package and monthly care.",
});

export default function ServicesPage() {
  return (
    <>
      <SiteHeader current="/services" />
      <main id="content">
        <ServicesHero />
        <SentenceStage />
        <ToolStage />
        <PhoneThumbStage />
        <SevenDaysVanStage />
        <OffersAndProcess />
      </main>
      <SiteFooter heading={null} />
    </>
  );
}
