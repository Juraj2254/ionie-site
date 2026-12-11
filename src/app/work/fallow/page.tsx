import { FallowCase } from "@/components/cases/fallow/FallowCase";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";
import { nextProject, project } from "@/content/work";

const fallow = project("fallow");
const next = nextProject("fallow");

export const metadata = pageMetadata({
  path: "/work/fallow",
  image: "/og/fallow.jpg",
  title: "Fallow, concept project",
  description:
    "Concept project for a Dublin garden design firm whose quote writes the weekly upkeep in minutes beside the build.",
});

export default function FallowPage() {
  return (
    <>
      <SiteHeader current="/work" tone="ink" />
      <main id="content">
        <FallowCase project={fallow} next={next} />
      </main>
      <SiteFooter />
    </>
  );
}
