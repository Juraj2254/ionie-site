/** The five projects. The Work index, the home page and every case study read this list. */
export type Project = {
  slug: string;
  name: string;
  /** A concept is a project we set ourselves, with invented details. A client is a real business. Say which, always. */
  kind: "concept" | "client";
  trade: string;
  place: string;
  /** The one sentence the site is built from. */
  sentence: string;
  /** The same promise, short enough to letter on a signboard. */
  sign: string;
  /** The working tool on the site, in plain words. */
  tool: string;
  /** The project's own colours, for its card and its case study. */
  ground: string;
  ink: string;
  accent: string;
  /** Where the live site is. */
  liveUrl: string;
  year: number;
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "fallow",
    name: "Fallow",
    kind: "concept",
    trade: "Garden design",
    place: "Dublin",
    sentence: "The only Dublin garden company that writes the weekly upkeep, in minutes, into every quote.",
    sign: "Weekly upkeep in every quote.",
    tool: "A quote that shows the minutes of upkeep a week",
    ground: "#003c34",
    ink: "#fdf3f5",
    accent: "#d23a78",
    liveUrl: "https://fallow.ionie.io",
    year: 2026,
  },
  {
    slug: "halfhour",
    name: "Halfhour",
    kind: "concept",
    trade: "Plumbing",
    place: "Minneapolis",
    sentence: "The only Minneapolis plumber that gives a 30-minute arrival window and shows the van on a map.",
    sign: "30-minute window. Van on a map.",
    tool: "A booking that picks a half-hour window and shows the van",
    ground: "#071318",
    ink: "#eef3f3",
    accent: "#00b3c8",
    liveUrl: "https://halfhour.ionie.io",
    year: 2026,
  },
  {
    slug: "headroom",
    name: "Headroom",
    kind: "concept",
    trade: "Electrical and EV",
    place: "Oakland",
    sentence: "The only Oakland electrician that meters what your panel already carries, for seven days, before anyone quotes a new one.",
    sign: "Meter your panel before you buy.",
    tool: "An estimator that tells you whether your panel can stay",
    ground: "#0f0d12",
    ink: "#f4f1ec",
    accent: "#9a7bff",
    liveUrl: "https://headroom.ionie.io",
    year: 2026,
  },
  {
    slug: "pd-aktivnatura",
    name: "AktivNatura",
    kind: "client",
    trade: "Mountaineering club",
    place: "Croatia",
    sentence: "A hiking club whose members publish their own trips, straight from Word.",
    sign: "Trips, straight from Word.",
    tool: "An editor that takes a Word document and publishes it clean",
    ground: "#f3f3f3",
    ink: "#151515",
    accent: "#c80000",
    liveUrl: "https://pd-aktivnatura.hr",
    year: 2026,
  },
  {
    slug: "odvis",
    name: "Odvis",
    kind: "client",
    trade: "Law firm",
    place: "Croatia",
    sentence: "A law firm's site in two languages that loads at once and sets no cookies.",
    sign: "Two languages. No cookies.",
    tool: "Practice areas that lead straight to the right lawyer",
    ground: "#0a0a0a",
    ink: "#f5f5f5",
    accent: "#0047ff",
    liveUrl: "https://odvis.hr",
    year: 2026,
  },
];

export function project(slug: string): Project {
  const found = PROJECTS.find((p) => p.slug === slug);
  if (!found) throw new Error(`No project "${slug}" in src/content/work.ts`);
  return found;
}

/** The project after this one, wrapping at the end. */
export function nextProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}
