import { HalfhourCase } from "@/components/cases/halfhour/HalfhourCase";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { pageMetadata } from "@/config/seo";
import { nextProject, project } from "@/content/work";

const halfhour = project("halfhour");
const next = nextProject("halfhour");

export const metadata = pageMetadata({
  path: "/work/halfhour",
  image: "/og/halfhour.jpg",
  title: "Halfhour, concept project",
  description:
    "Concept project for a Minneapolis plumbing firm offering a 30-minute arrival window and a live van route on a map.",
});

export default function HalfhourPage() {
  return (
    <>
      <SiteHeader current="/work" tone="ink" />
      <main id="content">
        <HalfhourCase project={halfhour} next={next} />
      </main>
      <SiteFooter />
    </>
  );
}
