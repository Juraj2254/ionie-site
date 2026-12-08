import type { Locale } from "@/config/seo";

export type CaseStudySlug = "pd-aktivnatura" | "odvis";

export interface WorkProjectCard {
  readonly slug: CaseStudySlug;
  readonly href: string;
  readonly name: string;
  readonly domain: string;
  readonly discipline: string;
  readonly year: string;
  readonly rowColor: string;
  readonly shortLine: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly desktopShot: {
    readonly src: string;
    readonly alt: string;
  };
  readonly mobileShot: {
    readonly src: string;
    readonly alt: string;
  };
  readonly ctaLabel: string;
}

export interface WorkMethodStep {
  readonly number: string;
  readonly title: string;
  readonly body: string;
}

export interface HomeHeroData {
  readonly sectionLabel: string;
  readonly topLabel: string;
  readonly rows: [string, string, string, string];
  readonly links: [string, string, string];
  readonly linkHrefs: [string, string, string];
  readonly navLabel: string;
  readonly note: string;
  readonly primaryCtaLabel: string;
  readonly secondaryCtaLabel: string;
}

export interface WorkPageData {
  readonly locale: Locale;
  readonly currentPath: string;
  readonly contactHref: string;
  readonly hero: {
    readonly kicker: string;
    readonly heading: string;
    readonly lead: string;
    readonly listTitle: string;
    readonly openCaseStudyLabel: string;
  };
  readonly projectsSection: {
    readonly heading: string;
    readonly intro: string;
  };
  readonly projects: readonly [WorkProjectCard, WorkProjectCard];
  readonly methodSection: {
    readonly heading: string;
    readonly steps: readonly [WorkMethodStep, WorkMethodStep, WorkMethodStep];
  };
  readonly closing: {
    readonly heading: string;
    readonly lead: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
  };
}

export interface CaseStudyFigure {
  readonly value: number;
  readonly pad?: number;
  readonly suffix?: string;
  readonly label: string;
  readonly line: string;
}

export interface CaseStudyPhase {
  readonly phase: string;
  readonly date: string;
  readonly title: string;
  readonly summary: string;
  readonly details: readonly string[];
}

export interface DesignSwatch {
  readonly name: string;
  readonly hex: string;
  readonly role: string;
  readonly darkText?: boolean;
}

export interface DesignTypeSpecimen {
  readonly role: string;
  readonly family: string;
  readonly sample: string;
  readonly notes: string;
}

export interface CapturedScreen {
  readonly id: string;
  readonly title: string;
  readonly short: string;
  readonly route: string;
  readonly caption: string;
  readonly viewport: string;
  readonly image: string;
  readonly alt: string;
}

export interface CaseStudyData {
  readonly locale: Locale;
  readonly slug: CaseStudySlug;
  readonly currentPath: string;
  readonly backHref: string;
  readonly backLabel: string;
  readonly contactHref: string;
  readonly client: string;
  readonly domain: string;
  readonly liveUrl: string;
  readonly headline: string;
  readonly lead: string;
  readonly meta: readonly { readonly label: string; readonly value: string }[];
  readonly heroDesktop: { readonly src: string; readonly alt: string };
  readonly heroMobile: { readonly src: string; readonly alt: string };
  readonly beforeAfter: {
    readonly heading: string;
    readonly lead: string;
    readonly beforeLabel: string;
    readonly afterLabel: string;
    readonly beforeSrc: string;
    readonly beforeAlt: string;
    readonly afterSrc: string;
    readonly afterAlt: string;
    readonly beforeTitle: string;
    readonly beforePoints: readonly string[];
    readonly afterTitle: string;
    readonly afterPoints: readonly string[];
  };
  readonly thesis: {
    readonly label: string;
    readonly note: string;
    readonly text: string; // Put [square brackets] around phrases for ReadingLight highlight
    readonly wordsOfLabel: string;
    readonly wordsUnitLabel: string;
    readonly scrollLabel: string;
    readonly figuresHeading: string;
    readonly figures: readonly [CaseStudyFigure, CaseStudyFigure, CaseStudyFigure];
  };
  readonly journey: {
    readonly heading: string;
    readonly intro: string;
    readonly phases: readonly CaseStudyPhase[];
  };
  readonly designSystem: {
    readonly heading: string;
    readonly intro: string;
    readonly paletteHeading: string;
    readonly swatches: readonly DesignSwatch[];
    readonly typographyHeading: string;
    readonly specimens: readonly DesignTypeSpecimen[];
    readonly accordionHeading: string;
    readonly accordionGroupLabel: string;
    readonly screens: readonly CapturedScreen[];
  };
  readonly gallery: {
    readonly heading: string;
    readonly mobileTitle: string;
    readonly mobileCaption: string;
    readonly mobileShots: readonly { readonly src: string; readonly alt: string; readonly label: string }[];
  };
  readonly footerCta: {
    readonly liveHeading: string;
    readonly liveLead: string;
    readonly liveButtonLabel: string;
    readonly nextLabel: string;
    readonly nextTitle: string;
    readonly nextHref: string;
    readonly contactHeading: string;
    readonly contactLead: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
  };
}
