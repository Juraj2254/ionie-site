import { HeadroomCase } from "@/components/cases/headroom/HeadroomCase";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";
import { nextProject, project } from "@/content/work";

const headroom = project("headroom");
const next = nextProject("headroom");

export const metadata = pageMetadata({
  path: "/work/headroom",
  image: "/og/headroom.jpg",
  title: "Headroom, concept project",
  description:
    "Concept project for an Oakland electrical firm that meters a panel for seven days and shows spare amps before quoting an upgrade.",
});

export default function HeadroomPage() {
  return (
    <>
      <SiteHeader current="/work" tone="ink" />
      <main id="content">
        <HeadroomCase project={headroom} next={next} />
      </main>
      <SiteFooter />
    </>
  );
}
