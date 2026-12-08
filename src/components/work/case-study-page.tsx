"use client";

import BeforeAfter from "@/components/design/BeforeAfter";
import FigureRows from "@/components/design/FigureRows";
import ImageAccordion from "@/components/design/ImageAccordion";
import ReadingLight from "@/components/design/ReadingLight";
import { CALENDAR_HREF } from "@/config/nav";
import type { CaseStudyData } from "@/types/case-study";

export function CaseStudyPage({ data }: { data: CaseStudyData }) {
  const accordionPlaces = data.designSystem.screens.map((s) => ({
    id: s.id,
    title: s.title,
    short: s.short,
    lat: s.route,
    what: s.caption,
    meta: s.viewport,
    image: s.image,
  }));

  return (
    <main id="sadrzaj" className="cs-page">
      {/* 1. Hero — Ink ground (#0D0D0D) with desktop + floating mobile composition */}
      <section className="cs-band cs-band-ink cs-hero" aria-labelledby="cs-h1">
        <div className="cs-inner">
          <a className="cs-back" href={data.backHref}>
            <span aria-hidden="true">← </span>
            {data.backLabel}
          </a>

          <div className="cs-hero-head">
            <p className="cs-domain-label">{data.domain}</p>
            <h1 id="cs-h1" className="cs-title">
              {data.headline}
            </h1>
            <p className="t-lead cs-lead">{data.lead}</p>
          </div>

          <dl className="cs-meta-grid">
            {data.meta.map((item) => (
              <div key={item.label} className="cs-meta-cell">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="cs-hero-stage">
            <img
              className="cs-hero-desk"
              src={data.heroDesktop.src}
              alt={data.heroDesktop.alt}
              width={1440}
              height={786}
              loading="eager"
              fetchPriority="high"
            />
            <img
              className="cs-hero-phone"
              src={data.heroMobile.src}
              alt={data.heroMobile.alt}
              width={390}
              height={844}
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* 2. Before & After — Paper ground (#E0E1DF) with Construct Design BeforeAfter */}
      <section className="cs-band cs-band-paper" aria-labelledby="cs-ba-h">
        <div className="cs-inner">
          <div className="cs-sec-head">
            <h2 id="cs-ba-h" className="t-h">
              {data.beforeAfter.heading}
            </h2>
            <p className="t-lead cs-sec-lead">{data.beforeAfter.lead}</p>
          </div>

          <div className="cs-compare">
            <BeforeAfter
              before={
                <img
                  src={data.beforeAfter.beforeSrc}
                  alt={data.beforeAfter.beforeAlt}
                  width={1440}
                  height={786}
                />
              }
              after={
                <img
                  src={data.beforeAfter.afterSrc}
                  alt={data.beforeAfter.afterAlt}
                  width={1440}
                  height={786}
                />
              }
              beforeLabel={data.beforeAfter.beforeLabel}
              afterLabel={data.beforeAfter.afterLabel}
              start={46}
              tone="#FF4F1F"
              sound={false}
            />
          </div>

          <div className="cs-ba-notes">
            <div className="cs-ba-col cs-ba-before">
              <h3 className="t-h3">{data.beforeAfter.beforeTitle}</h3>
              <ul>
                {data.beforeAfter.beforePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
            <div className="cs-ba-col cs-ba-after">
              <h3 className="t-h3">{data.beforeAfter.afterTitle}</h3>
              <ul>
                {data.beforeAfter.afterPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Thesis + Verified Figures — Split White (ReadingLight) & Ink (FigureRows) */}
      <section className="cs-band cs-band-ink" aria-labelledby="cs-fig-h">
        <div className="cs-inner">
          <div className="cs-thesis-grid">
            <div className="cs-reading-box">
              <ReadingLight
                label={data.thesis.label}
                note={data.thesis.note}
                text={data.thesis.text}
                accent="#FF4F1F"
                autoplay={true}
                sound={false}
                wordsOfLabel={data.thesis.wordsOfLabel}
                wordsUnitLabel={data.thesis.wordsUnitLabel}
                scrollLabel={data.thesis.scrollLabel}
              />
            </div>

            <div className="cs-figures-box">
              <h2 id="cs-fig-h" className="t-h3 cs-figures-heading">
                {data.thesis.figuresHeading}
              </h2>
              <FigureRows
                rows={[...data.thesis.figures]}
                accent="#FF4F1F"
                replay={false}
                sound={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full Creation Journey — White ground (#FFFFFF) */}
      <section className="cs-band cs-band-white" aria-labelledby="cs-journey-h">
        <div className="cs-inner">
          <div className="cs-sec-head">
            <h2 id="cs-journey-h" className="t-h">
              {data.journey.heading}
            </h2>
            <p className="t-lead cs-sec-lead">{data.journey.intro}</p>
          </div>

          <ol className="cs-phases">
            {data.journey.phases.map((phase) => (
              <li key={phase.phase} className="cs-phase-row">
                <div className="cs-phase-index">
                  <span className="cs-phase-num">{phase.phase}</span>
                  <span className="cs-phase-date">{phase.date}</span>
                </div>
                <div className="cs-phase-content">
                  <h3 className="cs-phase-title">{phase.title}</h3>
                  <p className="t-body cs-phase-summary">{phase.summary}</p>
                  <ul className="cs-phase-list">
                    {phase.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Captured Live Design System & Interactive Screen Accordion — Ink ground (#0D0D0D) */}
      <section className="cs-band cs-band-ink" aria-labelledby="cs-design-h">
        <div className="cs-inner">
          <div className="cs-sec-head">
            <h2 id="cs-design-h" className="t-h cs-on-ink">
              {data.designSystem.heading}
            </h2>
            <p className="t-lead cs-sec-lead cs-on-ink-muted">{data.designSystem.intro}</p>
          </div>

          <div className="cs-system-grid">
            <div className="cs-palette-block">
              <h3 className="t-h3 cs-on-ink">{data.designSystem.paletteHeading}</h3>
              <ul className="cs-swatches">
                {data.designSystem.swatches.map((sw) => (
                  <li key={sw.hex + sw.name} className="cs-swatch">
                    <span
                      className="cs-swatch-chip"
                      style={{
                        backgroundColor: sw.hex,
                        color: sw.darkText ? "#0D0D0D" : "#FFFFFF",
                      }}
                    >
                      {sw.hex}
                    </span>
                    <div className="cs-swatch-info">
                      <strong>{sw.name}</strong>
                      <span>{sw.role}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cs-type-block">
              <h3 className="t-h3 cs-on-ink">{data.designSystem.typographyHeading}</h3>
              <div className="cs-specimens">
                {data.designSystem.specimens.map((sp) => (
                  <div key={sp.role} className="cs-specimen">
                    <div className="cs-specimen-top">
                      <span>{sp.role}</span>
                      <span>{sp.family}</span>
                    </div>
                    <p className="cs-specimen-sample">{sp.sample}</p>
                    <p className="cs-specimen-notes">{sp.notes}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cs-accordion-wrap">
            <h3 className="t-h3 cs-on-ink">{data.designSystem.accordionHeading}</h3>
            <ImageAccordion
              places={accordionPlaces}
              count={accordionPlaces.length}
              motion="springy"
              autoplay={false}
              sound={false}
              groupLabel={data.designSystem.accordionGroupLabel}
              fullWidth={true}
            />
          </div>
        </div>
      </section>

      {/* 6. Complete Captured Screen Grid & Mobile Views — Paper ground (#E0E1DF) */}
      <section className="cs-band cs-band-paper" aria-labelledby="cs-gallery-h">
        <div className="cs-inner">
          <h2 id="cs-gallery-h" className="t-h cs-gallery-heading">
            {data.gallery.heading}
          </h2>

          <div className="cs-screens-grid">
            {data.designSystem.screens.map((screen) => (
              <figure key={screen.id} className="cs-screen-card">
                <div className="cs-screen-frame">
                  <img
                    src={screen.image}
                    alt={screen.alt}
                    width={1440}
                    height={900}
                    loading="lazy"
                  />
                </div>
                <figcaption className="cs-screen-cap">
                  <div className="cs-screen-cap-head">
                    <strong>{screen.title}</strong>
                    <span>{screen.route}</span>
                  </div>
                  <p>{screen.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="cs-mobile-showcase">
            <div className="cs-mobile-copy">
              <h3 className="t-h">{data.gallery.mobileTitle}</h3>
              <p className="t-body">{data.gallery.mobileCaption}</p>
            </div>
            <div className="cs-mobile-phones">
              {data.gallery.mobileShots.map((shot) => (
                <figure key={shot.src} className="cs-phone-figure">
                  <img src={shot.src} alt={shot.alt} width={390} height={844} loading="lazy" />
                  <figcaption>{shot.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Direct Live Website Link (at the bottom of the case study) + Next Case Study + CTA */}
      <section className="cs-band cs-band-ink cs-live-bar" aria-labelledby="cs-live-h">
        <div className="cs-inner cs-live-grid">
          <div className="cs-live-col">
            <h2 id="cs-live-h" className="t-h cs-on-ink">
              {data.footerCta.liveHeading}
            </h2>
            <p className="t-body cs-on-ink-muted">{data.footerCta.liveLead}</p>
            <div className="cs-live-actions">
              <a className="btn cs-live-btn" href={data.liveUrl} target="_blank" rel="noopener noreferrer">
                {data.footerCta.liveButtonLabel}
                <span aria-hidden="true"> ↗</span>
              </a>
            </div>
          </div>

          <a className="cs-next-card" href={data.footerCta.nextHref}>
            <span className="cs-next-label">{data.footerCta.nextLabel}</span>
            <span className="cs-next-title">
              {data.footerCta.nextTitle}
              <span aria-hidden="true"> →</span>
            </span>
          </a>
        </div>
      </section>

      <section className="cta-row" aria-labelledby="cs-cta-h">
        <div className="tile cta-main">
          <h2 id="cs-cta-h" className="t-h1">
            {data.footerCta.contactHeading}
          </h2>
          <p className="t-lead">{data.footerCta.contactLead}</p>
          <div className="cta-pair">
            <a className="btn" href={data.contactHref}>
              {data.footerCta.primaryCta}
              <span aria-hidden="true"> →</span>
            </a>
            <a className="call-link" href={CALENDAR_HREF} target="_blank" rel="noopener">
              {data.footerCta.secondaryCta}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
