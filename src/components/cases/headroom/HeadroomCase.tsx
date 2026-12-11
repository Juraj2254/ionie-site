"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { CALL_HREF, CONTACT_HREF } from "@/config/site";
import type { Project } from "@/content/work";

import NotchSlider from "@/components/kit/NotchSlider";
import NowCard from "@/components/kit/NowCard";
import "./Headroom.css";

type HomeKey = "house" | "town" | "condo";
type PanelSize = 60 | 100 | 200;
type LoadKey = "ev32" | "ev48" | "heatpump" | "range";

const HOMES: readonly { key: HomeKey; label: string }[] = [
  { key: "house", label: "House" },
  { key: "town", label: "Townhouse" },
  { key: "condo", label: "Condo" },
];

const PANELS: readonly PanelSize[] = [60, 100, 200];

const LOADS: readonly { key: LoadKey; label: string; circuit: number; wire: string }[] = [
  { key: "ev32", label: "32A EV charger", circuit: 50, wire: "8 AWG Cu" },
  { key: "ev48", label: "48A EV charger", circuit: 60, wire: "6 AWG Cu" },
  { key: "heatpump", label: "Heat pump", circuit: 40, wire: "8 AWG Cu" },
  { key: "range", label: "Induction range", circuit: 50, wire: "6 AWG Cu" },
];

const PEAK: Record<HomeKey, Record<PanelSize, number>> = {
  house: { 60: 30, 100: 38, 200: 68 },
  town: { 60: 27, 100: 34, 200: 60 },
  condo: { 60: 24, 100: 30, 200: 52 },
};

// The town's firms are shown by colour only. Their names stay in the brand file, not on the page.
const COMPETITORS = [
  { name: "Neon green", hex: "#20d878", look: "On black, with price bands for upgrades." },
  { name: "Navy", hex: "#183078", look: "With orange and stock smiles." },
  { name: "Warning red", hex: "#d83018", look: "Red and yellow on navy, condensed capitals." },
  { name: "Safety yellow", hex: "#f0b000", look: "Yellow and green, condensed capitals." },
] as const;

const PALETTE = [
  { name: "Arc violet", hex: "#9a7bff" },
  { name: "Night", hex: "#0f0d12" },
  { name: "Bone", hex: "#f4f1ec" },
  { name: "Steel", hex: "#18151d" },
  { name: "Panel", hex: "#221e29" },
  { name: "Tungsten", hex: "#ffbf66" },
] as const;

const GALLERY = [
  { title: "Garage panel reading", kind: "Seven-day clamp", year: "Meter", src: "/img/work/headroom/portrait.webp", width: 2400, height: 1350 },
  { title: "Work light at dusk", kind: "Oakland", year: "Install", src: "/img/work/headroom/hero.webp", width: 1600, height: 1200 },
  { title: "Level 2 EV charger", kind: "60A circuit", year: "EV", src: "/img/work/headroom/ev.webp", width: 1600, height: 1200 },
  { title: "Main breaker check", kind: "Spare amps", year: "Panel", src: "/img/work/headroom/hands.webp", width: 1600, height: 1200 },
  { title: "Warm interior circuit", kind: "Lighting", year: "Home", src: "/img/work/headroom/lighting.webp", width: 1600, height: 1200 },
];

const FACTS = [
  { key: "Three real numbers", text: "Shows amps in use at peak, the new circuit and amps left on one clear bar before anyone quotes a panel swap." },
  { key: "Seven-day proof", text: "Walks the homeowner through how a clamp meter measures their actual peak over a full week." },
  { key: "Straight answers", text: "Separates homes that only need a load-management module from old 60A fuse boxes that genuinely need replacing." },
  { key: "Always reachable", text: "Keeps a callback request in the opening and a round-the-clock outage line close on every screen." },
] as const;

export function HeadroomCase({ project, next }: { project: Project; next: Project }) {
  const openingRef = useRef<HTMLElement>(null);
  const townRef = useRef<HTMLDivElement>(null);
  const stageTrackRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLElement>(null);

  const [home, setHome] = useState<HomeKey>("house");
  const [panel, setPanel] = useState<PanelSize>(100);
  const [loadKey, setLoadKey] = useState<LoadKey>("ev32");
  const [feet, setFeet] = useState(35);

  const result = useMemo(() => {
    const load = LOADS.find((l) => l.key === loadKey) ?? LOADS[0];
    const peak = PEAK[home][panel];
    const used = Math.round(peak * 1.25);
    const circuit = load.circuit;
    const spare = panel - used - circuit;
    let status: "ok" | "caution" | "warn" = "ok";
    if (panel === 60) status = "warn";
    else if (spare < 5) status = "caution";

    const usedPct = Math.min(100, (used / panel) * 100);
    const newPct = Math.max(0, Math.min(100 - usedPct, (circuit / panel) * 100));
    const hours = Math.round((2.5 + feet / 25 + (home === "condo" ? 1.5 : home === "town" ? 0.5 : 0)) * 2) / 2;

    return { load, peak, used, circuit, spare, status, usedPct, newPct, hours };
  }, [home, panel, loadKey, feet]);

  const chargerX = 166 + ((feet - 5) / 95) * 168;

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
    <div className="hrm-page">
      {/* 1. OPENING */}
      <section ref={openingRef} className="hrm-opening" aria-labelledby="headroom-title">
        <div className="hrm-open-far" aria-hidden="true">
          <img src="/img/work/headroom/portrait.webp" width={2400} height={1350} alt="" />
        </div>
        <div className="hrm-open-stage">
          <div className="hrm-open-copy">
            <h1 id="headroom-title" className="hrm-open-title">
              {project.name}
            </h1>
            <p className="hrm-open-meta">
              <span className="hrm-concept-badge">Concept project</span>
              <span>
                {project.trade} · {project.place}
              </span>
            </p>
            <p className="hrm-open-lead">
              An Oakland electrical site built around one idea: measure what the panel carries for seven days before quoting a new one.
            </p>
            <div className="hrm-open-actions">
              <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
                <span className="dot dot--live" aria-hidden="true" />
                Book a call
              </a>
              <a className="btn btn--big btn--line" href={project.liveUrl} target="_blank" rel="noopener">
                Visit the site
              </a>
            </div>
          </div>

          <div className="hrm-open-visual">
            <div className="hrm-open-screen">
              <img
                src="/img/work/headroom/home-1440.webp"
                width={1440}
                height={900}
                alt="Headroom homepage showing an electrician clamping a meter with a callback form"
              />
            </div>
            <div className="hrm-open-near" aria-hidden="true">
              <img src="/img/work/headroom/hands.webp" width={1600} height={1200} alt="" />
            </div>
            <div className="hrm-open-chip" aria-hidden="true">
              <strong>41A peak</strong>
              <span>on a 100A panel</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE SENTENCE & THE TOWN */}
      <section className="hrm-sentence-band" aria-labelledby="headroom-sentence">
        <div className="hrm-inner">
          <p id="headroom-sentence" className="hrm-sentence-quote">
            {project.sentence}
          </p>

          <div ref={townRef} className="hrm-town-block">
            <h2 className="hrm-town-title">Oakland electricians, side by side</h2>
            <div className="hrm-town-row">
              {COMPETITORS.map((c) => (
                <article key={c.name} className="hrm-comp-chip">
                  <div className="hrm-swatch" style={{ background: c.hex }} aria-hidden="true" />
                  <h3 className="hrm-comp-name">{c.name}</h3>
                  <p className="hrm-comp-look">{c.look}</p>
                </article>
              ))}
              <article className="hrm-own-chip">
                <div className="hrm-own-swatch">
                  <span>Arc violet</span>
                </div>
                <div>
                  <h3 className="hrm-comp-name">Headroom</h3>
                  <p className="hrm-comp-look">Arc violet and warm tungsten on night.</p>
                </div>
              </article>
            </div>
            <p className="hrm-town-why">
              The East Bay electrical firms we looked at lean on neon green, warning yellow, red or navy, so Headroom steps apart in arc violet on deep night.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SEE IT MOVE */}
      <section className="hrm-screens-section" aria-labelledby="headroom-move">
        <div className="hrm-screens-head">
          <h2 id="headroom-move">See it move</h2>
          <p>
            The site on desktop and phone, from the opening callback form straight into the panel load check.
          </p>
        </div>

        <div ref={stageTrackRef} className="hrm-stage-track">
          <div className="hrm-stage-sticky">
            <div className="hrm-stage-world">
              <div className="hrm-plane hrm-plane-desk-l">
                <img
                  src="/img/work/headroom/screen-lower-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Headroom recent Oakland electrical installations on desktop"
                />
              </div>
              <div className="hrm-plane hrm-plane-desk-c">
                <img
                  src="/img/work/headroom/home-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Headroom opening screen on desktop"
                />
              </div>
              <div className="hrm-plane hrm-plane-desk-r">
                <img
                  src="/img/work/headroom/screen-tool-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Headroom EV and panel headroom bar estimator on desktop"
                />
              </div>
              <div className="hrm-plane hrm-plane-phone-l">
                <img
                  src="/img/work/headroom/home-390.webp"
                  width={390}
                  height={780}
                  loading="lazy"
                  alt="Headroom opening screen on a phone"
                />
              </div>
              <div className="hrm-plane hrm-plane-phone-r">
                <img
                  src="/img/work/headroom/screen-tool-390.webp"
                  width={390}
                  height={780}
                  loading="lazy"
                  alt="Headroom panel estimator on a phone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE TOOL, WORKING */}
      <section className="hrm-tool-section" aria-labelledby="headroom-tool-h">
        <div className="hrm-inner">
          <div className="hrm-tool-header">
            <h2 id="headroom-tool-h">The headroom bar, working</h2>
            <p className="hrm-tool-note">
              Does the panel stay? The home, the panel size and the new load decide. Concept project, so every figure is illustrative.
            </p>
          </div>

          <div className="hrm-tool-grid">
            <div className="hrm-tool-controls">
              <fieldset className="hrm-group">
                <legend className="hrm-legend">Home type</legend>
                <div className="hrm-row-3">
                  {HOMES.map((h) => (
                    <button
                      key={h.key}
                      type="button"
                      className="hrm-opt-btn"
                      aria-pressed={home === h.key}
                      onClick={() => setHome(h.key)}
                    >
                      <span>{h.label}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="hrm-group">
                <legend className="hrm-legend">Existing panel rating</legend>
                <div className="hrm-row-3">
                  {PANELS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      className="hrm-opt-btn"
                      aria-pressed={panel === p}
                      onClick={() => setPanel(p)}
                    >
                      <span>{p}A panel</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="hrm-group">
                <legend className="hrm-legend">What is being added</legend>
                <div className="hrm-row-2">
                  {LOADS.map((l) => (
                    <button
                      key={l.key}
                      type="button"
                      className="hrm-opt-btn"
                      aria-pressed={loadKey === l.key}
                      onClick={() => setLoadKey(l.key)}
                    >
                      <span>{l.label}</span>
                      <small>{l.circuit}A circuit</small>
                    </button>
                  ))}
                </div>
              </fieldset>

              <NotchSlider
                label="Cable run from panel"
                min={5}
                max={100}
                step={5}
                detents={[10, 25, 45, 70, 95]}
                defaultValue={35}
                decimals={0}
                suffix=" ft"
                tone="#9a7bff"
                ink="#f4f1ec"
                mute="#bdb6c8"
                off="#3a3446"
                halo="#221e29"
                autoplay={false}
                sound={false}
                onChange={(v) => setFeet(Math.round(v))}
              />
            </div>

            <div className={`hrm-meter${result.status === "warn" ? " hrm-meter--warn" : ""}`} aria-live="polite">
              <div>
                <h3 className="hrm-verdict-h">
                  {result.status === "ok"
                    ? "Your panel can take it."
                    : result.status === "caution"
                      ? "Tight, but no new panel."
                      : "This one does need replacing."}
                </h3>
                <p className="hrm-verdict-p">
                  {result.status === "ok"
                    ? `Typical homes like this peak near ${result.peak}A. With the 125% code margin, a ${result.circuit}A circuit fits inside ${panel}A.`
                    : result.status === "caution"
                      ? `A load-management module pauses the new circuit only when the dryer and oven run together, so the ${panel}A panel stays.`
                      : `A 60A fuse box has no room for a ${result.circuit}A circuit, managed or not. A 200A service upgrade is needed.`}
                </p>
              </div>

              <div className="hrm-bar-block">
                <div className="hrm-bar-track" aria-hidden="true">
                  <div className="hrm-bar-used" style={{ width: `${result.usedPct.toFixed(1)}%` }} />
                  <div
                    className={`hrm-bar-new${result.spare < 0 ? " hrm-bar-new--over" : ""}`}
                    style={{ width: `${result.newPct.toFixed(1)}%` }}
                  />
                </div>
                <div className="hrm-amp-row">
                  <div className="hrm-amp-cell">
                    <span className="hrm-amp-val">{result.used}A</span>
                    <span className="hrm-amp-lbl">In use at peak</span>
                  </div>
                  <div className="hrm-amp-cell">
                    <span className="hrm-amp-val hrm-amp-val--violet">{result.circuit}A</span>
                    <span className="hrm-amp-lbl">New circuit</span>
                  </div>
                  <div className="hrm-amp-cell">
                    <span className={`hrm-amp-val${result.spare < 0 ? " hrm-amp-val--tungsten" : ""}`}>
                      {result.spare >= 0 ? `${result.spare}A` : `${-result.spare}A`}
                    </span>
                    <span className="hrm-amp-lbl">{result.spare >= 0 ? "Amps left" : "Amps over"}</span>
                  </div>
                </div>
              </div>

              <div className="hrm-schem-wrap">
                <svg
                  className="hrm-schem-svg"
                  viewBox="0 0 380 156"
                  role="img"
                  aria-label={`Diagram showing a ${feet} foot run from a ${panel} amp panel to a ${result.circuit} amp circuit`}
                >
                  <rect x="18" y="24" width="68" height="86" rx="8" fill="#18151d" stroke="#f4f1ec" strokeOpacity="0.45" strokeWidth="1.5" />
                  <text x="52" y="60" textAnchor="middle" fill="#f4f1ec" fontSize="14" fontWeight="700">
                    {panel}A
                  </text>
                  <text x="52" y="80" textAnchor="middle" fill="#bdb6c8" fontSize="12">
                    Panel
                  </text>

                  <path
                    d={`M86 68 H108 V126 H${chargerX.toFixed(1)} V74`}
                    fill="none"
                    stroke={result.status === "warn" ? "#ffbf66" : "#9a7bff"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <line x1="108" y1="142" x2={chargerX.toFixed(1)} y2="142" stroke="#bdb6c8" strokeOpacity="0.55" strokeWidth="1.2" />
                  <text x={((108 + chargerX) / 2).toFixed(1)} y="138" textAnchor="middle" fill="#f4f1ec" fontSize="12" fontWeight="600">
                    {feet} ft run
                  </text>

                  <g transform={`translate(${(chargerX - 34).toFixed(1)} 28)`}>
                    <rect x="0" y="0" width="68" height="46" rx="8" fill="#221e29" stroke={result.status === "warn" ? "#ffbf66" : "#9a7bff"} strokeWidth="1.8" />
                    <text x="34" y="28" textAnchor="middle" fill="#f4f1ec" fontSize="13" fontWeight="700">
                      {result.circuit}A
                    </text>
                  </g>
                </svg>
                <div className="hrm-schem-meta">
                  <span>
                    {result.circuit}A 2-pole · {result.load.wire} · {feet} ft
                  </span>
                  <span>{result.status === "warn" ? "2 days with utility reconnect" : `${result.hours} hours, same day`}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE BRAND PLATE */}
      <section ref={brandRef} className="hrm-brand-section" aria-labelledby="headroom-brand-h">
        <div className="hrm-inner hrm-brand-grid">
          <div className="hrm-brand-left">
            <h2 id="headroom-brand-h" className="sr-only">
              The Headroom brand
            </h2>
            <div>
              <img
                className="hrm-brand-logo-img"
                src="/img/work/headroom/logo/primary.svg"
                width={308}
                height={44}
                alt="Headroom wordmark with an arc violet block above the shoulder of the h"
              />
            </div>

            <div className="hrm-specimen-stage">
              <p className="hrm-specimen-word" aria-hidden="true">
                100A
              </p>
              <p className="hrm-specimen-sub">
                One violet block fills the empty room above the shoulder of the h. Wide, squared Saira Expanded letters read like an electrical meter instead of shouting in condensed capitals.
              </p>
            </div>

            <div className="hrm-palette-strip">
              {PALETTE.map((c) => (
                <div key={c.name} className="hrm-swatch-card">
                  <div className="hrm-swatch-block" style={{ background: c.hex }} aria-hidden="true" />
                  <span className="hrm-swatch-name">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hrm-brand-photos">
            <div className="hrm-brand-back" aria-hidden="true">
              <img src="/img/work/headroom/ev.webp" width={1600} height={1200} loading="lazy" alt="" />
            </div>
            <div className="hrm-brand-card-wrap">
              <NowCard
                label="Headroom photography"
                releases={GALLERY}
                rim="#9a7bff"
                ink="#f4f1ec"
                frameBg="#09080c"
                autoplay={false}
                sound={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT IT DOES FOR THE VISITOR */}
      <section className="hrm-visitor-section" aria-labelledby="headroom-visitor-h">
        <div className="hrm-inner">
          <h2 id="headroom-visitor-h" className="hrm-visitor-head">
            What it does for the visitor
          </h2>
          <ul className="hrm-fact-list" role="list">
            {FACTS.map((f) => (
              <li key={f.key} className="hrm-fact-row">
                <span className="hrm-fact-key">{f.key}</span>
                <p className="hrm-fact-text">{f.text}</p>
              </li>
            ))}
          </ul>

          <div className="hrm-visit-bar">
            <div className="hrm-visit-copy">
              <h3>Explore the live Headroom site</h3>
              <p>Walk through the concept site yourself, or talk to us about building one for your business.</p>
            </div>
            <div className="hrm-visit-actions">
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
        className="hrm-next-band"
        style={
          {
            "--next-ground": next.ground,
            "--next-ink": next.ink,
            "--next-accent": next.accent,
          } as CSSProperties
        }
      >
        <div className="hrm-next-inner">
          <div className="hrm-next-copy">
            <span className="hrm-next-meta">
              Next project · {next.trade} · {next.place}
            </span>
            <span className="hrm-next-name">{next.name}</span>
            <p className="hrm-next-sentence">{next.sentence}</p>
          </div>
          <div className="hrm-next-preview">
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
