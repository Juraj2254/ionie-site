"use client";

import { useEffect, useRef, useState } from "react";

import { PROJECTS } from "@/content/work";
import TabsGlide from "./TabsGlide";
import "./SentenceStage.css";

const EXAMPLES = [
  {
    project: PROJECTS[0],
    town: "Dublin",
    lookalikes: [
      { title: "A garden firm", line: "Quality garden design since 2004." },
      { title: "Another garden firm", line: "Trusted outdoor experts in Dublin." },
      { title: "And one more", line: "Call today for a free quote." },
    ],
  },
  {
    project: PROJECTS[1],
    town: "Minneapolis",
    lookalikes: [
      { title: "A plumber", line: "Fast, friendly plumbers near you." },
      { title: "Another plumber", line: "24/7 reliable local service." },
      { title: "And one more", line: "Call for your free estimate." },
    ],
  },
  {
    project: PROJECTS[2],
    town: "Oakland",
    lookalikes: [
      { title: "An electrician", line: "Licensed electricians you can trust." },
      { title: "Another electrician", line: "All electrical work, big or small." },
      { title: "And one more", line: "Quality service at fair rates." },
    ],
  },
] as const;

export function SentenceStage() {
  const [idx, setIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const liveCardRef = useRef<HTMLDivElement>(null);
  const signRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = stage.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (r.top + r.height * 0.5)) / (vh * 0.85)));

      if (liveCardRef.current) {
        const rx = (-progress * 6).toFixed(2);
        const ry = (progress * 8 - 4).toFixed(2);
        const ty = (-progress * 18).toFixed(1);
        liveCardRef.current.style.transform = `perspective(1000px) translate3d(0, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
      if (signRef.current) {
        const sy = (progress * 22).toFixed(1);
        signRef.current.style.transform = `translate3d(0, ${sy}px, 0)`;
      }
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

  const current = EXAMPLES[idx];

  const tabs = EXAMPLES.map((ex) => ({
    label: ex.project.name,
    content: (
      <div className="svs-tabBody">
        <p className="svs-sentence">{ex.project.sentence}</p>
        <div className="svs-proofRow">
          <a className="link" href={`/work/${ex.project.slug}`}>
            See {ex.project.name}
          </a>
          <span className="svs-kindTag">Concept project</span>
        </div>
      </div>
    ),
  }));

  return (
    <section className="on-ink section svs-section" aria-labelledby="sentence-h2">
      <div className="wrap svs-grid" ref={stageRef}>
        <div className="svs-left">
          <h2 id="sentence-h2" className="svs-heading">
            One sentence that sets you apart in your town.
          </h2>
          <p className="lead svs-intro">
            Before we draw a single screen, we look at the real competitors around you and find the one concrete promise nobody else makes. Then 3D motion carries that promise down the page.
          </p>

          <div className="svs-tabsWrap">
            <TabsGlide
              tabs={tabs}
              defaultIndex={0}
              dark
              tone="#1fd65f"
              overInk="#041307"
              autoplay={false}
              sound={false}
              onChange={setIdx}
            />
          </div>
        </div>

        <div className="svs-visual">
          <div className="svs-townWall" aria-label={`Comparison of look-alike websites in ${current.town} beside ${current.project.name}`}>
            <div className="svs-greyRow">
              {current.lookalikes.map((site) => (
                <div key={site.title} className="svs-greySite">
                  <span className="svs-greyBar" aria-hidden="true" />
                  <strong className="svs-greyName">{site.title}</strong>
                  <span className="svs-greyLine">{site.line}</span>
                </div>
              ))}
            </div>

            <div ref={liveCardRef} className="svs-liveCard">
              <div className="svs-liveTop">
                <span className="svs-liveName">{current.project.name}</span>
                <span className="svs-livePlace">{current.town}</span>
              </div>
              <p className="svs-liveQuote">{current.project.sign}</p>
              <a className="svs-liveCta" href={`/work/${current.project.slug}`}>
                <span className="dot dot--live" aria-hidden="true" />
                Open case study
              </a>
            </div>
          </div>

          <div ref={signRef} className="svs-shopWrap">
            <img
              src="/img/home/obj-sign.webp"
              alt="Handmade miniature shopfront with a blank mint signboard, wooden ladder and a green paint pot."
              width={1600}
              height={1200}
              loading="lazy"
              className="svs-shopImg"
            />
            <div className="svs-signBoard" aria-hidden="true">
              <span>{current.project.sign}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
