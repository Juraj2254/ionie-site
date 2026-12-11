"use client";

import { useEffect, useRef, useState } from "react";
import { CoverScene } from "./CoverScene";
import { FinaleScene } from "./FinaleScene";
import { ProblemScene } from "./ProblemScene";
import { ThreeBeats } from "./ThreeBeats";
import { WorkPlanes } from "./WorkPlanes";

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function HomeStory() {
  const coverRef = useRef<HTMLElement | null>(null);
  const problemRef = useRef<HTMLElement | null>(null);
  const signRef = useRef<HTMLDivElement | null>(null);
  const toolRef = useRef<HTMLDivElement | null>(null);
  const vanRef = useRef<HTMLDivElement | null>(null);
  const workRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const finaleRef = useRef<HTMLElement | null>(null);

  const [scrollToolIndex, setScrollToolIndex] = useState(0);
  const lastToolRef = useRef(0);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let reduced = mqReduced.matches;
    let finePointer = mqFine.matches;

    let pxTarget = 0;
    let pyTarget = 0;
    let pxCur = 0;
    let pyCur = 0;
    let rafId = 0;

    const header = document.querySelector<HTMLElement>(".site-header");

    const updateHeaderTone = () => {
      if (!header) return;
      const probeY = 34;
      const sections = document.querySelectorAll<HTMLElement>("[data-header-tone]");
      let tone = "light-clear";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          tone = sec.dataset.headerTone ?? "light-clear";
          break;
        }
      }

      if (tone === "dark") {
        header.style.color = "var(--paper)";
        header.style.background = "rgb(4 19 7 / 0.72)";
        header.style.backdropFilter = "blur(14px)";
      } else if (tone === "dark-clear") {
        header.style.color = "var(--paper)";
        header.style.background = "rgb(0 72 25 / 0.28)";
        header.style.backdropFilter = "blur(10px)";
      } else if (tone === "light") {
        header.style.color = "var(--ink)";
        header.style.background = "rgb(241 248 241 / 0.84)";
        header.style.backdropFilter = "blur(14px)";
      } else {
        // Cover top: clean clear header
        header.style.color = "var(--ink)";
        header.style.background = window.scrollY > 36 ? "rgb(241 248 241 / 0.64)" : "transparent";
        header.style.backdropFilter = window.scrollY > 36 ? "blur(12px)" : "none";
      }
    };

    const setTrackProgress = (el: HTMLElement | null, mode: "sticky" | "pass") => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      let p = 0;
      if (mode === "sticky") {
        const travel = Math.max(1, el.offsetHeight - vh);
        p = clamp01(-rect.top / travel);
      } else {
        p = clamp01((vh - rect.top) / (vh + rect.height));
      }
      if (!reduced) {
        el.style.setProperty("--p", p.toFixed(4));
      }
      return p;
    };

    const tick = () => {
      rafId = 0;
      updateHeaderTone();

      if (reduced) return;

      // Ease fine-pointer parallax gently
      if (finePointer) {
        pxCur += (pxTarget - pxCur) * 0.08;
        pyCur += (pyTarget - pyCur) * 0.08;
      } else {
        pxCur = 0;
        pyCur = 0;
      }

      if (coverRef.current) {
        setTrackProgress(coverRef.current, "sticky");
        coverRef.current.style.setProperty("--px", pxCur.toFixed(4));
        coverRef.current.style.setProperty("--py", pyCur.toFixed(4));
      }

      setTrackProgress(problemRef.current, "pass");
      setTrackProgress(signRef.current, "pass");

      const toolP = setTrackProgress(toolRef.current, "pass");
      const nextToolIdx = toolP < 0.38 ? 0 : toolP < 0.62 ? 1 : 2;
      if (nextToolIdx !== lastToolRef.current) {
        lastToolRef.current = nextToolIdx;
        setScrollToolIndex(nextToolIdx);
      }

      setTrackProgress(vanRef.current, "pass");

      // Compute depth recession for stacked work planes
      const cards = cardRefs.current;
      for (let i = 0; i < cards.length; i++) {
        const cur = cards[i];
        const next = cards[i + 1];
        if (!cur) continue;
        if (!next) {
          cur.style.setProperty("--buried", "0");
          continue;
        }
        const curRect = cur.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const overlap = clamp01((curRect.bottom - nextRect.top) / Math.max(1, curRect.height * 0.72));
        cur.style.setProperty("--buried", overlap.toFixed(4));
      }

      if (finaleRef.current) {
        setTrackProgress(finaleRef.current, "sticky");
        finaleRef.current.style.setProperty("--px", pxCur.toFixed(4));
        finaleRef.current.style.setProperty("--py", pyCur.toFixed(4));
      }

      if (finePointer && (Math.abs(pxTarget - pxCur) > 0.002 || Math.abs(pyTarget - pyCur) > 0.002)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduced || !finePointer) return;
      pxTarget = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pyTarget = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      schedule();
    };

    const onMediaChange = () => {
      reduced = mqReduced.matches;
      finePointer = mqFine.matches;
      if (reduced) setScrollToolIndex(2);
      schedule();
    };

    if (reduced) {
      setScrollToolIndex(2);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    mqReduced.addEventListener("change", onMediaChange);
    mqFine.addEventListener("change", onMediaChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", onPointerMove);
      mqReduced.removeEventListener("change", onMediaChange);
      mqFine.removeEventListener("change", onMediaChange);
      if (header) {
        header.style.color = "";
        header.style.background = "";
        header.style.backdropFilter = "";
      }
    };
  }, []);

  return (
    <>
      <CoverScene sectionRef={coverRef} />
      <ProblemScene sectionRef={problemRef} />
      <ThreeBeats
        signRef={signRef}
        toolRef={toolRef}
        vanRef={vanRef}
        scrollToolIndex={scrollToolIndex}
      />
      <WorkPlanes sectionRef={workRef} cardRefs={cardRefs} />
      <FinaleScene sectionRef={finaleRef} />
    </>
  );
}
