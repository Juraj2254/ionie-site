import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { WorkWorlds, type WorldVisual } from "@/components/work-index/WorkWorlds";
import "@/components/work-index/WorkIndexHeader.css";
import { pageMetadata } from "@/config/seo";
import { PROJECTS } from "@/content/work";

export const metadata = pageMetadata({
  path: "/work",
  title: "Work",
  description:
    "Five websites built around one clear promise and a working tool: three concept trades and two live client rebuilds.",
});

const VISUALS: Record<
  string,
  Omit<WorldVisual, "project">
> = {
  fallow: {
    ground: "#003c34",
    ink: "#fdf3f5",
    accent: "#d23a78",
    accentOnGround: "#ff8ab7",
    onAccent: "#ffffff",
    isLight: false,
    layout: "right",
    desktopMain: {
      src: "/img/work/_index/fallow-home.webp",
      width: 1440,
      height: 900,
      alt: "Fallow garden design website opening screen",
    },
    desktopBack: {
      src: "/img/work/_index/fallow-mid.webp",
      width: 1440,
      height: 900,
      alt: "Fallow quote tool showing weekly upkeep minutes",
    },
    mobileFront: {
      src: "/img/work/_index/fallow-390.webp",
      width: 540,
      height: 1080,
      alt: "Fallow garden design site on a phone",
    },
  },
  halfhour: {
    ground: "#071318",
    ink: "#eef3f3",
    accent: "#00b3c8",
    accentOnGround: "#4ce2f5",
    onAccent: "#041307",
    isLight: false,
    layout: "left",
    desktopMain: {
      src: "/img/work/_index/halfhour-home.webp",
      width: 1440,
      height: 900,
      alt: "Halfhour plumbing website opening screen",
    },
    desktopBack: {
      src: "/img/work/_index/halfhour-mid.webp",
      width: 1440,
      height: 900,
      alt: "Halfhour arrival window and live van map",
    },
    mobileFront: {
      src: "/img/work/_index/halfhour-390.webp",
      width: 540,
      height: 1080,
      alt: "Halfhour plumbing site on a phone",
    },
  },
  headroom: {
    ground: "#0f0d12",
    ink: "#f4f1ec",
    accent: "#9a7bff",
    accentOnGround: "#bba6ff",
    onAccent: "#0f0d12",
    isLight: false,
    layout: "center",
    desktopMain: {
      src: "/img/work/_index/headroom-home.webp",
      width: 1440,
      height: 900,
      alt: "Headroom electrical website opening screen",
    },
    desktopBack: {
      src: "/img/work/_index/headroom-mid.webp",
      width: 1440,
      height: 900,
      alt: "Headroom panel load estimator section",
    },
    mobileFront: {
      src: "/img/work/_index/headroom-390.webp",
      width: 540,
      height: 1080,
      alt: "Headroom electrical site on a phone",
    },
  },
  "pd-aktivnatura": {
    ground: "#f3f3f3",
    ink: "#151515",
    accent: "#c80000",
    accentOnGround: "#b90000",
    onAccent: "#ffffff",
    isLight: true,
    layout: "right",
    desktopMain: {
      src: "/img/work/pd-aktivnatura/home-1440.webp",
      width: 1440,
      height: 786,
      alt: "AktivNatura mountaineering club homepage showing the winter Plitvice Lakes boardwalk",
    },
    desktopBack: {
      src: "/img/work/pd-aktivnatura/section-1-1440.webp",
      width: 1440,
      height: 900,
      alt: "AktivNatura trail photography gallery and upcoming trips",
    },
    mobileFront: {
      src: "/img/work/pd-aktivnatura/home-390.webp",
      width: 780,
      height: 1688,
      alt: "AktivNatura mountaineering club homepage on a phone",
    },
  },
  odvis: {
    ground: "#0a0a0a",
    ink: "#f5f5f5",
    accent: "#0047ff",
    accentOnGround: "#6ea0ff",
    onAccent: "#ffffff",
    isLight: false,
    layout: "left",
    desktopMain: {
      src: "/img/work/odvis/home-1440.webp",
      width: 1440,
      height: 786,
      alt: "Odvis law firm editorial homepage with the cobalt-lit architectural edge",
    },
    desktopBack: {
      src: "/img/work/odvis/public-procurement-1440.webp",
      width: 1440,
      height: 900,
      alt: "Odvis public procurement practice page with direct lawyer contacts",
    },
    mobileFront: {
      src: "/img/work/odvis/home-390.webp",
      width: 780,
      height: 1688,
      alt: "Odvis law firm homepage on a phone",
    },
  },
};

export default function WorkPage() {
  const worlds: WorldVisual[] = PROJECTS.map((project) => ({
    project,
    ...VISUALS[project.slug],
  }));

  return (
    <>
      <SiteHeader current="/work" tone="ink" />
      <main id="content">
        <section className="wkh-opener" aria-labelledby="work-h">
          <div className="wkh-opener-in">
            <h1 id="work-h">Work</h1>
            <p className="wkh-opener-lead">
              Five sites in their own worlds. Three concept trades and two live client rebuilds.
            </p>
          </div>
        </section>

        <WorkWorlds worlds={worlds} />
      </main>
      <SiteFooter />
    </>
  );
}
