"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { CALL_HREF, CONTACT_HREF } from "@/config/site";
import type { Project } from "@/content/work";

import NotchSlider from "@/components/kit/NotchSlider";
import NowCard from "@/components/kit/NowCard";
import "./Fallow.css";

type FeatureKey = "lawn" | "planting" | "patio" | "wall" | "lighting";

const FEATURES: readonly { key: FeatureKey; label: string; path: string }[] = [
  { key: "lawn", label: "Lawn", path: "M3 19h18M5 19c1-4 1-7 0-10M9 19c.5-5 .5-8-.5-12M13 19c0-5 .5-9 2-12M17 19c.5-4 1-6 2.5-8" },
  { key: "planting", label: "Planting", path: "M12 21v-8M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 11c0-4 2-7 6-7 0 4-2 7-6 7z" },
  { key: "patio", label: "Limestone patio", path: "M3 5h18v14H3zM3 12h18M10 5v7M15 12v7" },
  { key: "wall", label: "Stone wall", path: "M3 9h7v5H3zM10 9h11v5H10zM6 14h9v5H6zM3 4h10v5H3zM13 4h8v5" },
  { key: "lighting", label: "Lighting", path: "M12 3v3M5 7l2 2M19 7l-2 2M8.5 15a4 4 0 1 1 7 0L15 18H9zM9.5 21h5" },
];

// The town's firms are shown by colour only. Their names stay in the brand file, not on the page.
const COMPETITORS = [
  { name: "Lime green", hex: "#a0c040", look: "A tree roundel and a slider of patios." },
  { name: "Leaf green", hex: "#68b000", look: "Capitals, a sprout swirl, a blurred garden photo." },
  { name: "Patio orange", hex: "#d07830", look: "A stone roundel, photo carousels, a chat pop-up." },
] as const;

const PALETTE = [
  { name: "Foxglove", hex: "#d23a78" },
  { name: "Shade", hex: "#003c34" },
  { name: "Petal white", hex: "#fdf3f5" },
  { name: "Loam", hex: "#1b080f" },
  { name: "Petal", hex: "#ffc5d5" },
  { name: "Yew", hex: "#2f7a6c" },
] as const;

const GALLERY = [
  { title: "Evening terrace, Rathgar", kind: "25 min a week", year: "Garden", src: "/img/work/fallow/hero.webp", width: 2400, height: 1350 },
  { title: "Mulched fern border", kind: "12 min a week", year: "Planting", src: "/img/work/fallow/planting.webp", width: 1400, height: 1751 },
  { title: "Irish limestone joints", kind: "5 min a week", year: "Paving", src: "/img/work/fallow/paving.webp", width: 1600, height: 1067 },
  { title: "Steel-edged lawn", kind: "10 min a week", year: "Lawn", src: "/img/work/fallow/lawn.webp", width: 1800, height: 1200 },
  { title: "June deadheading", kind: "Care round", year: "Detail", src: "/img/work/fallow/detail.webp", width: 1400, height: 1751 },
];

const FACTS = [
  { key: "Upkeep first", text: "Answers the homeowner's real worry on the first scroll: how many minutes a week the garden will ask for once it is built." },
  { key: "Dublin area check", text: "Checks whether the visitor's Dublin postcode sits inside the weekly care round before they book a visit." },
  { key: "Four seasons shown", text: "Switches between spring, summer, autumn and winter care lists so the owner sees what stays theirs and what the gardener handles." },
  { key: "One clear visit", text: "Leads every section to one free 45-minute garden visit with open days right on the page." },
] as const;

function upkeepOf(area: number, selected: FeatureKey[], sloped: boolean) {
  const has = (k: FeatureKey) => selected.includes(k);
  const rows: { label: string; detail: string; mins: number }[] = [];
  let rawMins = 0;

  if (has("lawn")) {
    const m = Math.round(area * 0.45);
    const mins = Math.round(m * 0.2);
    rawMins += m * 0.2;
    rows.push({ label: `Lawn (${m} m²)`, detail: "Mow and steel edge", mins });
  }
  if (has("planting")) {
    const m = Math.round(area * 0.25);
    const mins = Math.round(m * 0.25);
    rawMins += m * 0.25;
    rows.push({ label: `Mulched borders (${m} m²)`, detail: "Deadhead and hand weed", mins });
  }
  if (has("patio")) {
    const m = Math.round(area * 0.2);
    const mins = Math.max(1, Math.round(m * 0.04));
    rawMins += m * 0.04;
    rows.push({ label: `Limestone patio (${m} m²)`, detail: "Quick sweep", mins });
  }
  if (has("wall")) {
    const m = Math.round(Math.sqrt(area) * 1.2);
    rows.push({ label: `Granite wall (${m} m)`, detail: "No weekly work", mins: 0 });
  }
  if (has("lighting")) {
    const lights = Math.max(4, Math.round(area / 14));
    rows.push({ label: `Low-voltage lighting (${lights} lights)`, detail: "Timer controlled", mins: 0 });
  }

  const totalMins = rawMins > 0 ? Math.round((4 + rawMins) * (sloped ? 1.1 : 1)) : 0;
  let weeks =
    1 +
    (has("lawn") ? 0.5 : 0) +
    (has("planting") ? 1 : 0) +
    (has("patio") ? (area * 0.2) / 22 : 0) +
    (has("wall") ? Math.sqrt(area) / 7 : 0) +
    (has("lighting") ? 0.5 : 0) +
    (sloped ? 1 : 0);
  weeks = Math.max(2, Math.round(weeks));
  const wd = Math.sqrt(area * 1.6);
  const dims = `About ${Math.round(wd)} x ${Math.round(area / wd)} m`;

  return {
    rows,
    totalMins,
    weeks: selected.length ? `${weeks} to ${weeks + 2} weeks on site` : "Design plan in 2 to 3 weeks",
    dims,
  };
}

export function FallowCase({ project, next }: { project: Project; next: Project }) {
  const openingRef = useRef<HTMLElement>(null);
  const townRef = useRef<HTMLDivElement>(null);
  const stageTrackRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLElement>(null);

  const [area, setArea] = useState(120);
  const [features, setFeatures] = useState<FeatureKey[]>(["lawn", "planting", "patio"]);
  const [sloped, setSloped] = useState(false);

  const toggleFeature = (k: FeatureKey) => {
    setFeatures((prev) => (prev.includes(k) ? prev.filter((item) => item !== k) : [...prev, k]));
  };

  const calc = useMemo(() => upkeepOf(area, features, sloped), [area, features, sloped]);
  const plotScale = 0.68 + (0.32 * (area - 20)) / 280;

  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqFine = window.matchMedia("(pointer: fine)");
    if (mqReduce.matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 900;

      if (openingRef.current) {
        const r = openingRef.current.getBoundingClientRect();
        const op = clamp01(-r.top / Math.max(1, r.height));
        cx += (tx - cx) * 0.1;
        cy += (ty - cy) * 0.1;
        openingRef.current.style.setProperty("--op", op.toFixed(4));
        openingRef.current.style.setProperty("--px", cx.toFixed(4));
        openingRef.current.style.setProperty("--py", cy.toFixed(4));
        if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
          raf = requestAnimationFrame(update);
        }
      }

      if (townRef.current) {
        const r = townRef.current.getBoundingClientRect();
        const tp = clamp01((vh - r.top) / (vh + r.height));
        townRef.current.style.setProperty("--tp", tp.toFixed(4));
      }

      if (stageTrackRef.current) {
        const r = stageTrackRef.current.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const sp = clamp01(-r.top / span);
        stageTrackRef.current.style.setProperty("--sp", sp.toFixed(4));
      }

      if (brandRef.current) {
        const r = brandRef.current.getBoundingClientRect();
        const bp = clamp01((vh - r.top) / (vh + r.height));
        brandRef.current.style.setProperty("--bp", bp.toFixed(4));
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!mqFine.matches || !openingRef.current) return;
      const r = openingRef.current.getBoundingClientRect();
      if (r.bottom < 0) return;
      tx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      ty = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      schedule();
    };

    const onPointerLeave = () => {
      tx = 0;
      ty = 0;
      schedule();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    openingRef.current?.addEventListener("pointermove", onPointerMove, { passive: true });
    openingRef.current?.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const el = openingRef.current;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      el?.removeEventListener("pointermove", onPointerMove);
      el?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="flw-page">
      {/* 1. OPENING */}
      <section ref={openingRef} className="flw-opening" aria-labelledby="fallow-title">
        <div className="flw-open-far" aria-hidden="true">
          <img src="/img/work/fallow/hero.webp" width={2400} height={1350} alt="" />
        </div>
        <div className="flw-open-stage">
          <div className="flw-open-copy">
            <h1 id="fallow-title" className="flw-open-title">
              {project.name}
            </h1>
            <p className="flw-open-meta">
              <span className="flw-concept-badge">Concept project</span>
              <span>
                {project.trade} · {project.place}
              </span>
            </p>
            <p className="flw-open-lead">
              A Dublin garden design site built around one promise: under an hour a week of upkeep, written into every quote.
            </p>
            <div className="flw-open-actions">
              <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
                <span className="dot dot--live" aria-hidden="true" />
                Book a call
              </a>
              <a className="btn btn--big btn--line" href={project.liveUrl} target="_blank" rel="noopener">
                Visit the site
              </a>
            </div>
          </div>

          <div className="flw-open-visual">
            <div className="flw-open-screen">
              <img
                src="/img/work/fallow/home-1440.webp"
                width={1440}
                height={900}
                alt="Fallow homepage showing an evening Dublin garden and a free garden visit postcode checker"
              />
            </div>
            <div className="flw-open-near" aria-hidden="true">
              <img src="/img/work/fallow/planting.webp" width={1400} height={1751} alt="" />
            </div>
            <div className="flw-open-chip" aria-hidden="true">
              <strong>25 min</strong>
              <span>weekly upkeep</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE SENTENCE & THE TOWN */}
      <section className="flw-sentence-band" aria-labelledby="fallow-sentence">
        <div className="flw-inner">
          <p id="fallow-sentence" className="flw-sentence-quote">
            {project.sentence}
          </p>

          <div ref={townRef} className="flw-town-block">
            <h2 className="flw-town-title">Dublin garden companies, side by side</h2>
            <div className="flw-town-row">
              {COMPETITORS.map((c) => (
                <article key={c.name} className="flw-comp-chip">
                  <div className="flw-swatch" style={{ background: c.hex }} aria-hidden="true" />
                  <h3 className="flw-comp-name">{c.name}</h3>
                  <p className="flw-comp-look">{c.look}</p>
                </article>
              ))}
              <article className="flw-own-chip">
                <div className="flw-own-swatch">
                  <span>Foxglove</span>
                </div>
                <div>
                  <h3 className="flw-comp-name">Fallow</h3>
                  <p className="flw-comp-look">Foxglove pink and deep shade on petal white.</p>
                </div>
              </article>
            </div>
            <p className="flw-town-why">
              The Dublin garden firms we looked at wear lawn green or patio orange, so Fallow steps out of the row in foxglove pink and deep garden shade.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SEE IT MOVE */}
      <section className="flw-screens-section" aria-labelledby="fallow-move">
        <div className="flw-screens-head">
          <h2 id="fallow-move">See it move</h2>
          <p>
            The site on desktop and phone, from the evening garden straight into the upkeep quote.
          </p>
        </div>

        <div ref={stageTrackRef} className="flw-stage-track">
          <div className="flw-stage-sticky">
            <div className="flw-stage-world">
              <div className="flw-plane flw-plane-desk-l">
                <img
                  src="/img/work/fallow/screen-lower-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Fallow Dublin coverage map and care plans section on desktop"
                />
              </div>
              <div className="flw-plane flw-plane-desk-c">
                <img
                  src="/img/work/fallow/home-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Fallow opening screen on desktop"
                />
              </div>
              <div className="flw-plane flw-plane-desk-r">
                <img
                  src="/img/work/fallow/screen-tool-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Fallow interactive garden upkeep estimator on desktop"
                />
              </div>
              <div className="flw-plane flw-plane-phone-l">
                <img
                  src="/img/work/fallow/home-390.webp"
                  width={390}
                  height={780}
                  loading="lazy"
                  alt="Fallow opening screen on a phone"
                />
              </div>
              <div className="flw-plane flw-plane-phone-r">
                <img
                  src="/img/work/fallow/screen-tool-390.webp"
                  width={390}
                  height={780}
                  loading="lazy"
                  alt="Fallow upkeep estimator on a phone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE TOOL, WORKING */}
      <section className="flw-tool-section" aria-labelledby="fallow-tool-h">
        <div className="flw-inner">
          <div className="flw-tool-header">
            <h2 id="fallow-tool-h">The upkeep quote, working</h2>
            <p className="flw-tool-note">
              The garden&rsquo;s size and what goes in it add up to minutes of upkeep a week. Concept project, so every figure is illustrative.
            </p>
          </div>

          <div className="flw-tool-grid">
            <div className="flw-tool-controls">
              <NotchSlider
                label="Garden area"
                min={20}
                max={300}
                step={5}
                detents={[40, 80, 120, 180, 240]}
                defaultValue={120}
                decimals={0}
                suffix=" m²"
                tone="#d23a78"
                ink="#1b080f"
                mute="#4f3640"
                off="#decbd2"
                halo="#ffffff"
                autoplay={false}
                sound={false}
                onChange={(v) => setArea(Math.round(v))}
              />

              <fieldset className="flw-control-group">
                <legend className="flw-control-legend">What the garden has</legend>
                <div className="flw-feat-grid">
                  {FEATURES.map((f) => {
                    const active = features.includes(f.key);
                    return (
                      <button
                        key={f.key}
                        type="button"
                        className="flw-feat-btn"
                        aria-pressed={active}
                        onClick={() => toggleFeature(f.key)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d={f.path} />
                        </svg>
                        <span>{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="flw-control-group">
                <legend className="flw-control-legend">Ground</legend>
                <div className="flw-ground-row">
                  <button
                    type="button"
                    className="flw-feat-btn"
                    aria-pressed={!sloped}
                    onClick={() => setSloped(false)}
                  >
                    <span>Flat ground</span>
                  </button>
                  <button
                    type="button"
                    className="flw-feat-btn"
                    aria-pressed={sloped}
                    onClick={() => setSloped(true)}
                  >
                    <span>Sloped ground</span>
                  </button>
                </div>
              </fieldset>
            </div>

            <div className="flw-tool-result" aria-live="polite">
              <div className="flw-result-top">
                <p className="flw-result-minutes">
                  {calc.totalMins > 0 ? calc.totalMins : "0"}
                  <span className="flw-result-unit">min a week</span>
                </p>
                <p className="flw-result-verdict">
                  {calc.totalMins === 0
                    ? "No weekly garden chores counted for this selection."
                    : calc.totalMins <= 60
                      ? "Under an hour a week, averaged across the year."
                      : "Over an hour a week. Trim the lawn or border area to keep it under 60."}
                </p>
              </div>

              <div className="flw-plot-wrap">
                <svg
                  className="flw-plot-svg"
                  viewBox="0 0 320 200"
                  role="img"
                  aria-label={`Illustrative ${area} square metre garden plan`}
                  style={{ transform: `scale(${plotScale.toFixed(3)})` }}
                >
                  <rect x="16" y="16" width="288" height="168" rx="14" fill="#064c42" stroke="#ffc5d5" strokeOpacity="0.35" strokeWidth="1.5" />
                  {sloped && (
                    <g stroke="#ffc5d5" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="4 4" fill="none">
                      <path d="M24 58 Q160 44 296 64" />
                      <path d="M24 104 Q160 90 296 112" />
                      <path d="M24 150 Q160 138 296 158" />
                    </g>
                  )}
                  {features.includes("lawn") && (
                    <rect x="34" y="42" width="144" height="114" rx="10" fill="#2f7a6c" />
                  )}
                  {features.includes("planting") && (
                    <g fill="#d23a78" fillOpacity="0.88">
                      <circle cx="52" cy="34" r="9" />
                      <circle cx="76" cy="31" r="11" />
                      <circle cx="102" cy="33" r="9" />
                      <circle cx="132" cy="32" r="10" />
                      <circle cx="160" cy="34" r="8" />
                      <circle cx="48" cy="166" r="10" />
                      <circle cx="78" cy="168" r="9" />
                      <circle cx="110" cy="166" r="11" />
                      <circle cx="144" cy="168" r="9" />
                    </g>
                  )}
                  {features.includes("patio") && (
                    <g fill="#fdf3f5" fillOpacity="0.86" stroke="#003c34" strokeWidth="1.5">
                      <rect x="192" y="42" width="46" height="54" rx="4" />
                      <rect x="242" y="42" width="46" height="54" rx="4" />
                      <rect x="192" y="100" width="46" height="54" rx="4" />
                      <rect x="242" y="100" width="46" height="54" rx="4" />
                    </g>
                  )}
                  {features.includes("wall") && (
                    <rect x="16" y="16" width="288" height="9" rx="4" fill="#ffc5d5" />
                  )}
                  {features.includes("lighting") && (
                    <g fill="#ffc5d5">
                      <circle cx="38" cy="152" r="4" />
                      <circle cx="176" cy="152" r="4" />
                      <circle cx="196" cy="38" r="4" />
                      <circle cx="284" cy="38" r="4" />
                      <circle cx="284" cy="160" r="4" />
                    </g>
                  )}
                </svg>
                <div className="flw-plot-meta">
                  <span>{calc.dims}</span>
                  <span>{calc.weeks}</span>
                </div>
              </div>

              <ul className="flw-breakdown">
                {calc.rows.map((row) => (
                  <li key={row.label}>
                    <span>
                      {row.label} · {row.detail}
                    </span>
                    <strong>{row.mins} min</strong>
                  </li>
                ))}
                {calc.totalMins > 0 && (
                  <li>
                    <span>General paths and tidy{sloped ? " (sloped +10%)" : ""}</span>
                    <strong>{Math.max(4, calc.totalMins - calc.rows.reduce((sum, r) => sum + r.mins, 0))} min</strong>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE BRAND PLATE */}
      <section ref={brandRef} className="flw-brand-section" aria-labelledby="fallow-brand-h">
        <div className="flw-inner flw-brand-grid">
          <div className="flw-brand-left">
            <h2 id="fallow-brand-h" className="sr-only">
              The Fallow brand
            </h2>
            <div className="flw-brand-logo-box">
              <img
                className="flw-brand-logo-img"
                src="/img/work/fallow/logo/reversed.svg"
                width={316}
                height={56}
                alt="Fallow sundial symbol and wordmark"
              />
            </div>

            <div className="flw-specimen-stage">
              <p className="flw-specimen-word" aria-hidden="true">
                Foxglove
              </p>
              <p className="flw-specimen-sub">
                A sundial mark with its shadow cut out, carried into the letter o. Heavy slab letters in Pridi sit like a painted nursery sign, paired with Sintony for plain reading.
              </p>
            </div>

            <div className="flw-palette-strip">
              {PALETTE.map((c) => (
                <div key={c.name} className="flw-swatch-card">
                  <div className="flw-swatch-block" style={{ background: c.hex }} aria-hidden="true" />
                  <span className="flw-swatch-name">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flw-brand-photos">
            <div className="flw-brand-back" aria-hidden="true">
              <img src="/img/work/fallow/before.webp" width={1800} height={1200} loading="lazy" alt="" />
            </div>
            <div className="flw-brand-card-wrap">
              <NowCard
                label="Fallow photography"
                releases={GALLERY}
                rim="#ffc5d5"
                ink="#fdf3f5"
                frameBg="#002a24"
                autoplay={false}
                sound={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT IT DOES FOR THE VISITOR */}
      <section className="flw-visitor-section" aria-labelledby="fallow-visitor-h">
        <div className="flw-inner">
          <h2 id="fallow-visitor-h" className="flw-visitor-head">
            What it does for the visitor
          </h2>
          <ul className="flw-fact-list" role="list">
            {FACTS.map((f) => (
              <li key={f.key} className="flw-fact-row">
                <span className="flw-fact-key">{f.key}</span>
                <p className="flw-fact-text">{f.text}</p>
              </li>
            ))}
          </ul>

          <div className="flw-visit-bar">
            <div className="flw-visit-copy">
              <h3>Explore the live Fallow site</h3>
              <p>Walk through the concept site yourself, or talk to us about building one for your business.</p>
            </div>
            <div className="flw-visit-actions">
              <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
                <span className="dot dot--live" aria-hidden="true" />
                Book a call
              </a>
              <a className="btn btn--big btn--line" href={project.liveUrl} target="_blank" rel="noopener">
                Visit {project.liveUrl.replace("https://", "")} <span aria-hidden="true">&rarr;</span>
              </a>
              <a className="btn btn--big btn--line" href={CONTACT_HREF}>
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEXT PROJECT */}
      <a
        href={`/work/${next.slug}`}
        className="flw-next-band"
        style={
          {
            "--next-ground": next.ground,
            "--next-ink": next.ink,
            "--next-accent": next.accent,
          } as CSSProperties
        }
      >
        <div className="flw-next-inner">
          <div className="flw-next-copy">
            <span className="flw-next-meta">
              Next project · {next.trade} · {next.place}
            </span>
            <span className="flw-next-name">{next.name}</span>
            <p className="flw-next-sentence">{next.sentence}</p>
          </div>
          <div className="flw-next-preview">
            <img
              src={`/img/work/${next.slug}/home-1440.webp`}
              width={1440}
              height={900}
              loading="lazy"
              alt={`${next.name} opening screen`}
            />
          </div>
        </div>
      </a>
    </div>
  );
}
