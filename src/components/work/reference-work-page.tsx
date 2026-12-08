"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import WorkRows from "@/components/design/WorkRows";
import { CALENDAR_HREF } from "@/config/nav";
import type { WorkPageData } from "@/types/case-study";

export function ReferenceWorkPage({ data }: { data: WorkPageData }) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = data.projects[activeIndex] ?? data.projects[0];

  const workRowItems = data.projects.map((p) => ({
    name: p.domain,
    discipline: p.discipline,
    line: p.shortLine,
    year: p.year,
    color: p.rowColor,
  }));

  return (
    <main id="sadrzaj" className="work-page">
      {/* 1. Clean Editorial Work Header + Construct Design WorkRows + Live Preview Stage */}
      <section className="work-band work-band-ink work-hero-band" aria-labelledby="work-h1">
        <div className="work-inner">
          <div className="work-hero-top">
            <p className="work-hero-kicker">{data.hero.kicker}</p>
            <h1 id="work-h1" className="work-hero-title">
              {data.hero.heading}
            </h1>
            <p className="t-lead work-hero-lead">{data.hero.lead}</p>
          </div>

          <div className="work-index-grid">
            <div className="work-index-col">
              <div className="work-rows-box">
                <WorkRows
                  title={data.hero.listTitle}
                  items={workRowItems}
                  pill="#0D0D0D"
                  names="sans"
                  defaultOpen={0}
                  autoplay={false}
                  sound={false}
                  fullWidth={true}
                  onOpenChange={(idx) => setActiveIndex(idx)}
                  onSelect={(idx) => {
                    const target = data.projects[idx];
                    if (target) router.push(target.href);
                  }}
                />
              </div>
            </div>

            <a className="work-stage-link" href={activeProject.href}>
              <div className="work-stage-head">
                <span className="work-stage-domain">{activeProject.domain}</span>
                <span className="work-stage-cta">
                  {data.hero.openCaseStudyLabel}
                  <span aria-hidden="true"> →</span>
                </span>
              </div>
              <div className="work-stage-frames">
                <img
                  className="work-stage-desk"
                  src={activeProject.desktopShot.src}
                  alt={activeProject.desktopShot.alt}
                  width={1440}
                  height={786}
                  loading="eager"
                  fetchPriority="high"
                />
                <img
                  className="work-stage-phone"
                  src={activeProject.mobileShot.src}
                  alt={activeProject.mobileShot.alt}
                  width={390}
                  height={844}
                  loading="eager"
                />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Full Dual Case Study Showcases — Paper ground (#E0E1DF) */}
      <section className="work-band work-band-paper" aria-labelledby="work-cases-h">
        <div className="work-inner">
          <div className="work-sec-head">
            <h2 id="work-cases-h" className="t-h">
              {data.projectsSection.heading}
            </h2>
            <p className="t-lead work-sec-intro">{data.projectsSection.intro}</p>
          </div>

          <div className="work-cases-stack">
            {data.projects.map((project, idx) => (
              <article key={project.slug} className={`work-case-card${idx % 2 === 1 ? " is-flipped" : ""}`}>
                <a className="work-case-media" href={project.href} aria-label={`${project.name}, ${project.ctaLabel}`}>
                  <img
                    className="work-case-desk"
                    src={project.desktopShot.src}
                    alt={project.desktopShot.alt}
                    width={1440}
                    height={786}
                    loading="lazy"
                  />
                  <img
                    className="work-case-phone"
                    src={project.mobileShot.src}
                    alt={project.mobileShot.alt}
                    width={390}
                    height={844}
                    loading="lazy"
                  />
                </a>

                <div className="work-case-body">
                  <div className="work-case-top">
                    <span className="work-case-year">{project.year}</span>
                    <span className="work-case-disc">{project.discipline}</span>
                  </div>
                  <h3 className="work-case-name">{project.name}</h3>
                  <p className="t-body work-case-summary">{project.summary}</p>
                  <ul className="work-case-tags">
                    {project.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="work-case-actions">
                    <a className="btn" href={project.href}>
                      {project.ctaLabel}
                      <span aria-hidden="true"> →</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Studio Method Band — crisp White ground (#FFFFFF) */}
      <section className="work-band work-band-white" aria-labelledby="work-method-h">
        <div className="work-inner">
          <h2 id="work-method-h" className="t-h work-method-heading">
            {data.methodSection.heading}
          </h2>
          <ol className="work-method-grid">
            {data.methodSection.steps.map((step) => (
              <li key={step.number} className="work-method-item">
                <span className="work-method-num">{step.number}</span>
                <h3 className="t-h3">{step.title}</h3>
                <p className="t-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Closing Scene — Signal ground (#FF4F1F) */}
      <section className="cta-row" aria-labelledby="work-cta-h">
        <div className="tile cta-main">
          <h2 id="work-cta-h" className="t-h1">
            {data.closing.heading}
          </h2>
          <p className="t-lead">{data.closing.lead}</p>
          <div className="cta-pair">
            <a className="btn" href={data.contactHref}>
              {data.closing.primaryCta}
              <span aria-hidden="true"> →</span>
            </a>
            <a className="call-link" href={CALENDAR_HREF} target="_blank" rel="noopener">
              {data.closing.secondaryCta}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
