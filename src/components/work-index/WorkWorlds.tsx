"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/content/work";
import "./WorkWorlds.css";

export type WorldVisual = {
  project: Project;
  ground: string;
  ink: string;
  accent: string;
  accentOnGround: string;
  onAccent: string;
  isLight: boolean;
  layout: "right" | "left" | "center";
  desktopMain: { src: string; width: number; height: number; alt: string };
  desktopBack: { src: string; width: number; height: number; alt: string };
  mobileFront: { src: string; width: number; height: number; alt: string };
};

export function WorkWorlds({ worlds }: { worlds: WorldVisual[] }) {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sections = sectionRefs.current.filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    let reduced = reducedMq.matches;
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const vh = window.innerHeight || 900;
      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < sections.length; i++) {
        const el = sections[i];
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const absDist = Math.abs(centerOffset);
        if (absDist < closestDist) {
          closestDist = absDist;
          closestIdx = i;
        }
        const raw = -centerOffset / (vh * 0.85);
        const clamped = Math.max(-1, Math.min(1, raw));
        el.style.setProperty("--p", reduced ? "0" : clamped.toFixed(4));
      }

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };

    const onReducedChange = () => {
      reduced = reducedMq.matches;
      if (reduced) {
        for (const el of sections) {
          el.style.setProperty("--p", "0");
          el.style.setProperty("--px", "0");
          el.style.setProperty("--py", "0");
        }
      } else {
        schedule();
      }
    };

    const cleanups: (() => void)[] = [];
    for (const el of sections) {
      const onMove = (e: PointerEvent) => {
        if (reduced || !finePointerMq.matches) return;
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

    updateScroll();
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
  }, [worlds.length]);

  const jumpTo = (index: number) => {
    const target = sectionRefs.current[index];
    if (!target) return;
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div className="wk-shell">
      <nav className="wk-rail" aria-label="Projects on this page">
        {worlds.map((w, idx) => (
          <button
            key={w.project.slug}
            type="button"
            className="wk-rail-btn"
            aria-label={`Jump to ${w.project.name}`}
            aria-current={activeIndex === idx ? "true" : undefined}
            onClick={() => jumpTo(idx)}
          >
            <span className="wk-rail-dot" />
            <span className="wk-rail-name">{w.project.name}</span>
          </button>
        ))}
      </nav>

      {worlds.map((world, idx) => {
        const { project } = world;
        const kindLabel = project.kind === "concept" ? "Concept project" : "Client work";
        const href = `/work/${project.slug}`;

        return (
          <section
            key={project.slug}
            id={project.slug}
            ref={(el) => {
              sectionRefs.current[idx] = el;
            }}
            className="wk-world"
            data-layout={world.layout}
            data-light={world.isLight ? "true" : "false"}
            aria-labelledby={`world-h-${project.slug}`}
            style={
              {
                "--w-ground": world.ground,
                "--w-ink": world.ink,
                "--w-accent": world.accent,
                "--w-accent-text": world.accentOnGround,
                "--w-on-accent": world.onAccent,
                "--p": 0,
                "--px": 0,
                "--py": 0,
              } as CSSProperties
            }
          >
            <div className="wk-light" aria-hidden="true" />
            <div className="wk-grain" aria-hidden="true" />

            <div className="wk-inner">
              <div className="wk-meta-row">
                <span className="wk-kind">{kindLabel}</span>
                <span className="wk-place">
                  {project.trade}, {project.place}
                </span>
              </div>

              <div className="wk-composition">
                <h2 id={`world-h-${project.slug}`} className="wk-giant">
                  <a href={href} className="wk-giant-link">
                    {project.name}
                  </a>
                </h2>

                <a
                  href={href}
                  className="wk-stage"
                  aria-label={`Open ${project.name} case study`}
                >
                  <div className="wk-plane-back">
                    <img
                      src={world.desktopBack.src}
                      width={world.desktopBack.width}
                      height={world.desktopBack.height}
                      alt={world.desktopBack.alt}
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>

                  <div className="wk-plane-main">
                    <img
                      src={world.desktopMain.src}
                      width={world.desktopMain.width}
                      height={world.desktopMain.height}
                      alt={world.desktopMain.alt}
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>

                  <div className="wk-plane-phone">
                    <img
                      src={world.mobileFront.src}
                      width={world.mobileFront.width}
                      height={world.mobileFront.height}
                      alt={world.mobileFront.alt}
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>
                </a>
              </div>

              <div className="wk-footer-row">
                <p className="wk-sentence">{project.sentence}</p>
                <div className="wk-actions">
                  <a href={href} className="wk-open-btn">
                    <span>See {project.name}</span>
                    <span className="wk-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
