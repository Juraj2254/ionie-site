import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { OdvisCase } from "@/components/cases/odvis/OdvisCase";
import { pageMetadata } from "@/config/seo";
import { nextProject, project } from "@/content/work";

const current = project("odvis");
const next = nextProject("odvis");

export const metadata = pageMetadata({
  path: "/work/odvis",
  image: "/og/odvis.jpg",
  title: `${current.name}, client work`,
  description: current.sentence,
});

export default function OdvisPage() {
  return (
    <>
      <SiteHeader current="/work" tone="ink" />
      <main id="content">
        <OdvisCase
          current={current}
          next={next}
          nextPalette={{
            ground: next.ground,
            ink: next.ink,
            accent: next.accent,
            onAccent: "#ffffff",
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
