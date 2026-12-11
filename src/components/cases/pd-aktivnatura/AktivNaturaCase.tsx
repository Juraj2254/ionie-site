"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import BeforeAfter from "@/components/kit/BeforeAfter";
import type { Project } from "@/content/work";
import { CALL_HREF } from "@/config/site";
import "./AktivNaturaCase.css";

type Props = {
  current: Project;
  next: Project;
  nextPalette: { ground: string; ink: string; accent: string; onAccent: string };
};

const TOOL_STEPS = [
  {
    id: "word",
    label: "Draft in Word",
    title: "Volunteers write the trip report where they always do.",
    body: "Club leaders draft dates, gear notes, and trail stories in Microsoft Word. Before the rebuild, pasting that document brought in broken fonts, uneven spacing, and missing photos.",
  },
  {
    id: "paste",
    label: "Paste into the editor",
    title: "One paste strips the mess and saves the draft automatically.",
    body: "Headings, lists, and photos fall straight into the club's own layout. Photos shrink automatically for fast loading on phones, and drafts stay saved even if the browser closes.",
  },
  {
    id: "live",
    label: "Live on the site",
    title: "Published cleanly on desktop and on the trail.",
    body: "Members tap publish and the story appears on the blog and trip pages right away. Nobody touches code or uploads files by hand.",
  },
] as const;

const CHANGES = [
  "Club members write a trip report in Word, paste it, and it is on the site, clean.",
  "Before, anyone could make themselves an admin. Now only the club can.",
  "The club's own trail photos replaced a generic template, and the heavy trip images were cut down so pages open fast on a phone.",
  "A change is live minutes after it is approved. Nobody uploads files by hand.",
];

export function AktivNaturaCase({ current, next, nextPalette }: Props) {
  const heroRef = useRef<HTMLElement | null>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [stepIndex, setStepIndex] = useState(0);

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
      setStepIndex((i + 1) % TOOL_STEPS.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setStepIndex((i - 1 + TOOL_STEPS.length) % TOOL_STEPS.length);
    }
  };

  const activeStep = TOOL_STEPS[stepIndex];

  return (
    <div className="an-page">
      {/* 1. Opening, full screen, in AktivNatura's Trail Stone ground */}
      <section
        ref={heroRef}
        className="an-opening"
        aria-labelledby="an-hero-h"
        style={{ "--p": 0, "--px": 0, "--py": 0 } as CSSProperties}
      >
        <div className="an-openingLight" aria-hidden="true" />
        <div className="an-openingIn">
          <div className="an-metaRow">
            <a href="/work" className="an-backLink">
              &larr; All work
            </a>
            <span className="an-kindPill">Client work</span>
            <span className="an-tradePlace">
              {current.trade}, {current.place}
            </span>
          </div>

          <div className="an-heroStage">
            <h1 id="an-hero-h" className="an-giantTitle">
              {current.name}
            </h1>

            <div className="an-heroScreens">
              <div className="an-heroDesktop">
                <img
                  src="/img/work/pd-aktivnatura/home-1440.webp"
                  width={1440}
                  height={786}
                  alt="Redesigned AktivNatura homepage with the winter Plitvice Lakes boardwalk photo"
                />
              </div>
              <div className="an-heroPhone">
                <img
                  src="/img/work/pd-aktivnatura/home-390.webp"
                  width={780}
                  height={1688}
                  alt="Redesigned AktivNatura homepage on a phone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The sentence: large, by itself, on Alpine Ink */}
      <section className="an-sentenceBand" aria-label="The core idea">
        <div className="an-wrap">
          <p className="an-bigSentence">{current.sentence}</p>
        </div>
      </section>

      {/* 3. Before and after: draggable real comparison */}
      <section className="an-compareBand" aria-labelledby="an-compare-h">
        <div className="an-wrap">
          <div className="an-bandHeader">
            <h2 id="an-compare-h">Before and after</h2>
            <p className="an-bandLead">
              The old template against the club&apos;s own trail photography.
            </p>
          </div>

          <div className="an-compareFrame">
            <BeforeAfter
              before={
                <img
                  src="/img/work/pd-aktivnatura/before-1440.webp"
                  width={1440}
                  height={900}
                  alt="Old AktivNatura website with a generic stock mountain template"
                  loading="lazy"
                />
              }
              after={
                <img
                  src="/img/work/pd-aktivnatura/home-1440.webp"
                  width={1440}
                  height={786}
                  alt="New AktivNatura website featuring the club's winter Plitvice Lakes photo"
                  loading="lazy"
                />
              }
              beforeLabel="Old site"
              afterLabel="New site"
              start={44}
              tone="#c80000"
              autoplay={false}
              sound={false}
              fullWidth={true}
              aspectRatio="16 / 9"
            />
          </div>

          <div className="an-twoCol">
            <div className="an-colBlock">
              <h3>Before</h3>
              <p>
                A generic template hid the club&apos;s real mountain photos. Volunteers fought broken formatting every time they pasted a trip from Word, heavy photos slowed down phones, and anyone online could register as an admin.
              </p>
            </div>
            <div className="an-colBlock">
              <h3>After</h3>
              <p>
                Real photos from Plitvice, Japetic, Zavizan and Krk greet visitors at once. Volunteers paste trip reports straight from Word, only the club can sign in, and approved updates go live on their own.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. See it move: generous 3D parallax showcase of desktop and phone screens */}
      <section className="an-depthBand" aria-labelledby="an-depth-h">
        <div className="an-wrap">
          <div className="an-bandHeaderDark">
            <h2 id="an-depth-h">Real trails, built for the phone</h2>
            <p className="an-bandLeadDark">
              Members check departure times, trip photos, and club bank details while packing their boots.
            </p>
          </div>

          {/* Depth Beat 1 */}
          <div
            ref={(el) => {
              beatRefs.current[0] = el;
            }}
            className="an-depthBeat"
            data-mirror="false"
            style={{ "--p": 0, "--px": 0, "--py": 0 } as CSSProperties}
          >
            <div className="an-depthStage">
              <figure className="an-layerFar">
                <img
                  src="/img/work/pd-aktivnatura/section-1-1440.webp"
                  width={1440}
                  height={900}
                  alt="AktivNatura 22-photo gallery wall from club hikes"
                  loading="lazy"
                />
              </figure>
              <figure className="an-layerMid">
                <img
                  src="/img/work/pd-aktivnatura/izleti-1440.webp"
                  width={1440}
                  height={900}
                  alt="AktivNatura upcoming trips page showing hike dates and difficulty"
                  loading="lazy"
                />
              </figure>
              <figure className="an-layerNear">
                <img
                  src="/img/work/pd-aktivnatura/home-390.webp"
                  width={780}
                  height={1688}
                  alt="AktivNatura homepage on a mobile screen with call button at the top"
                  loading="lazy"
                />
              </figure>
            </div>
            <p className="an-depthCaption">
              Twenty-two club trail photographs and a clear trip schedule, sized so every button is easy to tap on a phone.
            </p>
          </div>

          {/* Depth Beat 2 */}
          <div
            ref={(el) => {
              beatRefs.current[1] = el;
            }}
            className="an-depthBeat"
            data-mirror="true"
            style={{ "--p": 0, "--px": 0, "--py": 0 } as CSSProperties}
          >
            <div className="an-depthStage">
              <figure className="an-layerFar">
                <img
                  src="/img/work/pd-aktivnatura/kontakt-1440.webp"
                  width={1440}
                  height={900}
                  alt="AktivNatura contact page with direct phone, email, address and one-tap bank account copy"
                  loading="lazy"
                />
              </figure>
              <figure className="an-layerMid">
                <img
                  src="/img/work/pd-aktivnatura/blog-1440.webp"
                  width={1440}
                  height={900}
                  alt="AktivNatura club blog showing published trail stories"
                  loading="lazy"
                />
              </figure>
              <figure className="an-layerNear">
                <img
                  src="/img/work/pd-aktivnatura/mid-390.webp"
                  width={780}
                  height={1688}
                  alt="AktivNatura mobile club story and trip list"
                  loading="lazy"
                />
              </figure>
            </div>
            <p className="an-depthCaption">
              Trail stories published by volunteers, paired with a contact page where members copy the club bank account in one tap.
            </p>
          </div>
        </div>
      </section>

      {/* 5. The tool: step-by-step interactive demonstration */}
      <section className="an-toolBand" aria-labelledby="an-tool-h">
        <div className="an-wrap">
          <div className="an-bandHeader">
            <h2 id="an-tool-h">Write in Word. Paste. Published.</h2>
            <p className="an-bandLead">{current.tool}.</p>
          </div>

          <div className="an-toolShell">
            <div className="an-toolTabs" role="tablist" aria-label="How club volunteers publish a trip">
              {TOOL_STEPS.map((step, idx) => (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  id={`an-tab-${step.id}`}
                  aria-selected={stepIndex === idx}
                  aria-controls={`an-panel-${step.id}`}
                  tabIndex={stepIndex === idx ? 0 : -1}
                  className="an-toolTab"
                  onClick={() => setStepIndex(idx)}
                  onKeyDown={(e) => onTabKey(e, idx)}
                >
                  {step.label}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`an-panel-${activeStep.id}`}
              aria-labelledby={`an-tab-${activeStep.id}`}
              className="an-toolPanel"
            >
              <div className="an-toolCopy">
                <h3>{activeStep.title}</h3>
                <p>{activeStep.body}</p>
              </div>

              <div className="an-toolVisual">
                {stepIndex === 0 && (
                  <div className="an-docPreview">
                    <div className="an-docBar">
                      <span className="an-docFile">Plitvice-winter-trip.docx</span>
                      <span className="an-docState">Draft in Word</span>
                    </div>
                    <div className="an-docBody">
                      <p className="an-docMessyTitle">Winter walk across Plitvice Lakes</p>
                      <p className="an-docMessyLine">Departure: Sunday 07:00, Zagreb west parking</p>
                      <p className="an-docMessyLine">Bring warm boots, gaiters, and thermos. Easy boardwalk trail for all club members.</p>
                      <div className="an-docPhotoRow">
                        <img
                          src="/img/work/pd-aktivnatura/home-1440.webp"
                          width={1440}
                          height={786}
                          alt="Winter Plitvice boardwalk photo ready to paste"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {stepIndex === 1 && (
                  <div className="an-editorPreview">
                    <div className="an-editorBar">
                      <span className="an-editorTitle">AktivNatura Admin</span>
                      <span className="an-editorSaved">Draft saved automatically</span>
                    </div>
                    <div className="an-editorBody">
                      <div className="an-editorCleanHead">Winter walk across Plitvice Lakes</div>
                      <ul className="an-editorList">
                        <li>Broken Word fonts and inline styles stripped on paste</li>
                        <li>Trail photos shrunk automatically for mobile connections</li>
                        <li>Only approved club accounts can sign in and publish</li>
                      </ul>
                      <div className="an-editorThumb">
                        <img
                          src="/img/work/pd-aktivnatura/izleti-1440.webp"
                          width={1440}
                          height={900}
                          alt="Clean formatted trip preview matching the public trips page"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {stepIndex === 2 && (
                  <div className="an-livePreview">
                    <img
                      src="/img/work/pd-aktivnatura/blog-1440.webp"
                      width={1440}
                      height={900}
                      alt="Published AktivNatura blog showing clean member trail reports"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What changed: four plain spoken facts */}
      <section className="an-changesBand" aria-labelledby="an-changes-h">
        <div className="an-wrap">
          <div className="an-changesGrid">
            <h2 id="an-changes-h" className="an-changesHeading">
              What changed
            </h2>
            <ul className="an-changesList" role="list">
              {CHANGES.map((fact) => (
                <li key={fact} className="an-changeRow">
                  <span className="an-changeMark" aria-hidden="true" />
                  <p>{fact}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7a. Visit the live site + Book a call */}
      <section className="an-visitBand" aria-labelledby="an-visit-h">
        <div className="an-wrap">
          <div className="an-visitIn">
            <div>
              <h2 id="an-visit-h">See AktivNatura live</h2>
              <p className="an-visitLead">
                Browse the trails, trip schedule, and club blog as members see them today.
              </p>
            </div>
            <div className="an-visitActions">
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="an-visitBtn"
              >
                Visit pd-aktivnatura.hr &rarr;
              </a>
              <a href={CALL_HREF} target="_blank" rel="noopener" className="btn btn--big">
                <span className="dot dot--live" aria-hidden="true" />
                Book a call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7b. Next project band in the next project's own colours */}
      <section
        className="an-nextBand"
        aria-labelledby="an-next-h"
        style={
          {
            "--n-ground": nextPalette.ground,
            "--n-ink": nextPalette.ink,
            "--n-accent": nextPalette.accent,
            "--n-on-accent": nextPalette.onAccent,
          } as CSSProperties
        }
      >
        <div className="an-nextGlow" aria-hidden="true" />
        <a href={`/work/${next.slug}`} className="an-nextLink">
          <div className="an-nextIn">
            <div className="an-nextCopy">
              <span className="an-nextLabel">Next project</span>
              <h2 id="an-next-h" className="an-nextTitle">
                {next.name}
              </h2>
              <p className="an-nextSentence">{next.sentence}</p>
              <span className="an-nextCta">
                See {next.name} <span aria-hidden="true">&rarr;</span>
              </span>
            </div>
            <div className="an-nextPreview">
              <img
                src="/img/work/odvis/home-1440.webp"
                width={1440}
                height={786}
                alt="Odvis law firm homepage preview"
                loading="lazy"
              />
            </div>
          </div>
        </a>
      </section>
    </div>
  );
}
