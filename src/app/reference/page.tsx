// Ported from the frozen design: owner-2 @ 2889dbf, reference/index.html. Strings verbatim; see build-notes.md.
import Script from "next/script";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";
import "@/styles/design/reference.css";

export const metadata = pageMetadata("/reference");

export default function ReferencePage() {
  return (
    <>
      <SiteHeader current="/reference" />
      <main id="sadrzaj">
        {" "}
        <section className="board" aria-labelledby="ref-h">
          {" "}
          <div className="tile is-paper ref-intro span-8" data-reveal="0">
            {" "}
            <h1 id="ref-h" className="t-h">
              Reference
            </h1>{" "}
            <p className="t-lead" data-reveal="1">
              Dvije stranice koje smo izradili. Otvorite ih i pogledajte kako rade.
            </p>{" "}
          </div>{" "}
          <nav className="tile is-ink ref-role span-4" aria-label="Reference na ovoj stranici" data-reveal="1">
            {" "}
            <p className="t-body">Uz svaku stranicu piše što smo radili i što na njoj možete vidjeti.</p>{" "}
            <a className="ref-jump t-h3" href="#pd-aktivnatura">
              pd-aktivnatura.hr<span aria-hidden="true">↓</span>
            </a>{" "}
            <a className="ref-jump t-h3" href="#odvis">
              odvis.hr<span aria-hidden="true">↓</span>
            </a>{" "}
          </nav>{" "}
        </section>{" "}
        <section id="pd-aktivnatura" className="board" aria-label="pd-aktivnatura.hr">
          {" "}
          <figure className="tile is-ink ref-stage span-8" data-reveal="1">
            {" "}
            <img
              className="ref-desk"
              src="/reference/img/pd-aktivnatura-1440.webp"
              alt="Naslovnica pd-aktivnatura.hr na računalu: planinski vrhovi pod oblacima i naslov Otkrij prirodu s nama."
              width="1440"
              height="900"
              loading="eager"
              fetchPriority="high"
            />{" "}
            <img
              className="ref-phone"
              src="/reference/img/pd-aktivnatura-390.webp"
              alt="Ista naslovnica na mobitelu."
              width="390"
              height="844"
              loading="lazy"
            />{" "}
          </figure>{" "}
          <article className="tile ref-info span-4" data-reveal="2">
            {" "}
            <div>
              {" "}
              <h2 className="t-h3">Planinarsko društvo AktivNatura</h2> <p className="t-body">pd-aktivnatura.hr</p>{" "}
            </div>{" "}
            <div>
              {" "}
              <p className="t-body">Na stranici:</p>{" "}
              <ul className="t-body">
                {" "}
                <li data-reveal="2">naslovnica s velikom fotografijom planina i pozivom na kalendar izleta</li>{" "}
                <li data-reveal="3">predstavljanje društva</li> <li data-reveal="4">popis izleta s galerijom</li>{" "}
                <li data-reveal="5">blog sa savjetima</li> <li data-reveal="6">kontakt</li>{" "}
              </ul>{" "}
            </div>{" "}
            <div className="ref-meta" data-reveal="7">
              {" "}
              <p className="t-body">Naš posao: izrada web stranice.</p>{" "}
              <a className="ref-link t-body" href="https://pd-aktivnatura.hr/" target="_blank" rel="noopener">
                Otvorite pd-aktivnatura.hr<span aria-hidden="true"> ↗</span>
              </a>{" "}
            </div>{" "}
          </article>{" "}
        </section>{" "}
        <section id="odvis" className="board" aria-label="odvis.hr">
          {" "}
          <article className="tile is-tint ref-info span-4" data-reveal="4">
            {" "}
            <div>
              {" "}
              <h2 className="t-h3">Odvjetnički ured Vešligaj i Sliepčević</h2> <p className="t-body">odvis.hr</p>{" "}
            </div>{" "}
            <div>
              {" "}
              <p className="t-body">Na stranici:</p>{" "}
              <ul className="t-body">
                {" "}
                <li data-reveal="2">područja prakse: javna nabava, radno pravo, opće pravne usluge</li>{" "}
                <li data-reveal="3">praksa pred DKOM-om</li> <li data-reveal="4">predstavljanje ureda</li>{" "}
                <li data-reveal="5">kontakt</li> <li data-reveal="6">hrvatska i engleska verzija</li>{" "}
              </ul>{" "}
            </div>{" "}
            <div className="ref-meta" data-reveal="7">
              {" "}
              <p className="t-body">Naš posao: izrada web stranice.</p>{" "}
              <a className="ref-link t-body" href="https://odvis.hr/" target="_blank" rel="noopener">
                Otvorite odvis.hr<span aria-hidden="true"> ↗</span>
              </a>{" "}
            </div>{" "}
          </article>{" "}
          <figure className="tile is-ink2 ref-stage span-8" data-reveal="3">
            {" "}
            <img
              className="ref-desk"
              src="/reference/img/odvis-1440.webp"
              alt="Naslovnica odvis.hr na računalu: tamna fotografija oštrih bridova zgrade i veliki bijeli naslov."
              width="1440"
              height="900"
              loading="lazy"
            />{" "}
            <img
              className="ref-phone"
              src="/reference/img/odvis-390.webp"
              alt="Ista naslovnica na mobitelu."
              width="390"
              height="844"
              loading="lazy"
            />{" "}
          </figure>{" "}
        </section>{" "}
        <section className="board" aria-labelledby="ref-cta-h">
          {" "}
          <div className="tile is-signal ref-cta span-12" data-reveal="0">
            {" "}
            <h2 id="ref-cta-h" className="t-h">
              Sljedeća može biti vaša.
            </h2>{" "}
            <a className="btn" href="/kontakt">
              Javite se<span aria-hidden="true">→</span>
            </a>{" "}
          </div>{" "}
        </section>{" "}
      </main>
      <SiteFooter />
      <Script src="/reference/reference.js" strategy="afterInteractive" />
    </>
  );
}
