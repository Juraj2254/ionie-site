"use client";

import type { CSSProperties, RefObject } from "react";
import { PROJECTS } from "@/content/work";
import "./WorkPlanes.css";

const WORK_MEDIA: Record<string, { src: string; width: number; height: number; alt: string }> = {
  fallow: {
    src: "/img/work/fallow/home-1440.webp",
    width: 1440,
    height: 900,
    alt: "Fallow garden design website showing a walled Dublin garden and weekly upkeep visit checker",
  },
  halfhour: {
    src: "/img/work/halfhour/home-1440.webp",
    width: 1440,
    height: 900,
    alt: "Halfhour plumbing website showing a plumber arriving at a snowy Minneapolis house and the half-hour booking",
  },
  headroom: {
    src: "/img/work/headroom/home-1440.webp",
    width: 1440,
    height: 900,
    alt: "Headroom electrical website showing an electrician reading a panel and the request form",
  },
  "pd-aktivnatura": {
    src: "/img/work/pd-aktivnatura/home-1440.webp",
    width: 1440,
    height: 786,
    alt: "AktivNatura mountaineering club website showing winter hikers beside Plitvice lakes",
  },
  odvis: {
    src: "/img/work/odvis/home-1440.webp",
    width: 1440,
    height: 786,
    alt: "Odvis law firm bilingual website with editorial typography and dark architectural geometry",
  },
};

type Props = {
  sectionRef: RefObject<HTMLElement | null>;
  cardRefs: RefObject<(HTMLElement | null)[]>;
};

export function WorkPlanes({ sectionRef, cardRefs }: Props) {
  return (
    <section
      ref={sectionRef}
      className="hm-work-section"
      aria-labelledby="work-heading"
      data-header-tone="dark"
    >
      <div className="wrap hm-work-head">
        <h2 id="work-heading" className="hm-work-heading">
          Five sites built to end in a call.
        </h2>
        <a className="link hm-work-allLink" href="/work">
          See all work
        </a>
      </div>

      <div className="wrap hm-work-stack">
        {PROJECTS.map((item, idx) => {
          const media = WORK_MEDIA[item.slug];
          const kindLabel = item.kind === "concept" ? "Concept project" : "Client work";
          return (
            <article
              key={item.slug}
              ref={(el) => {
                if (cardRefs.current) cardRefs.current[idx] = el;
              }}
              className="hm-work-plane"
              style={
                {
                  "--idx": idx,
                  "--p-ground": item.ground,
                  "--p-ink": item.ink,
                  "--p-accent": item.accent,
                } as CSSProperties
              }
            >
              <div className="hm-work-inner">
                <div className="hm-work-copy">
                  <div className="hm-work-meta">
                    <span className="hm-work-kind">{kindLabel}</span>
                    <span className="hm-work-trade">
                      {item.trade} · {item.place}
                    </span>
                  </div>

                  <h3 className="hm-work-name">{item.name}</h3>
                  <p className="hm-work-sentence">{item.sentence}</p>
                  <p className="hm-work-tool">{item.tool}</p>

                  <a className="hm-work-openBtn" href={`/work/${item.slug}`}>
                    See {item.name}
                    <span aria-hidden="true">→</span>
                  </a>
                </div>

                <a
                  href={`/work/${item.slug}`}
                  className="hm-work-mediaLink"
                  aria-label={`Open ${item.name} case study`}
                  tabIndex={-1}
                >
                  {media ? (
                    <img
                      src={media.src}
                      width={media.width}
                      height={media.height}
                      loading="lazy"
                      alt={media.alt}
                      className="hm-work-mediaImg"
                    />
                  ) : (
                    <div className="hm-work-fallback">
                      <span>{item.name}</span>
                    </div>
                  )}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
