"use client";

import { useEffect, useRef, useState } from "react";

import { CALL_HREF } from "@/config/site";
import "./PhoneThumbStage.css";

const PHONE_SECTIONS = [
  { heading: "Burst pipe in Minneapolis?", body: "Pick a 30-minute arrival window and watch the van on a live map." },
  { heading: "Upfront job scope", body: "Clear arrival time before anyone knocks on the door." },
  { heading: "No waiting all afternoon", body: "Your slot is held the moment you confirm." },
] as const;

export function PhoneThumbStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);
  const [phoneProgress, setPhoneProgress] = useState(0.18);
  const manualRef = useRef(false);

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

      if (sceneRef.current) {
        sceneRef.current.style.transform = `translate3d(0, ${((p - 0.5) * 28).toFixed(1)}px, 0) scale(1.06)`;
      }
      if (midRef.current) {
        midRef.current.style.transform = `translate3d(0, ${((0.5 - p) * 34).toFixed(1)}px, 0) scale(1.06)`;
      }
      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(0, ${((0.5 - p) * 70).toFixed(1)}px, 0) scale(1.08)`;
      }

      if (!manualRef.current) {
        setPhoneProgress(Math.max(0, Math.min(1, (p - 0.12) / 0.72)));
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

  const shiftPct = -(phoneProgress * 46);

  const PhoneLiveUI = (
    <div className="svp-screenUi">
      <div className="svp-screenTop">
        <span className="svp-screenBrand">Halfhour</span>
        <span className="svp-screenDot" aria-hidden="true" />
      </div>
      <div className="svp-screenViewport">
        <div
          className="svp-screenTrack"
          style={{ transform: `translate3d(0, ${shiftPct.toFixed(1)}%, 0)` }}
        >
          {PHONE_SECTIONS.map((blk) => (
            <div key={blk.heading} className="svp-screenCard">
              <strong>{blk.heading}</strong>
              <span>{blk.body}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="svp-thumbZone">
        <a className="svp-thumbBtn" href={CALL_HREF} target="_blank" rel="noopener">
          <span className="dot dot--live" aria-hidden="true" />
          Book a call
        </a>
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="on-pine svp-section" aria-labelledby="phone-h2">
      <div className="svp-diorama" aria-hidden="true">
        <div className="svp-frame169">
          <div ref={sceneRef} className="svp-plane svp-scene">
            <img src="/img/home/s5-scene.webp" alt="" width={2560} height={1440} loading="lazy" />
          </div>
          <div ref={midRef} className="svp-plane svp-mid">
            <img src="/img/home/s5-mid.webp" alt="" width={2560} height={1440} loading="lazy" />
            <div className="svp-phoneOverlay">{PhoneLiveUI}</div>
          </div>
          <div ref={nearRef} className="svp-plane svp-near">
            <img src="/img/home/s5-near.webp" alt="" width={2560} height={1440} loading="lazy" />
          </div>
        </div>
      </div>

      <div className="wrap svp-inner">
        <div className="svp-copy">
          <h2 id="phone-h2" className="svp-heading">
            A call button one thumb away, the whole way down.
          </h2>
          <p className="lead svp-text">
            Most owners&apos; customers search on a phone with water on the floor or a fence down. We design for the smallest phone first, so the call button stays within reach at every point of the scroll.
          </p>

          <div className="svp-scrubber">
            <label htmlFor="phone-scroll-range" className="svp-scrubLabel">
              Phone scroll position
            </label>
            <input
              id="phone-scroll-range"
              type="range"
              min={0}
              max={100}
              value={Math.round(phoneProgress * 100)}
              suppressHydrationWarning
              onChange={(e) => {
                manualRef.current = true;
                setPhoneProgress(Number(e.target.value) / 100);
              }}
              className="svp-range"
            />
          </div>

          <div className="svp-links">
            <a className="link" href="/work/halfhour">
              Halfhour (Concept project)
            </a>
            <a className="link" href="/work/odvis">
              Odvis (Client work)
            </a>
          </div>
        </div>

        <div className="svp-mobilePhone" aria-label="Phone screen showing a fixed call button while scrolling">
          {PhoneLiveUI}
        </div>
      </div>
    </section>
  );
}
