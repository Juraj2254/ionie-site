"use client";

import { useEffect, useRef } from "react";

import { CALL_HREF, CONTACT_HREF } from "@/config/site";
import "./ServicesHero.css";

export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let ptrX = 0;
    let ptrY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;
    let visible = true;

    const apply = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const h = Math.max(1, rect.height);
      const p = Math.max(0, Math.min(1, -rect.top / h));

      curX += (ptrX - curX) * 0.1;
      curY += (ptrY - curY) * 0.1;

      if (sceneRef.current) {
        sceneRef.current.style.transform = `translate3d(${(-curX * 8).toFixed(1)}px, ${(p * 26 - curY * 5).toFixed(1)}px, 0) scale(${(1.06 + p * 0.04).toFixed(4)})`;
      }
      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${(p * 48).toFixed(1)}px, 0)`;
        copyRef.current.style.opacity = `${Math.max(0, 1 - p * 1.45).toFixed(3)}`;
      }
      if (midRef.current) {
        midRef.current.style.transform = `translate3d(${(curX * 14).toFixed(1)}px, ${(-p * 34 + curY * 7).toFixed(1)}px, 0) scale(${(1.06 + p * 0.06).toFixed(4)})`;
      }
      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(${(curX * 26).toFixed(1)}px, ${(-p * 74 + curY * 12).toFixed(1)}px, 0) scale(${(1.08 + p * 0.1).toFixed(4)})`;
      }

      if (visible && (Math.abs(ptrX - curX) > 0.002 || Math.abs(ptrY - curY) > 0.002)) {
        raf = requestAnimationFrame(apply);
      }
    };

    const schedule = () => {
      if (!raf && visible) raf = requestAnimationFrame(apply);
    };

    const onPointer = (e: PointerEvent) => {
      if (!finePointer) return;
      const r = section.getBoundingClientRect();
      ptrX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      ptrY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      schedule();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    io.observe(section);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    if (finePointer) section.addEventListener("pointermove", onPointer, { passive: true });
    apply();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (finePointer) section.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <section ref={sectionRef} className="svh-hero" aria-labelledby="services-h1">
      <div className="svh-stage" aria-hidden="true">
        <div ref={sceneRef} className="svh-plane svh-scene">
          <img src="/img/home/s1-scene.webp" alt="" width={2560} height={1440} />
        </div>
        <div ref={midRef} className="svh-plane svh-mid">
          <img src="/img/home/s1-mid.webp" alt="" width={2560} height={1440} />
        </div>
        <div ref={nearRef} className="svh-plane svh-near">
          <img src="/img/home/s1-near.webp" alt="" width={2560} height={1440} />
        </div>
      </div>

      <div ref={copyRef} className="wrap svh-copy">
        <h1 id="services-h1" className="svh-title">
          A site that makes the phone ring.
        </h1>
        <p className="lead svh-lead">
          One sentence that sets your business apart, a working tool before they call, and a call button one thumb away. Live in 7 days.
        </p>
        <div className="svh-actions">
          <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
            <span className="dot dot--live" aria-hidden="true" />
            Book a call
          </a>
          <a className="btn btn--big btn--line" href={CONTACT_HREF}>
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
