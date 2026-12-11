"use client";

import { useEffect, useRef, useState } from "react";

import { Ring } from "@/components/site/logo";
import { CALL_HREF, CONTACT_HREF } from "@/config/site";
import { PROJECTS } from "@/content/work";
import WorkRows, { type WorkItem } from "./WorkRows";
import "./OffersAndProcess.css";

const OFFER_ITEMS: WorkItem[] = [
  {
    name: "The site",
    discipline: "Live in 7 days",
    line: "Your one sentence, 3D motion, one working tool, original trade pictures, plus domain and hosting set up.",
    year: "7 days",
    color: "#1fd65f",
  },
  {
    name: "Full package",
    discipline: "Site, video, social, ads",
    line: "The site plus video from your footage or filmed on site, social profiles and first posts, and Google or Meta ads (you cover ad spend).",
    year: "Full setup",
    color: "#bcffc5",
  },
  {
    name: "Monthly care",
    discipline: "Changes and fixes",
    line: "Minor changes, updates and fixes every month without starting a new project. Larger work arranged separately.",
    year: "Monthly",
    color: "#004819",
  },
];

const OFFER_EXTRAS = [
  "Built for phones first, with an enquiry form and a call button one thumb away at every point of the scroll.",
  "Video, social media and ads all point back to your site, and your site leads straight to calls and enquiries. If you need filming on site, we come to you.",
  "Minor changes and fixes every month, without starting a new project.",
] as const;

const PROCESS_STEPS = [
  {
    title: "First call",
    body: "You tell us what your business does and who calls you today. We send you a clear written quote.",
  },
  {
    title: "Your sentence and tool",
    body: "We study the other businesses in your town, find what sets you apart, and build the tool that answers your visitor's first question.",
  },
  {
    title: "Pictures and motion",
    body: "We build the visual scenes for your trade and tie every scroll directly to your phone number.",
  },
  {
    title: "Live on your domain",
    body: "We launch on your domain and check every screen, down to the smallest phone. The site, domain and content are yours.",
  },
] as const;

export function OffersAndProcess() {
  const [selectedOffer, setSelectedOffer] = useState(0);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ringRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      const scale = 0.88 + p * 0.18;
      el.style.transform = `scale(${scale.toFixed(4)})`;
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

  const clientWork = PROJECTS.filter((p) => p.kind === "client");

  return (
    <>
      <section className="section svo-offers" aria-labelledby="offers-h2">
        <div className="wrap svo-offersGrid">
          <div className="svo-offersLeft">
            <h2 id="offers-h2" className="svo-heading">
              Pick what your business needs.
            </h2>
            <p className="lead svo-intro">
              Every price comes in a written quote after a short call or message. The site, domain, and content stay yours from day one.
            </p>

            <div className="svo-detailBox" aria-live="polite">
              <h3>{OFFER_ITEMS[selectedOffer].name}</h3>
              <p>{OFFER_EXTRAS[selectedOffer]}</p>
            </div>

            <div className="svo-clientBlock">
              <p className="svo-clientTitle">Live client work</p>
              <div className="svo-clientLinks">
                {clientWork.map((c) => (
                  <a key={c.slug} className="link" href={`/work/${c.slug}`}>
                    {c.name} ({c.trade}, Client work)
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="svo-rowsWrap">
            <WorkRows
              title="What we build"
              items={OFFER_ITEMS}
              pill="#041307"
              defaultOpen={0}
              autoplay={false}
              sound={false}
              onSelect={(i) => setSelectedOffer(i)}
            />
          </div>
        </div>
      </section>

      <section className="on-ink section svo-process" aria-labelledby="process-h2">
        <div className="wrap svo-processGrid">
          <div className="svo-processLeft">
            <h2 id="process-h2" className="svo-processHeading">
              From first call to live site.
            </h2>
            <ol className="svo-stepList" role="list">
              {PROCESS_STEPS.map((step) => (
                <li key={step.title} className="svo-stepItem">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="svo-ringClose">
            <div ref={ringRef} className="svo-ringWrap" aria-hidden="true">
              <Ring className="svo-ringSvg" />
            </div>
            <div className="svo-closeBody">
              <h3 className="svo-closeTitle">Tell us what your business does, and who calls you today.</h3>
              <div className="svo-closeActions">
                <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
                  <span className="dot dot--live" aria-hidden="true" />
                  Book a call
                </a>
                <a className="btn btn--big btn--line" href={CONTACT_HREF}>
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
