"use client";

import { useState, type RefObject } from "react";
import { CALL_HREF } from "@/config/site";
import { PROJECTS } from "@/content/work";
import TabsGlide from "./TabsGlide";
import "./ThreeBeats.css";

const CONCEPTS = PROJECTS.filter((p) => p.kind === "concept");

const TOOL_READINGS = [
  {
    slug: "fallow",
    name: "Fallow",
    tape: "25 min/wk",
    lcd: "25 MIN",
    reading: "25 minutes a week",
    detail: "Upkeep time written right into every garden quote.",
  },
  {
    slug: "halfhour",
    name: "Halfhour",
    tape: "09:30-10:00",
    lcd: "30 MIN",
    reading: "09:30 to 10:00",
    detail: "A half-hour arrival window, with the van live on a map.",
  },
  {
    slug: "headroom",
    name: "Headroom",
    tape: "42 A spare",
    lcd: "42 A",
    reading: "42 amps spare",
    detail: "What the panel already carries, before anyone quotes a new one.",
  },
] as const;

type Props = {
  signRef: RefObject<HTMLDivElement | null>;
  toolRef: RefObject<HTMLDivElement | null>;
  vanRef: RefObject<HTMLDivElement | null>;
  scrollToolIndex: number;
};

export function ThreeBeats({ signRef, toolRef, vanRef, scrollToolIndex }: Props) {
  const [signIndex, setSignIndex] = useState(0);
  const [manualToolIndex, setManualToolIndex] = useState<number | null>(null);

  const activeSign = CONCEPTS[signIndex] ?? CONCEPTS[0];
  const activeToolIdx = manualToolIndex ?? scrollToolIndex;
  const activeTool = TOOL_READINGS[activeToolIdx] ?? TOOL_READINGS[0];

  const tabs = CONCEPTS.map((item) => ({
    label: item.name,
    content: (
      <div className="hm-sign-panel">
        <p className="hm-sign-meta">
          Concept project · {item.trade} · {item.place}
        </p>
        <p className="hm-sign-panelSentence">{item.sentence}</p>
        <a className="link hm-sign-link" href={`/work/${item.slug}`}>
          See {item.name}
        </a>
      </div>
    ),
  }));

  return (
    <section className="hm-beats-section" aria-label="What every ionie site has" data-header-tone="light">
      <div ref={signRef} className="wrap hm-sign-row">
        <div className="hm-sign-stage">
          <div className="hm-sign-crop">
            <img
              src="/img/home/obj-sign.webp"
              width={1600}
              height={1200}
              loading="lazy"
              alt="Miniature shopfront with a blank mint signboard, a wooden ladder and a pot of green paint"
              className="hm-sign-img"
            />
            <div className="hm-sign-fascia" aria-live="polite">
              <span className="hm-sign-brand">{activeSign.name}</span>
              <span className="hm-sign-sentence">{activeSign.sign}</span>
            </div>
          </div>
        </div>

        <div className="hm-beats-copy">
          <h2 className="hm-beats-heading">One sentence that sets you apart.</h2>
          <p className="hm-beats-body">
            Every site starts from the one thing true of your business and no other firm in town.
          </p>
          <div className="hm-sign-tabs">
            <TabsGlide
              tabs={tabs}
              defaultIndex={0}
              tone="#041307"
              ariaLabel="Concept projects"
              autoplay={false}
              sound={false}
              onChange={(idx) => setSignIndex(idx)}
            />
          </div>
        </div>
      </div>

      <div ref={toolRef} className="wrap hm-tool-row">
        <div className="hm-beats-copy">
          <h2 className="hm-beats-heading">One working tool on the page.</h2>
          <p className="hm-beats-body">
            An estimator, an arrival window, a panel check. It answers the first question before anyone calls.
          </p>

          <div className="hm-tool-list" role="group" aria-label="Working tool examples">
            {TOOL_READINGS.map((item, idx) => {
              const isActive = idx === activeToolIdx;
              return (
                <button
                  key={item.slug}
                  type="button"
                  className={`hm-tool-item ${isActive ? "hm-tool-itemActive" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setManualToolIndex(idx)}
                >
                  <span className="hm-tool-itemHead">
                    <span className="hm-tool-name">{item.name}</span>
                    <span className="hm-tool-reading">{item.reading}</span>
                  </span>
                  <span className="hm-tool-detail">{item.detail}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hm-tool-stage">
          <div className="hm-tool-crop">
            <img
              src="/img/home/obj-tool.webp"
              width={1600}
              height={1200}
              loading="lazy"
              alt="Miniature green and wood adding machine with a white paper tape"
              className="hm-tool-img"
            />
            <div className="hm-tool-tape" aria-live="polite">
              <div
                className="hm-tool-tapeTrack"
                style={{ transform: `translate3d(0, ${(2 - activeToolIdx) * 28}%, 0)` }}
              >
                {TOOL_READINGS.map((item, idx) => (
                  <div
                    key={item.slug}
                    className={`hm-tool-tapeLine ${idx <= activeToolIdx ? "hm-tool-tapePrinted" : ""} ${idx === activeToolIdx ? "hm-tool-tapeCurrent" : ""}`}
                  >
                    <span className="hm-tool-tapeTag">{item.name}</span>
                    <span className="hm-tool-tapeVal">{item.tape}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hm-tool-lcd" aria-hidden="true">
              {activeTool.lcd}
            </div>
          </div>
        </div>
      </div>

      <div ref={vanRef} className="hm-van-band">
        <div className="wrap hm-van-grid">
          <div className="hm-van-copy">
            <h2 className="hm-beats-heading">The call stays one thumb away.</h2>
            <p className="hm-beats-body">
              Built for a phone first. Wherever a visitor stops reading, the button is already under their thumb.
            </p>
            <ul className="hm-van-facts" role="list">
              <li>Pictures made for your business, never stock.</li>
              <li>Live in 7 days.</li>
            </ul>
          </div>

          <div className="hm-van-composite">
            <div className="hm-van-plane">
              <div className="hm-van-crop">
                <img
                  src="/img/home/obj-van.webp"
                  width={1600}
                  height={1200}
                  loading="lazy"
                  alt="Miniature white tradesman's van with a wooden ladder on the roof and a green stripe"
                  className="hm-van-img"
                />
                <div className="hm-van-panelText" aria-hidden="true">
                  Your trade. Your town.
                </div>
              </div>
            </div>

            <div className="hm-van-phone" aria-label="Phone view showing the call button staying within thumb reach">
              <div className="hm-van-phoneViewport">
                <div className="hm-van-phonePage">
                  <div className="hm-van-phoneBlock">
                    <span className="hm-van-phoneLabel">Top of page</span>
                    <strong className="hm-van-phoneTitle">Halfhour Plumbing</strong>
                    <span className="hm-van-phoneCopy">30-minute window. Live van on the map.</span>
                  </div>
                  <div className="hm-van-phoneBlock">
                    <span className="hm-van-phoneLabel">Working tool</span>
                    <strong className="hm-van-phoneTitle">09:30 to 10:00</strong>
                    <span className="hm-van-phoneCopy">Next open slot in your neighbourhood.</span>
                  </div>
                  <div className="hm-van-phoneBlock">
                    <span className="hm-van-phoneLabel">Bottom of page</span>
                    <strong className="hm-van-phoneTitle">No waiting all day.</strong>
                    <span className="hm-van-phoneCopy">One tap puts you straight through.</span>
                  </div>
                </div>
              </div>

              <div className="hm-van-thumbZone">
                <a className="btn hm-van-callBtn" href={CALL_HREF} target="_blank" rel="noopener">
                  <span className="dot dot--live" aria-hidden="true"></span>
                  Book a call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
