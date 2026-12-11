"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import BeforeAfter from "@/components/kit/BeforeAfter";
import type { Project } from "@/content/work";
import { CALL_HREF } from "@/config/site";
import "./OdvisCase.css";

type Props = {
  current: Project;
  next: Project;
  nextPalette: { ground: string; ink: string; accent: string; onAccent: string };
};

const PRACTICE_ROUTES = [
  {
    id: "procurement",
    label: "Public procurement",
    title: "Eighteen published decisions, beside the lawyers who handle them.",
    body: "Bidders and contracting authorities read the firm's procurement track record and see the exact partner and trainees handling appeals right beside the text.",
    enImg: "/img/work/odvis/public-procurement-1440.webp",
    hrImg: "/img/work/odvis/hr-home-1440.webp",
    alt: "Odvis public procurement practice page showing lawyer contacts beside the legal commentary",
    hasLangToggle: false,
  },
  {
    id: "real-estate",
    label: "Real estate",
    title: "Every practice page leads straight to the right partner.",
    body: "Real estate and land registry clients used to hit missing Croatian pages. Now every practice area exists in both languages with direct partner contacts attached.",
    enImg: "/img/work/odvis/real-estate-1440.webp",
    hrImg: "/img/work/odvis/hr-home-1440.webp",
    alt: "Odvis real estate and land registry practice page",
    hasLangToggle: false,
  },
  {
    id: "team",
    label: "Team in two languages",
    title: "One site in English and Croatian, page for page.",
    body: "Switch languages on any page and land on the exact matching page in Croatian or English, with named lawyer profiles instead of placeholder links.",
    enImg: "/img/work/odvis/team-en-1440.webp",
    hrImg: "/img/work/odvis/tim-1440.webp",
    alt: "Odvis lawyer team directory in English and Croatian",
    hasLangToggle: true,
  },
  {
    id: "contact",
    label: "Direct office enquiry",
    title: "Messages go straight to the Zagreb office from the page.",
    body: "The old site tried to launch a visitor's own email app and often failed on phones. Now visitors send a message straight from the page, with zero tracking cookies.",
    enImg: "/img/work/odvis/section-2-1440.webp",
    hrImg: "/img/work/odvis/section-2-1440.webp",
    alt: "Odvis contact form and Zagreb office details",
    hasLangToggle: false,
  },
] as const;

const CHANGES = [
  "The site opens at once on a phone, and there is no cookie banner because there are no cookies.",
  "All 24 pages match in English and Croatian, including the five Croatian pages that were missing before.",
  "Visitors message the Zagreb office straight from the page instead of hitting a broken email link.",
  "A change is live minutes after it is approved. Nobody uploads files by hand.",
];

export function OdvisCase({ current, next, nextPalette }: Props) {
  const heroRef = useRef<HTMLElement | null>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [routeIndex, setRouteIndex] = useState(0);
  const [lang, setLang] = useState<"en" | "hr">("en");

  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    let reduced = reducedMq.matches;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || 900;

      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const raw = -rect.top / Math.max(1, rect.height);
        const clamped = Math.max(0, Math.min(1, raw));
        heroRef.current.style.setProperty("--p", reduced ? "0" : clamped.toFixed(4));
      }

      for (const el of beatRefs.current) {
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const raw = -centerOffset / (vh * 0.85);
        const clamped = Math.max(-1, Math.min(1, raw));
        el.style.setProperty("--p", reduced ? "0" : clamped.toFixed(4));
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    const onReducedChange = () => {
      reduced = reducedMq.matches;
      if (reduced) {
        heroRef.current?.style.setProperty("--p", "0");
        heroRef.current?.style.setProperty("--px", "0");
        heroRef.current?.style.setProperty("--py", "0");
        for (const el of beatRefs.current) {
          el?.style.setProperty("--p", "0");
          el?.style.setProperty("--px", "0");
          el?.style.setProperty("--py", "0");
        }
      } else {
        schedule();
      }
    };

    const pointerTargets = [heroRef.current, ...beatRefs.current].filter((el): el is HTMLElement => el !== null);
    const cleanups: (() => void)[] = [];
    for (const el of pointerTargets) {
      const onMove = (e: PointerEvent) => {
        if (reduced || !fineMq.matches) return;
        const r = el.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
        el.style.setProperty("--px", Math.max(-1, Math.min(1, nx)).toFixed(3));
        el.style.setProperty("--py", Math.max(-1, Math.min(1, ny)).toFixed(3));
      };
      const onLeave = () => {
        el.style.setProperty("--px", "0");
        el.style.setProperty("--py", "0");
      };
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave, { passive: true });
      cleanups.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMq.addEventListener("change", onReducedChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMq.removeEventListener("change", onReducedChange);
      for (const fn of cleanups) fn();
    };
  }, []);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setRouteIndex((i + 1) % PRACTICE_ROUTES.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setRouteIndex((i - 1 + PRACTICE_ROUTES.length) % PRACTICE_ROUTES.length);
    }
  };

  const activeRoute = PRACTICE_ROUTES[routeIndex];
  const previewSrc = activeRoute.hasLangToggle && lang === "hr" ? activeRoute.hrImg : activeRoute.enImg;

  return (
    <div className="od-page">
      {/* 1. Opening, full screen, in Odvis's Charcoal Ink ground with Cobalt architectural light */}
      <section
        ref={heroRef}
        className="od-opening"
        aria-labelledby="od-hero-h"
        style={{ "--p": 0, "--px": 0, "--py": 0 } as CSSProperties}
      >
        <div className="od-openingLight" aria-hidden="true" />
        <div className="od-openingIn">
          <div className="od-metaRow">
            <a href="/work" className="od-backLink">
              &larr; All work
            </a>
            <span className="od-kindPill">Client work</span>
            <span className="od-tradePlace">
              {current.trade}, {current.place}
            </span>
          </div>

          <div className="od-heroStage">
            <h1 id="od-hero-h" className="od-giantTitle">
              {current.name}
            </h1>

            <div className="od-heroScreens">
              <div className="od-heroDesktop">
                <img
                  src="/img/work/odvis/home-1440.webp"
                  width={1440}
                  height={786}
                  alt="Redesigned Odvis homepage with editorial typography and cobalt-lit architectural edge"
                />
              </div>
              <div className="od-heroPhone">
                <img
                  src="/img/work/odvis/home-390.webp"
                  width={780}
                  height={1688}
                  alt="Redesigned Odvis homepage on a phone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The sentence: large, by itself, on Editorial Paper */}
      <section className="od-sentenceBand" aria-label="The core idea">
        <div className="od-wrap">
          <p className="od-bigSentence">{current.sentence}</p>
        </div>
      </section>

      {/* 3. Before and after: draggable real comparison */}
      <section className="od-compareBand" aria-labelledby="od-compare-h">
        <div className="od-wrap">
          <div className="od-bandHeader">
            <h2 id="od-compare-h">Before and after</h2>
            <p className="od-bandLead">
              The old dark landing page against the calm, print-like rebuild.
            </p>
          </div>

          <div className="od-compareFrame">
            <BeforeAfter
              before={
                <img
                  src="/img/work/odvis/before-1440.webp"
                  width={1440}
                  height={900}
                  alt="Previous Odvis website before the rebuild"
                  loading="lazy"
                />
              }
              after={
                <img
                  src="/img/work/odvis/home-1440.webp"
                  width={1440}
                  height={786}
                  alt="Rebuilt Odvis editorial homepage in English"
                  loading="lazy"
                />
              }
              beforeLabel="Old site"
              afterLabel="New site"
              start={46}
              tone="#0047ff"
              autoplay={false}
              sound={false}
              fullWidth={true}
              aspectRatio="16 / 9"
            />
          </div>

          <div className="od-twoCol">
            <div className="od-colBlock">
              <h3>Before</h3>
              <p>
                Five Croatian pages were missing altogether. The contact form tried to open a visitor&apos;s own email app and failed on phones. Every page loaded heavy files that slowed it down, and the privacy notice mentioned cookies the firm did not need.
              </p>
            </div>
            <div className="od-colBlock">
              <h3>After</h3>
              <p>
                Every page exists in both English and Croatian, word for word. The site opens at once on a phone, sets no cookies at all, and sends enquiries straight from the page to the Zagreb office.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. See it move: generous 3D parallax showcase on Charcoal Ink */}
      <section className="od-depthBand" aria-labelledby="od-depth-h">
        <div className="od-wrap">
          <div className="od-bandHeaderDark">
            <h2 id="od-depth-h">Built to read like print, in two languages</h2>
            <p className="od-bandLeadDark">
              Clients looking for procurement, real estate, or employment counsel reach the right lawyer without hunting through menus.
            </p>
          </div>

          {/* Depth Beat 1 */}
          <div
            ref={(el) => {
              beatRefs.current[0] = el;
            }}
            className="od-depthBeat"
            data-mirror="false"
            style={{ "--p": 0, "--px": 0, "--py": 0 } as CSSProperties}
          >
            <div className="od-depthStage">
              <figure className="od-layerFar">
                <img
                  src="/img/work/odvis/hr-home-1440.webp"
                  width={1440}
                  height={900}
                  alt="Odvis homepage in Croatian with full parity"
                  loading="lazy"
                />
              </figure>
              <figure className="od-layerMid">
                <img
                  src="/img/work/odvis/public-procurement-1440.webp"
                  width={1440}
                  height={900}
                  alt="Odvis Public Procurement practice page with lawyer contacts on the right"
                  loading="lazy"
                />
              </figure>
              <figure className="od-layerNear">
                <img
                  src="/img/work/odvis/home-390.webp"
                  width={780}
                  height={1688}
                  alt="Odvis mobile homepage opening cleanly on a phone"
                  loading="lazy"
                />
              </figure>
            </div>
            <p className="od-depthCaption">
              Flagship practice pages pair legal commentary and eighteen published procurement decisions with the exact lawyers who lead them.
            </p>
          </div>

          {/* Depth Beat 2 */}
          <div
            ref={(el) => {
              beatRefs.current[1] = el;
            }}
            className="od-depthBeat"
            data-mirror="true"
            style={{ "--p": 0, "--px": 0, "--py": 0 } as CSSProperties}
          >
            <div className="od-depthStage">
              <figure className="od-layerFar">
                <img
                  src="/img/work/odvis/real-estate-1440.webp"
                  width={1440}
                  height={900}
                  alt="Odvis Real Estate and Land Registry practice page"
                  loading="lazy"
                />
              </figure>
              <figure className="od-layerMid">
                <img
                  src="/img/work/odvis/section-1-1440.webp"
                  width={1440}
                  height={900}
                  alt="Odvis founding partner portraits and firm overview"
                  loading="lazy"
                />
              </figure>
              <figure className="od-layerNear">
                <img
                  src="/img/work/odvis/mid-390.webp"
                  width={780}
                  height={1688}
                  alt="Odvis practice area list on a phone"
                  loading="lazy"
                />
              </figure>
            </div>
            <p className="od-depthCaption">
              Real portraits from the Zagreb office, clean reading lines on narrow screens, and every page mirrored in both Croatian and English.
            </p>
          </div>
        </div>
      </section>

      {/* 5. The tool: interactive route to the right lawyer + bilingual parity toggle */}
      <section className="od-toolBand" aria-labelledby="od-tool-h">
        <div className="od-wrap">
          <div className="od-bandHeader">
            <h2 id="od-tool-h">Pick the issue. Reach the right lawyer.</h2>
            <p className="od-bandLead">{current.tool}.</p>
          </div>

          <div className="od-toolShell">
            <div className="od-toolControls">
              <div className="od-toolTabs" role="tablist" aria-label="Odvis site pathways">
                {PRACTICE_ROUTES.map((route, idx) => (
                  <button
                    key={route.id}
                    type="button"
                    role="tab"
                    id={`od-tab-${route.id}`}
                    aria-selected={routeIndex === idx}
                    aria-controls={`od-panel-${route.id}`}
                    tabIndex={routeIndex === idx ? 0 : -1}
                    className="od-toolTab"
                    onClick={() => setRouteIndex(idx)}
                    onKeyDown={(e) => onTabKey(e, idx)}
                  >
                    {route.label}
                  </button>
                ))}
              </div>

              {activeRoute.hasLangToggle && (
                <div className="od-langToggle" role="group" aria-label="Preview language">
                  <button
                    type="button"
                    className="od-langBtn"
                    aria-pressed={lang === "en"}
                    onClick={() => setLang("en")}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    className="od-langBtn"
                    aria-pressed={lang === "hr"}
                    onClick={() => setLang("hr")}
                  >
                    Croatian
                  </button>
                </div>
              )}
            </div>

            <div
              role="tabpanel"
              id={`od-panel-${activeRoute.id}`}
              aria-labelledby={`od-tab-${activeRoute.id}`}
              className="od-toolPanel"
            >
              <div className="od-toolCopy">
                <h3>{activeRoute.title}</h3>
                <p>{activeRoute.body}</p>
              </div>
              <div className="od-toolShot">
                <img
                  src={previewSrc}
                  width={1440}
                  height={900}
                  alt={activeRoute.alt}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What changed: four plain spoken facts */}
      <section className="od-changesBand" aria-labelledby="od-changes-h">
        <div className="od-wrap">
          <div className="od-changesGrid">
            <h2 id="od-changes-h" className="od-changesHeading">
              What changed
            </h2>
            <ul className="od-changesList" role="list">
              {CHANGES.map((fact) => (
                <li key={fact} className="od-changeRow">
                  <span className="od-changeMark" aria-hidden="true" />
                  <p>{fact}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7a. Visit the live site + Book a call */}
      <section className="od-visitBand" aria-labelledby="od-visit-h">
        <div className="od-wrap">
          <div className="od-visitIn">
            <div>
              <h2 id="od-visit-h">See Odvis live</h2>
              <p className="od-visitLead">
                Explore the English and Croatian pages, practice areas, and published procurement decisions on odvis.hr.
              </p>
            </div>
            <div className="od-visitActions">
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="od-visitBtn"
              >
                Visit odvis.hr &rarr;
              </a>
              <a href={CALL_HREF} target="_blank" rel="noopener" className="btn btn--big">
                <span className="dot dot--live" aria-hidden="true" />
                Book a call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7b. Next project band in Fallow's own colours */}
      <section
        className="od-nextBand"
        aria-labelledby="od-next-h"
        style={
          {
            "--n-ground": nextPalette.ground,
            "--n-ink": nextPalette.ink,
            "--n-accent": nextPalette.accent,
            "--n-on-accent": nextPalette.onAccent,
          } as CSSProperties
        }
      >
        <div className="od-nextGlow" aria-hidden="true" />
        <a href={`/work/${next.slug}`} className="od-nextLink">
          <div className="od-nextIn">
            <div className="od-nextCopy">
              <span className="od-nextLabel">Next project</span>
              <h2 id="od-next-h" className="od-nextTitle">
                {next.name}
              </h2>
              <p className="od-nextSentence">{next.sentence}</p>
              <span className="od-nextCta">
                See {next.name} <span aria-hidden="true">&rarr;</span>
              </span>
            </div>
            <div className="od-nextPreview">
              <img
                src="/img/work/_index/fallow-home.webp"
                width={1440}
                height={900}
                alt="Fallow garden design website preview"
                loading="lazy"
              />
            </div>
          </div>
        </a>
      </section>
    </div>
  );
}
