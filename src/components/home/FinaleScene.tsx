"use client";

import type { RefObject } from "react";
import { Ring } from "@/components/site/logo";
import { CALL_HREF, CONTACT_HREF } from "@/config/site";
import "./FinaleScene.css";

type Props = {
  sectionRef: RefObject<HTMLElement | null>;
};

export function FinaleScene({ sectionRef }: Props) {
  return (
    <section
      ref={sectionRef}
      className="hm-fin-track"
      aria-labelledby="finale-heading"
      data-header-tone="dark-clear"
    >
      <div className="hm-fin-stage">
        <div className="hm-fin-frame">
          <div className="hm-fin-plane hm-fin-scene" aria-hidden="true">
            <img
              src="/img/home/s5-scene.webp"
              width={2560}
              height={1440}
              loading="lazy"
              alt=""
              className="hm-fin-img"
            />
          </div>

          <div className="hm-fin-plane hm-fin-mid">
            <img
              src="/img/home/s5-mid.webp"
              width={2560}
              height={1440}
              loading="lazy"
              alt="Smartphone standing upright on a miniature shop counter beside two tiny white houses"
              className="hm-fin-img"
            />

            <div className="hm-fin-screen" aria-label="Incoming call on phone screen">
              <div className="hm-fin-screenTop">Incoming call</div>

              <div className="hm-fin-caller">
                <div className="hm-fin-ringWrap">
                  <span className="hm-fin-ringPulse" aria-hidden="true" />
                  <Ring className="hm-fin-callerRing" />
                </div>
                <strong className="hm-fin-callerName">Your next customer</strong>
              </div>

              <div className="hm-fin-screenActions">
                <a
                  href={CALL_HREF}
                  target="_blank"
                  rel="noopener"
                  className="hm-fin-answerBtn"
                  aria-label="Answer incoming call — Book a call"
                >
                  <svg
                    className="hm-fin-phoneIcon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
                  </svg>
                </a>
                <span className="hm-fin-answerLabel" aria-hidden="true">
                  Answer
                </span>
              </div>
            </div>
          </div>

          <div className="hm-fin-plane hm-fin-near" aria-hidden="true">
            <img
              src="/img/home/s5-near.webp"
              width={2560}
              height={1440}
              loading="lazy"
              alt=""
              className="hm-fin-img"
            />
          </div>
        </div>

        <div className="wrap hm-fin-copyWrap">
          <div className="hm-fin-copyPocket">
            <h2 id="finale-heading" className="hm-fin-heading">
              Ready when your phone is.
            </h2>
            <p className="hm-fin-lead">
              Tell us what your business does and who calls you today.
            </p>
            <div className="hm-fin-actions">
              <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
                <span className="dot dot--live" aria-hidden="true"></span>
                Book a call
              </a>
              <a className="btn btn--big btn--line hm-fin-touchBtn" href={CONTACT_HREF}>
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
