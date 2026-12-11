"use client";

import { useEffect, useRef, useState } from "react";

import { PROJECTS } from "@/content/work";
import NotchSlider from "./NotchSlider";
import "./ToolStage.css";

function calcUpkeep(sqm: number) {
  const minutes = Math.round(12 + sqm * 0.22);
  const beds = sqm < 90 ? "Perennial gravel beds" : sqm < 170 ? "Native shrubs + gravel" : "Meadow lawn + shrubs";
  const mow = sqm < 140 ? "Zero weekly mowing" : "Two cuts a month";
  return { minutes, beds, mow };
}

export function ToolStage() {
  const [sqm, setSqm] = useState(120);
  const machineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = machineRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = Math.max(-1, Math.min(1, (vh * 0.55 - (r.top + r.height * 0.5)) / (vh * 0.85)));
      el.style.transform = `translate3d(0, ${(-p * 26).toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const result = calcUpkeep(sqm);
  const toolProjects = [PROJECTS[0], PROJECTS[1], PROJECTS[2], PROJECTS[3]];

  return (
    <section className="section svt-section" aria-labelledby="tool-h2">
      <div className="wrap svt-layout">
        <div ref={machineRef} className="svt-machineStage">
          <img
            src="/img/home/obj-tool.webp"
            alt="Handmade miniature pine-green adding machine with vivid green keys and a white paper strip curling out the top."
            width={1600}
            height={1200}
            loading="lazy"
            className="svt-machineImg"
          />
          <div className="svt-paperReadout" aria-live="polite">
            <span className="svt-paperNum">{result.minutes} min</span>
            <span className="svt-paperUnit">upkeep / week</span>
            <span className="svt-paperLine">{result.mow}</span>
          </div>
          <div className="svt-lcd" aria-hidden="true">
            {sqm} SQM
          </div>
        </div>

        <div className="svt-controls">
          <h2 id="tool-h2" className="svt-heading">
            A working tool that answers before they call.
          </h2>
          <p className="lead svt-copy">
            Every ionie site puts one real tool in the visitor&apos;s hand: an arrival window, a panel load check, or a quote that adds up weekly upkeep. When the phone rings, they already trust you.
          </p>

          <div className="svt-sliderBox">
            <NotchSlider
              label="Garden area"
              min={40}
              max={240}
              step={5}
              detents={[40, 80, 120, 180, 240]}
              defaultValue={120}
              decimals={0}
              suffix=" m²"
              tone="#006426"
              autoplay={false}
              sound={false}
              onChange={setSqm}
            />
            <div className="svt-summaryRow">
              <span>{result.beds}</span>
              <strong>{result.minutes} min / week</strong>
            </div>
          </div>

          <ul className="svt-proofList" role="list">
            {toolProjects.map((p) => (
              <li key={p.slug} className="svt-proofItem">
                <a className="link svt-proofLink" href={`/work/${p.slug}`}>
                  <strong>{p.name}</strong>
                  <span>{p.tool}</span>
                </a>
                <span className="svt-proofKind">
                  {p.kind === "concept" ? "Concept project" : "Client work"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
