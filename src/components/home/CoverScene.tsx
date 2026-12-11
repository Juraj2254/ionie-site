"use client";

import type { RefObject } from "react";
import "./CoverScene.css";

type Props = {
  sectionRef: RefObject<HTMLElement | null>;
};

export function CoverScene({ sectionRef }: Props) {
  return (
    <section
      ref={sectionRef}
      className="hm-cover-track"
      aria-label="ionie — Motion that makes the phone ring"
      data-header-tone="light-clear"
    >
      <div className="hm-cover-stage">
        <div className="hm-cover-frame">
          <div className="hm-cover-plane hm-cover-scene" aria-hidden="true">
            <img
              src="/img/home/s1-scene.webp"
              width={2560}
              height={1440}
              alt=""
              fetchPriority="high"
              className="hm-cover-img"
            />
          </div>

          <div className="hm-cover-titleLayer">
            <h1 className="hm-cover-headline">
              Motion that makes the phone ring.
            </h1>
          </div>

          <div className="hm-cover-plane hm-cover-mid" aria-hidden="true">
            <img
              src="/img/home/s1-mid.webp"
              width={2560}
              height={1440}
              alt=""
              fetchPriority="high"
              className="hm-cover-img"
            />
          </div>

          <div className="hm-cover-plane hm-cover-near" aria-hidden="true">
            <img
              src="/img/home/s1-near.webp"
              width={2560}
              height={1440}
              alt=""
              fetchPriority="high"
              className="hm-cover-img"
            />
          </div>
        </div>

        <div className="hm-cover-actionBar">
          <p className="hm-cover-sub">
            3D motion websites for service businesses, built to end in a call.
          </p>
        </div>
      </div>
    </section>
  );
}
