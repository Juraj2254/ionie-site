"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { CALL_HREF, CONTACT_HREF } from "@/config/site";
import type { Project } from "@/content/work";

import NowCard from "@/components/kit/NowCard";
import "./Halfhour.css";

type JobKey = "leak" | "drain" | "heat" | "toilet" | "sos";

const JOBS: readonly { key: JobKey; label: string; time: string }[] = [
  { key: "leak", label: "Leak", time: "45 to 90 min on site" },
  { key: "drain", label: "Clogged drain", time: "30 to 60 min on site" },
  { key: "heat", label: "No hot water", time: "1 to 2 hours on site" },
  { key: "toilet", label: "Toilet", time: "30 to 75 min on site" },
  { key: "sos", label: "Emergency", time: "Until it is safe" },
];

const NEIGHBOURHOODS = [
  { name: "Uptown", zip: "55408", startMin: 14 },
  { name: "North Loop", zip: "55401", startMin: 11 },
  { name: "Linden Hills", zip: "55410", startMin: 16 },
  { name: "Northeast", zip: "55413", startMin: 9 },
  { name: "Longfellow", zip: "55406", startMin: 13 },
] as const;

const WINDOWS_STD = [
  { label: "Today, 2 to 2:30 pm", tag: "Earliest" },
  { label: "Today, 3:30 to 4 pm", tag: "2 left" },
  { label: "Today, 5 to 5:30 pm", tag: "Open" },
  { label: "Tomorrow, 8 to 8:30 am", tag: "Open" },
] as const;

const WINDOWS_SOS = [
  { label: "Right now", tag: "Nearest van" },
  { label: "Within 2 hours", tag: "If it can wait" },
] as const;

// The town's firms are shown by colour only. Their names stay in the brand file, not on the page.
const COMPETITORS = [
  { name: "Forest green", hex: "#306840", look: "A mascot and lime accents." },
  { name: "Royal blue", hex: "#0060a0", look: "Gold accents and smiling portraits." },
  { name: "Franchise red", hex: "#d82818", look: "Red and navy blocks." },
  { name: "Sky blue", hex: "#1070a8", look: "Blue, red and yellow coupon tiles." },
] as const;

const PALETTE = [
  { name: "Lake ice", hex: "#00b3c8" },
  { name: "Ink", hex: "#071318" },
  { name: "Frost", hex: "#eef3f3" },
  { name: "Deep ice", hex: "#037382" },
  { name: "Slate", hex: "#55646b" },
  { name: "Signal red", hex: "#e5484d" },
] as const;

const GALLERY = [
  { title: "Front path at dusk", kind: "Minneapolis winter", year: "Arrival", src: "/img/work/halfhour/hero.webp", width: 2400, height: 1350 },
  { title: "Basement water heater", kind: "No hot water", year: "Heating", src: "/img/work/halfhour/heater.webp", width: 1600, height: 1200 },
  { title: "Under-sink trap repair", kind: "Leak repair", year: "Plumbing", src: "/img/work/halfhour/sink.webp", width: 1600, height: 1200 },
  { title: "Bath valve check", kind: "Fixture repair", year: "Bath", src: "/img/work/halfhour/bath.webp", width: 1600, height: 1200 },
  { title: "Morning dispatch", kind: "On the route", year: "Team", src: "/img/work/halfhour/owner.webp", width: 1400, height: 788 },
];

const FACTS = [
  { key: "Thirty minutes", text: "Replaces vague morning or afternoon slots with a real 30-minute arrival bracket." },
  { key: "Neighbourhood check", text: "Confirms coverage for 20 Minneapolis neighbourhoods right inside the booking step." },
  { key: "Van on a map", text: "Shows the route across local streets and counts down the minutes to the front door." },
  { key: "Emergency path", text: "Keeps urgent leaks separate in signal red, with main-valve advice and direct dispatch." },
] as const;

const MAP_BLOCKS = (() => {
  const xs = [0, 108, 246, 362, 460];
  const ys = [0, 112, 238, 360];
  const rects: { x: number; y: number; w: number; h: number }[] = [];
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 3; r++) {
      const x0 = xs[c] + 9;
      const x1 = xs[c + 1] - 9;
      const y0 = ys[r] + 9;
      const y1 = ys[r + 1] - 9;
      const mx = (x0 + x1) / 2;
      const my = (y0 + y1) / 2;
      const quads = [
        [x0, y0, mx - 4, my - 4],
        [mx + 4, y0, x1, my - 4],
        [x0, my + 4, mx - 4, y1],
        [mx + 4, my + 4, x1, y1],
      ];
      for (const [a, b, c2, d] of quads) {
        if (c2 - a > 6 && d - b > 6) rects.push({ x: a, y: b, w: c2 - a, h: d - b });
      }
    }
  }
  return rects;
})();

const ROUTE_D = "M30 312H108V238H246V112H362V72";

export function HalfhourCase({ project, next }: { project: Project; next: Project }) {
  const openingRef = useRef<HTMLElement>(null);
  const townRef = useRef<HTMLDivElement>(null);
  const stageTrackRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLElement>(null);
  const trackerRef = useRef<HTMLElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const vanRef = useRef<SVGGElement>(null);

  const [job, setJob] = useState<JobKey>("leak");
  const [hoodIdx, setHoodIdx] = useState(0);
  const [winIdx, setWinIdx] = useState(0);
  const [runId, setRunId] = useState(0);

  const [etaMins, setEtaMins] = useState(5);
  const [driveState, setDriveState] = useState<"live" | "done">("live");

  const windows = job === "sos" ? WINDOWS_SOS : WINDOWS_STD;
  const activeWin = windows[Math.min(winIdx, windows.length - 1)];
  const hood = NEIGHBOURHOODS[hoodIdx];
  const jobInfo = useMemo(() => JOBS.find((j) => j.key === job) ?? JOBS[0], [job]);
  const isSos = job === "sos";

  // This effect drives the van along the SVG route and mirrors the animation's clock into state.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const pathEl = routeRef.current;
    const vanEl = vanRef.current;
    if (!pathEl || !vanEl) return;

    const len = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${len} ${len}`;
    const startMin = hood.startMin;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || runId === 0) {
      const midPt = pathEl.getPointAtLength(len * 0.68);
      pathEl.style.strokeDashoffset = "0";
      vanEl.setAttribute("transform", `translate(${midPt.x.toFixed(1)} ${midPt.y.toFixed(1)})`);
      setEtaMins(Math.max(1, Math.round(startMin * 0.32)));
      setDriveState("live");
      return;
    }

    let raf = 0;
    let dead = false;
    let lastMin: number = startMin;
    const t0 = performance.now();
    const drawMs = 700;
    const driveMs = 6200;

    setDriveState("live");
    setEtaMins(startMin);
    vanEl.setAttribute("transform", "translate(30 312)");
    pathEl.style.strokeDashoffset = String(len);

    const tick = (now: number) => {
      if (dead) return;
      const elapsed = now - t0;
      if (elapsed < drawMs) {
        const p = elapsed / drawMs;
        const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        pathEl.style.strokeDashoffset = (len * (1 - ease)).toFixed(1);
        raf = requestAnimationFrame(tick);
        return;
      }

      pathEl.style.strokeDashoffset = "0";
      const dp = Math.min(1, (elapsed - drawMs) / driveMs);
      const pt = pathEl.getPointAtLength(len * dp);
      vanEl.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);

      if (dp < 1) {
        const m = Math.max(1, Math.ceil(startMin * (1 - dp)));
        if (m !== lastMin) {
          lastMin = m;
          setEtaMins(m);
        }
        raf = requestAnimationFrame(tick);
      } else {
        setEtaMins(0);
        setDriveState("done");
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
    };
  }, [runId, hood.startMin]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    const el = trackerRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let played = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !played) {
          played = true;
          setRunId((v) => (v === 0 ? 1 : v));
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
    <div className="hh-page">
      {/* 1. OPENING */}
      <section ref={openingRef} className="hh-opening" aria-labelledby="halfhour-title">
        <div className="hh-open-far" aria-hidden="true">
          <img src="/img/work/halfhour/hero.webp" width={2400} height={1350} alt="" />
        </div>
        <div className="hh-open-stage">
          <div className="hh-open-copy">
            <h1 id="halfhour-title" className="hh-open-title">
              {project.name}
            </h1>
            <p className="hh-open-meta">
              <span className="hh-concept-badge">Concept project</span>
              <span>
                {project.trade} · {project.place}
              </span>
            </p>
            <p className="hh-open-lead">
              A Minneapolis plumbing site built around one promise: a 30-minute arrival window and the van shown live on a map.
            </p>
            <div className="hh-open-actions">
              <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
                <span className="dot dot--live" aria-hidden="true" />
                Book a call
              </a>
              <a className="btn btn--big btn--line" href={project.liveUrl} target="_blank" rel="noopener">
                Visit the site
              </a>
            </div>
          </div>

          <div className="hh-open-visual">
            <div className="hh-open-screen">
              <img
                src="/img/work/halfhour/home-1440.webp"
                width={1440}
                height={900}
                alt="Halfhour homepage showing a plumber arriving at a snowy Minneapolis porch"
              />
            </div>
            <div className="hh-open-near" aria-hidden="true">
              <img src="/img/work/halfhour/heater.webp" width={1600} height={1200} alt="" />
            </div>
            <div className="hh-open-chip" aria-hidden="true">
              <strong>2 to 2:30 pm</strong>
              <span>30-minute window</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE SENTENCE & THE TOWN */}
      <section className="hh-sentence-band" aria-labelledby="halfhour-sentence">
        <div className="hh-inner">
          <p id="halfhour-sentence" className="hh-sentence-quote">
            {project.sentence}
          </p>

          <div ref={townRef} className="hh-town-block">
            <h2 className="hh-town-title">Minneapolis plumbers, side by side</h2>
            <div className="hh-town-row">
              {COMPETITORS.map((c) => (
                <article key={c.name} className="hh-comp-chip">
                  <div className="hh-swatch" style={{ background: c.hex }} aria-hidden="true" />
                  <h3 className="hh-comp-name">{c.name}</h3>
                  <p className="hh-comp-look">{c.look}</p>
                </article>
              ))}
              <article className="hh-own-chip">
                <div className="hh-own-swatch">
                  <span>Lake ice</span>
                </div>
                <div>
                  <h3 className="hh-comp-name">Halfhour</h3>
                  <p className="hh-comp-look">Lake-ice cyan on deep ink and winter frost.</p>
                </div>
              </article>
            </div>
            <p className="hh-town-why">
              The Minneapolis plumbing firms we looked at lean on forest green, royal blue or franchise red, so Halfhour owns lake-ice cyan on dark winter ink.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SEE IT MOVE */}
      <section className="hh-screens-section" aria-labelledby="halfhour-move">
        <div className="hh-screens-head">
          <h2 id="halfhour-move">See it move</h2>
          <p>
            The site on desktop and phone, from the snowy porch straight to a booked half hour and the van route.
          </p>
        </div>

        <div ref={stageTrackRef} className="hh-stage-track">
          <div className="hh-stage-sticky">
            <div className="hh-stage-world">
              <div className="hh-plane hh-plane-desk-l">
                <img
                  src="/img/work/halfhour/screen-lower-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Halfhour Minneapolis service area coverage section on desktop"
                />
              </div>
              <div className="hh-plane hh-plane-desk-c">
                <img
                  src="/img/work/halfhour/home-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Halfhour opening screen on desktop"
                />
              </div>
              <div className="hh-plane hh-plane-desk-r">
                <img
                  src="/img/work/halfhour/screen-tool-1440.webp"
                  width={1440}
                  height={900}
                  loading="lazy"
                  alt="Halfhour arrival window picker and live van tracker on desktop"
                />
              </div>
              <div className="hh-plane hh-plane-phone-l">
                <img
                  src="/img/work/halfhour/home-390.webp"
                  width={390}
                  height={780}
                  loading="lazy"
                  alt="Halfhour opening screen on a phone"
                />
              </div>
              <div className="hh-plane hh-plane-phone-r">
                <img
                  src="/img/work/halfhour/screen-tool-390.webp"
                  width={390}
                  height={780}
                  loading="lazy"
                  alt="Halfhour booking widget on a phone"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE TOOL, WORKING */}
      <section className="hh-tool-section" aria-labelledby="halfhour-tool-h">
        <div className="hh-inner">
          <div className="hh-tool-header">
            <h2 id="halfhour-tool-h">The arrival window, working</h2>
            <p className="hh-tool-note">
              A problem, a neighbourhood and a 30-minute window put the van on the route. Concept project, so every route and time is illustrative.
            </p>
          </div>

          <div className="hh-tool-grid">
            <div className="hh-tool-controls">
              <fieldset className="hh-group">
                <legend className="hh-legend">What is going on</legend>
                <div className="hh-pill-grid">
                  {JOBS.map((j) => (
                    <button
                      key={j.key}
                      type="button"
                      className={`hh-opt-btn${j.key === "sos" ? " hh-opt-sos" : ""}`}
                      aria-pressed={job === j.key}
                      onClick={() => {
                        setJob(j.key);
                        setWinIdx(0);
                        setRunId((n) => n + 1);
                      }}
                    >
                      <span>{j.label}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="hh-group">
                <legend className="hh-legend">Minneapolis neighbourhood</legend>
                <div className="hh-pill-grid">
                  {NEIGHBOURHOODS.map((n, i) => (
                    <button
                      key={n.zip}
                      type="button"
                      className="hh-opt-btn"
                      aria-pressed={hoodIdx === i}
                      onClick={() => {
                        setHoodIdx(i);
                        setRunId((v) => v + 1);
                      }}
                    >
                      <span>{n.name}</span>
                      <small>{n.zip}</small>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="hh-group">
                <legend className="hh-legend">Your half hour</legend>
                <div className="hh-win-grid">
                  {windows.map((w, i) => (
                    <button
                      key={w.label}
                      type="button"
                      className="hh-opt-btn"
                      aria-pressed={winIdx === i}
                      onClick={() => {
                        setWinIdx(i);
                        setRunId((v) => v + 1);
                      }}
                    >
                      <span>{w.label}</span>
                      <small>{w.tag}</small>
                    </button>
                  ))}
                </div>
              </fieldset>

              <button
                type="button"
                className={`hh-drive-btn${isSos ? " hh-drive-btn--sos" : ""}`}
                onClick={() => setRunId((v) => v + 1)}
              >
                {isSos ? "Replay emergency dispatch" : "Replay van route"}
              </button>
            </div>

            <aside ref={trackerRef} className="hh-tracker" aria-label="Illustrative live arrival map" aria-live="polite">
              <div className="hh-tr-top">
                <p className="hh-tr-title">
                  {hood.name} · {hood.zip}
                </p>
                <p className={`hh-tr-pill${isSos ? " hh-tr-pill--sos" : ""}`}>
                  {driveState === "done"
                    ? "Arrived inside the half hour"
                    : isSos
                      ? "Emergency · on the way"
                      : activeWin.label}
                </p>
              </div>

              <div className="hh-tr-map">
                <svg viewBox="0 0 460 360" role="img" aria-label="Street map showing a Halfhour plumbing van driving toward the house">
                  <g>
                    {MAP_BLOCKS.map((b, idx) => (
                      <rect key={idx} className="hh-tr-blk" x={b.x} y={b.y} width={b.w} height={b.h} rx={3} />
                    ))}
                  </g>
                  <path className="hh-tr-street" d="M0 112H460M0 238H460M108 0V360M246 0V360M362 0V360" />
                  <path className="hh-tr-ave" d="M0 340L460 60" />
                  <text className="hh-tr-name" x="22" y="104">
                    W Lake St
                  </text>
                  <text className="hh-tr-name" x="22" y="230">
                    W 31st St
                  </text>
                  <text className="hh-tr-name" x="254" y="350">
                    Bryant Ave S
                  </text>
                  <path className="hh-tr-route-bg" d={ROUTE_D} />
                  <path
                    ref={routeRef}
                    className={`hh-tr-route${isSos ? " hh-tr-route--sos" : ""}`}
                    d={ROUTE_D}
                  />
                  <g className="hh-tr-home" transform="translate(362 64)">
                    <circle r="18" />
                    <path d="M-7 1l7-6.5 7 6.5M-5 -0.5V7h10V-0.5" />
                  </g>
                  <g ref={vanRef} transform="translate(246 156)">
                    <circle className={isSos ? "hh-tr-van-ring--sos" : "hh-tr-van-ring"} r="17" />
                    <circle className={isSos ? "hh-tr-van-dot--sos" : "hh-tr-van-dot"} r="8" />
                  </g>
                </svg>
              </div>

              <div className="hh-tr-foot">
                <div className="hh-tr-status">
                  <strong>
                    {driveState === "done"
                      ? "Your plumber is at the door, inside your half hour."
                      : etaMins === 1
                        ? "Van 4 is a minute away."
                        : `Van 4 is ${etaMins} min away.`}
                  </strong>
                  <span>
                    {jobInfo.label} · {jobInfo.time}
                  </span>
                </div>
                <p className="hh-tr-eta">
                  {etaMins}
                  <small>min</small>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. THE BRAND PLATE */}
      <section ref={brandRef} className="hh-brand-section" aria-labelledby="halfhour-brand-h">
        <div className="hh-inner hh-brand-grid">
          <div className="hh-brand-left">
            <h2 id="halfhour-brand-h" className="sr-only">
              The Halfhour brand
            </h2>
            <div>
              <img
                className="hh-brand-logo-img"
                src="/img/work/halfhour/logo/reversed.svg"
                width={276}
                height={52}
                alt="Halfhour wordmark with a clock and pipe elbow inside the letter o"
              />
            </div>

            <div className="hh-specimen-stage">
              <p className="hh-specimen-word" aria-hidden="true">
                Half past
              </p>
              <p className="hh-specimen-sub">
                The o of hour is a clock at half past whose hands are a pipe elbow. Akshar stands tall and condensed like a departure board, paired with Gantari for clear reading.
              </p>
            </div>

            <div className="hh-palette-strip">
              {PALETTE.map((c) => (
                <div key={c.name} className="hh-swatch-card">
                  <div className="hh-swatch-block" style={{ background: c.hex }} aria-hidden="true" />
                  <span className="hh-swatch-name">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hh-brand-photos">
            <div className="hh-brand-back" aria-hidden="true">
              <img src="/img/work/halfhour/sink.webp" width={1600} height={1200} loading="lazy" alt="" />
            </div>
            <div className="hh-brand-card-wrap">
              <NowCard
                label="Halfhour photography"
                releases={GALLERY}
                rim="#00b3c8"
                ink="#eef3f3"
                frameBg="#040b0e"
                autoplay={false}
                sound={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT IT DOES FOR THE VISITOR */}
      <section className="hh-visitor-section" aria-labelledby="halfhour-visitor-h">
        <div className="hh-inner">
          <h2 id="halfhour-visitor-h" className="hh-visitor-head">
            What it does for the visitor
          </h2>
          <ul className="hh-fact-list" role="list">
            {FACTS.map((f) => (
              <li key={f.key} className="hh-fact-row">
                <span className="hh-fact-key">{f.key}</span>
                <p className="hh-fact-text">{f.text}</p>
              </li>
            ))}
          </ul>

          <div className="hh-visit-bar">
            <div className="hh-visit-copy">
              <h3>Explore the live Halfhour site</h3>
              <p>Walk through the concept site yourself, or talk to us about building one for your business.</p>
            </div>
            <div className="hh-visit-actions">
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
        className="hh-next-band"
        style={
          {
            "--next-ground": next.ground,
            "--next-ink": next.ink,
            "--next-accent": next.accent,
          } as CSSProperties
        }
      >
        <div className="hh-next-inner">
          <div className="hh-next-copy">
            <span className="hh-next-meta">
              Next project · {next.trade} · {next.place}
            </span>
            <span className="hh-next-name">{next.name}</span>
            <p className="hh-next-sentence">{next.sentence}</p>
          </div>
          <div className="hh-next-preview">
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
