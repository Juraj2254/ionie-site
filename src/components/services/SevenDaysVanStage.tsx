"use client";

import { useEffect, useRef } from "react";

import { CALL_HREF } from "@/config/site";
import "./SevenDaysVanStage.css";

export function SevenDaysVanStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const vanRef = useRef<HTMLDivElement>(null);
  const numeralRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      const shift = (0.5 - p) * 24;

      if (vanRef.current) {
        vanRef.current.style.transform = `translate3d(${shift.toFixed(2)}%, 0, 0)`;
      }
      if (numeralRef.current) {
        numeralRef.current.style.transform = `translate3d(${(-shift * 0.35).toFixed(2)}%, 0, 0)`;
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

  return (
    <section ref={sectionRef} className="on-answer section sv7-section" aria-labelledby="seven-days-h2">
      <div className="wrap sv7-wrap">
        <div className="sv7-head">
          <h2 id="seven-days-h2" className="sv7-heading">
            Pictures built for your trade. Live in 7 days.
          </h2>
          <p className="lead sv7-copy">
            No stock offices, no hired models in clean hard hats. We build imagery that belongs to your work and launch your full site on your domain in seven days.
          </p>
        </div>

        <div className="sv7-stage">
          <div ref={numeralRef} className="sv7-numeral" aria-hidden="true">
            <span>7</span>
            <small>days</small>
          </div>
          <div ref={vanRef} className="sv7-vanWrap">
            <img
              src="/img/home/obj-van.webp"
              alt="Handmade miniature white trade van with a wooden roof ladder and a vivid green stripe."
              width={1600}
              height={1200}
              loading="lazy"
              className="sv7-vanImg"
            />
          </div>
        </div>

        <div className="sv7-foot">
          <p className="sv7-ownership">The site, domain, and content remain yours.</p>
          <a className="btn btn--ink btn--big" href={CALL_HREF} target="_blank" rel="noopener">
            <span className="dot dot--live" aria-hidden="true" />
            Book a call
          </a>
        </div>
      </div>
    </section>
  );
}
