import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { AktivNaturaCase } from "@/components/cases/pd-aktivnatura/AktivNaturaCase";
import { pageMetadata } from "@/config/seo";
import { nextProject, project } from "@/content/work";

const current = project("pd-aktivnatura");
const next = nextProject("pd-aktivnatura");

export const metadata = pageMetadata({
  path: "/work/pd-aktivnatura",
  image: "/og/pd-aktivnatura.jpg",
  title: `${current.name}, client work`,
  description: current.sentence,
});

export default function AktivNaturaPage() {
  return (
    <>
      <SiteHeader current="/work" tone="paper" />
      <main id="content">
        <AktivNaturaCase
          current={current}
          next={next}
          nextPalette={{
            ground: "#0a0a0a",
            ink: "#f5f5f5",
            accent: "#0047ff",
            onAccent: "#ffffff",
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
