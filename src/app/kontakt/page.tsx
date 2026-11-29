// Ported from the frozen design: owner-2 @ 2889dbf, kontakt/index.html. Strings verbatim; see build-notes.md.
import Script from "next/script";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";
import "@/styles/design/kontakt.css";

export const metadata = pageMetadata("/kontakt");

export default function KontaktPage() {
  return (
    <>
      <SiteHeader current="/kontakt" />
      <main id="sadrzaj">
        {" "}
        <section className="board k-top" aria-labelledby="k-title">
          {" "}
          <div className="tile is-signal cta-main k-form" data-reveal="0">
            {" "}
            <h1 id="k-title" className="k-title">
              Javite se
            </h1>{" "}
            <p className="t-lead">
              {"Napišite što trebate. Odgovaramo "}
              <span className="k-nw">e-mailom</span>.
            </p>{" "}
            <form
              id="upit"
              className="upit"
              data-ui=""
              action="/api/kontakt"
              method="post"
              data-state="idle"
              noValidate
            >
              <div
                className="hp"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-10000px",
                  top: "auto",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                }}
              >
                <label htmlFor="web_stranica">Web stranica</label>
                <input id="web_stranica" name="web_stranica" type="text" tabIndex={-1} autoComplete="off" />
              </div>{" "}
              <p className="field k-half">
                {" "}
                <label htmlFor="ime">Ime</label> <input id="ime" name="ime" type="text" autoComplete="name" required />{" "}
                <span className="err" data-for="ime" hidden />{" "}
              </p>{" "}
              <p className="field k-half">
                {" "}
                <label htmlFor="email">E-mail</label>{" "}
                <input id="email" name="email" type="email" autoComplete="email" required />{" "}
                <span className="err" data-for="email" hidden />{" "}
              </p>{" "}
              <p className="field">
                {" "}
                <label htmlFor="poruka">Poruka</label> <textarea id="poruka" name="poruka" rows={5} required />{" "}
                <span className="err" data-for="poruka" hidden />{" "}
              </p>{" "}
              <p className="notice t-body">
                Podatke iz obrasca (ime, e-mail i poruku) koristimo samo da odgovorimo na vaš upit, na temelju
                poduzimanja koraka na vaš zahtjev prije mogućeg ugovora. Newsletter ne šaljemo i pretplatu ovim obrascem
                ne sklapamo.
              </p>{" "}
              <p className="field field-consent">
                {" "}
                <label>
                  {" "}
                  <input id="consent" name="consent" type="checkbox" required />{" "}
                  <span>
                    {"Pročitao/la sam "}
                    <a href="/privatnost">Obavijest o privatnosti</a>.
                  </span>{" "}
                </label>{" "}
                <span className="err" data-for="consent" hidden />{" "}
              </p>{" "}
              <p className="form-status" role="status" aria-live="polite" hidden />{" "}
              <button className="btn k-send" type="submit" data-phase="idle">
                {" "}
                <span className="k-ico" aria-hidden="true">
                  {" "}
                  <svg viewBox="0 0 20 20" width="22" height="22">
                    {" "}
                    <g className="k-spin">
                      <circle className="k-ring" cx="10" cy="10" r="8" pathLength="100" />
                    </g>{" "}
                    <path className="k-check" d="M5.6 10.4l2.9 2.9 5.9-6.4" pathLength="1" />{" "}
                    <path className="k-retry" d="M15.2 7.2A6 6 0 1 0 16 11" pathLength="1" />{" "}
                  </svg>{" "}
                </span>{" "}
                <span className="k-label">Javite se</span>
                <span className="k-arrow" aria-hidden="true">
                  →
                </span>{" "}
              </button>{" "}
            </form>{" "}
          </div>{" "}
          <article className="tile is-ink k-step" data-reveal="1">
            {" "}
            <div className="k-step-head">
              <span className="k-mark" aria-hidden="true" /> <h2 className="t-h3">Odgovor e-mailom</h2>
            </div>{" "}
            <p className="t-body">
              Odgovaramo na adresu koju ste upisali. Ako nešto nedostaje, pitamo u istom odgovoru.
            </p>{" "}
          </article>{" "}
          <article className="tile is-tint k-step" data-reveal="2">
            {" "}
            <div className="k-step-head">
              <span className="k-mark" aria-hidden="true" /> <h2 className="t-h3">Prijedlog paketa</h2>
            </div>{" "}
            <p className="t-body">
              Iz vaše poruke predložimo Web, Cijeli put ili mjesečnu brigu, po cijenama s popisa usluga.
            </p>{" "}
          </article>{" "}
          <article className="tile is-line k-step" data-reveal="3">
            {" "}
            <div className="k-step-head">
              <span className="k-mark" aria-hidden="true" /> <h2 className="t-h3">Rok od materijala</h2>
            </div>{" "}
            <p className="t-body">
              Web je gotov oko tri tjedna nakon što stignu svi materijali. Cijeli put traje šest tjedana.
            </p>{" "}
          </article>{" "}
        </section>{" "}
        <section className="board k-prices" aria-labelledby="k-prices-title">
          {" "}
          <h2 id="k-prices-title" className="tile is-paper k-prices-head t-h" data-reveal="0">
            Cijene, s PDV-om
          </h2>{" "}
          <div className="k-price-grid" data-ui="">
            {" "}
            <a className="tile k-price" href="/usluge" data-reveal="1">
              {" "}
              <h3 className="k-price-name">Web</h3> <p className="k-price-num">od 750 €</p>{" "}
              <p className="t-small">Stranica, bez videa rađenog uz AI.</p>{" "}
            </a>{" "}
            <a className="tile is-tint k-price" href="/usluge" data-reveal="2">
              {" "}
              <h3 className="k-price-name">Cijeli put</h3> <p className="k-price-num">1.690 €</p>{" "}
              <p className="t-small">Uvodna cijena za prva 3 klijenta, zatim 2.190 €.</p>{" "}
            </a>{" "}
            <a className="tile is-line k-price" href="/usluge" data-reveal="3">
              {" "}
              <h3 className="k-price-name">Mjesečna briga</h3> <p className="k-price-num">79 € mjesečno</p>{" "}
              <p className="t-small">Izmjene sadržaja, cijena i ponuda, sitni popravci.</p>{" "}
            </a>{" "}
            <a className="tile is-paper k-price" href="/usluge" data-reveal="4">
              {" "}
              <h3 className="k-price-name">Snimanje na terenu</h3> <p className="k-price-num">390 €</p>{" "}
              <p className="t-small">Do 4 sata na lokaciji. Put izvan Zagreba javimo unaprijed.</p>{" "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <section className="board k-work" aria-labelledby="k-work-title">
          {" "}
          <h2 id="k-work-title" className="tile is-paper k-prices-head t-h" data-reveal="0">
            Izrađene stranice
          </h2>{" "}
          <a className="tile is-line k-shot" href="/reference" data-reveal="1">
            {" "}
            <span className="k-win">
              <span className="k-win-bar">pd-aktivnatura.hr</span>{" "}
              <picture>
                {" "}
                <source
                  media="(max-width: 800px)"
                  srcSet="/reference/img/pd-aktivnatura-390.webp"
                  width="780"
                  height="1688"
                />{" "}
                <img
                  src="/reference/img/pd-aktivnatura-1440.webp"
                  alt="Naslovnica pd-aktivnatura.hr: planinski vrhovi pod oblacima i naslov Otkrij prirodu s nama."
                  width="1440"
                  height="900"
                  loading="lazy"
                />{" "}
              </picture>
            </span>{" "}
          </a>{" "}
          <a className="tile is-line k-shot" href="/reference" data-reveal="2">
            {" "}
            <span className="k-win">
              <span className="k-win-bar">odvis.hr</span>{" "}
              <picture>
                {" "}
                <source
                  media="(max-width: 800px)"
                  srcSet="/reference/img/odvis-390.webp"
                  width="780"
                  height="1688"
                />{" "}
                <img
                  src="/reference/img/odvis-1440.webp"
                  alt="Naslovnica odvis.hr: tamna fotografija oštrih bridova zgrade i veliki bijeli naslov."
                  width="1440"
                  height="900"
                  loading="lazy"
                />{" "}
              </picture>
            </span>{" "}
          </a>{" "}
        </section>{" "}
        <section className="board k-own" aria-labelledby="k-own-h">
          {" "}
          <div className="tile is-ink k-own-tile" data-reveal="0">
            {" "}
            <h2 id="k-own-h" className="t-h k-own-h">
              Stranica i domena ostaju vaše.
            </h2>{" "}
            <p className="t-lead k-own-line">
              To vrijedi i za sadržaj. Domenu i hosting postavljamo mi, a obnove ostaju na vama.
            </p>{" "}
          </div>{" "}
        </section>{" "}
      </main>
      <SiteFooter />
      <Script src="/assets/form.js" strategy="afterInteractive" />
      <Script src="/kontakt/kontakt.js" strategy="afterInteractive" />
    </>
  );
}
