"use client";

import type { RefObject } from "react";
import "./ProblemScene.css";

type Props = {
  sectionRef: RefObject<HTMLElement | null>;
};

export function ProblemScene({ sectionRef }: Props) {
  return (
    <section
      ref={sectionRef}
      className="hm-prob-section"
      aria-labelledby="problem-heading"
      data-header-tone="dark"
    >
      <div className="hm-prob-ringField" aria-hidden="true">
        <span className="hm-prob-quietRing" />
      </div>

      <div className="wrap hm-prob-inner">
        <h2 id="problem-heading" className="hm-prob-statement">
          <span className="hm-prob-line hm-prob-far">
            Your site looks like
          </span>
          <span className="hm-prob-line hm-prob-mid">
            every other one in town.
          </span>
          <span className="hm-prob-line hm-prob-near">
            And the phone stays quiet.
          </span>
        </h2>

        <p className="hm-prob-context">
          People look up a trade on their phone, see the same template on every tab, and leave.
        </p>
      </div>
    </section>
  );
}
