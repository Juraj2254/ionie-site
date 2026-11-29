// Ported from the frozen design: owner-2 @ 2889dbf, privatnost/index.html. Strings verbatim; see build-notes.md.
import Script from "next/script";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";
import "@/styles/design/privatnost.css";

export const metadata = pageMetadata("/privatnost");

export default function PrivatnostPage() {
  return (
    <>
      <SiteHeader />
      <main id="sadrzaj" className="board p-board">
        {" "}
        <aside className="tile is-signal p-rail" data-reveal="0">
          {" "}
          <div className="p-rail-top">
            {" "}
            <h1 className="p-title">Obavijest o privatnosti</h1>{" "}
            <p className="t-body p-intro">Kako obrađujemo podatke koje pošaljete obrascem na stranici Kontakt.</p>{" "}
            <a className="btn" href="/kontakt">
              Javite se<span aria-hidden="true">→</span>
            </a>{" "}
          </div>{" "}
          <nav className="p-index" aria-label="Sadržaj obavijesti">
            {" "}
            <span className="p-pill" aria-hidden="true" /> <a href="#voditelj">Voditelj obrade</a>{" "}
            <a href="#podaci">Koje podatke i zašto</a> <a href="#osnova">Pravna osnova</a>{" "}
            <a href="#primatelji">Tko prima podatke</a> <a href="#rok">Koliko dugo</a> <a href="#prava">Vaša prava</a>{" "}
            <a href="#prituzba">Pritužba</a> <a href="#automatizirano">Automatizirano odlučivanje</a>{" "}
            <a href="#kolacici">Kolačići</a> <a href="#pruzatelj">Podaci o pružatelju</a>{" "}
          </nav>{" "}
        </aside>{" "}
        <article className="tile p-text" data-reveal="1">
          {" "}
          <p className="t-lead">
            Ovo je informacija o obradi osobnih podataka koje pošaljete obrascem na ionie.io (polja Ime, E-mail i
            Poruka). Obavijest nije pravna osnova i nije privola. Ne odnosi se na proizvod na app.ionie.io; ta je usluga
            odvojena.
          </p>{" "}
          <div className="p-cols">
            {" "}
            <section id="voditelj" data-reveal="1" aria-labelledby="h-voditelj">
              {" "}
              <h2 id="h-voditelj" className="t-h3">
                Voditelj obrade
              </h2>{" "}
              <p className="t-body">
                {"Voditelj obrade je pružatelj usluge naveden u odjeljku "}
                <a href="#pruzatelj">Podaci o pružatelju</a>.
              </p>{" "}
              <p className="t-body">
                {"Za ostvarivanje prava iz ove obavijesti koristite obrazac na stranici "}
                <a href="/kontakt">Kontakt</a>. Službenik za zaštitu podataka nije imenovan.
              </p>{" "}
            </section>{" "}
            <section id="podaci" data-reveal="2" aria-labelledby="h-podaci">
              {" "}
              <h2 id="h-podaci" className="t-h3">
                Koje podatke prikupljamo i zašto
              </h2>{" "}
              <p className="t-body">
                Iz obrasca primamo ime, adresu e-pošte i poruku, te tehničke podatke nužne za zaprimanje i slanje (npr.
                vrijeme slanja). Koristimo ih samo da odgovorimo na upit i, ako obje strane to žele, da pripremimo
                ugovor o izradi stranice, videa, mreža ili oglasa, odnosno o brizi nakon objave. Ne koristimo ih za
                newsletter, oglašavanje ni predaju trećima u marketinške svrhe.
              </p>{" "}
              <p className="t-body">
                Posebne kategorije podataka (čl. 9. GDPR-a) ne tražimo; molimo da ih ne šaljete u poruci.
              </p>{" "}
              <p className="t-body">
                Pružanje podataka nije zakonska obveza. Bez imena i adrese e-pošte ne možemo odgovoriti na upit.
              </p>{" "}
            </section>{" "}
            <section id="osnova" data-reveal="3" aria-labelledby="h-osnova">
              {" "}
              <h2 id="h-osnova" className="t-h3">
                Pravna osnova
              </h2>{" "}
              <ul className="t-body">
                {" "}
                <li>
                  Odgovor na upit i koraci prema mogućem ugovoru: članak 6. stavak 1. točka (b) Uredbe (EU) 2016/679
                  (GDPR), poduzimanje koraka na vaš zahtjev prije sklapanja ugovora.
                </li>{" "}
                <li>
                  Kratka evidencija razmjene, sigurnost obrasca i eventualna zaštita pravnih zahtjeva: članak 6. stavak
                  1. točka (f) GDPR-a (legitimni interes). Interes je odgovoriti uredno i moći pokazati što je
                  dogovoreno. Imate pravo prigovora (čl. 21. GDPR-a).
                </li>{" "}
              </ul>{" "}
              <p className="t-body">
                Kućica ispod obrasca potvrđuje da ste pročitali ovu obavijest. Nije davanje privole. Newsletter se ovim
                obrascem ne nudi i ne veže uz slanje upita.
              </p>{" "}
            </section>{" "}
            <section id="primatelji" data-reveal="4" aria-labelledby="h-primatelji">
              {" "}
              <h2 id="h-primatelji" className="t-h3">
                Tko prima podatke i gdje se obrađuju
              </h2>{" "}
              <p className="t-body">
                Podatke vidi voditelj obrade. Ako upit preraste u plaćeni posao, podatke potrebne za račun može vidjeti
                knjigovođa voditelja.
              </p>{" "}
              <p className="t-body">
                Obrazac se zaprima na stranici smještenoj na Vercelu, a obavijest o upitu šalje se transakcijskom
                e-poštom putem Breva. Izvršitelji obrade su:
              </p>{" "}
              <ul className="t-body">
                {" "}
                <li>
                  <strong>Vercel Inc.</strong>
                  {
                    ", SAD (posluživanje stranice i poslužiteljski dio obrasca). Prema Vercelovim uvjetima obrade, podaci se mogu obrađivati u SAD-u i drugdje gdje Vercel ili njegovi podizvršitelji održavaju obradu. Vercel Inc. je na službenom popisu sudionika okvira "
                  }
                  <a href="https://www.dataprivacyframework.gov/participant/6847" rel="noopener">
                    EU-US Data Privacy Framework
                  </a>
                  .
                </li>{" "}
                <li>
                  <strong>Brevo SAS</strong>, Pariz, Francuska (transakcijska e-pošta). Infrastruktura nužna za uslugu
                  nalazi se u Francuskoj i Belgiji. Za mrežu za isporuku sadržaja, podršku i nadzorne ploče Brevo
                  koristi podizvršitelje sa sjedištem u SAD-u, uz standardne ugovorne klauzule i, gdje se primjenjuje,
                  EU-US Data Privacy Framework.
                </li>{" "}
              </ul>{" "}
              <p className="t-body">
                Ako se kasnije doda drugi alat, ovaj odjeljak mijenjamo prije njegove uporabe. Podatke ne prodajemo.
              </p>{" "}
            </section>{" "}
            <section id="rok" data-reveal="5" aria-labelledby="h-rok">
              {" "}
              <h2 id="h-rok" className="t-h3">
                Koliko dugo čuvamo podatke
              </h2>{" "}
              <p className="t-body">
                Ako nakon upita ne dođe do suradnje, podatke iz obrasca čuvamo 12 mjeseci od zadnjeg kontakta, a zatim
                ih brišemo.
              </p>{" "}
              <p className="t-body">
                Ako suradnja krene, podatke potrebne za izvršenje i obranu ugovora čuvamo uz taj odnos, a
                knjigovodstvene isprave (npr. račune) onoliko koliko nalaže Zakon o računovodstvu.
              </p>{" "}
            </section>{" "}
            <section id="prava" data-reveal="6" aria-labelledby="h-prava">
              {" "}
              <h2 id="h-prava" className="t-h3">
                Vaša prava
              </h2>{" "}
              <p className="t-body">
                U skladu s člancima 15. do 22. GDPR-a, ovisno o pravnoj osnovi i okolnostima, imate pravo:
              </p>{" "}
              <ul className="t-body">
                {" "}
                <li>na pristup osobnim podacima (čl. 15.);</li> <li>na ispravak (čl. 16.);</li>{" "}
                <li>na brisanje (čl. 17.);</li> <li>na ograničenje obrade (čl. 18.);</li>{" "}
                <li>na prenosivost podataka (čl. 20.), kad se primjenjuje;</li>{" "}
                <li>na prigovor obradi koja se temelji na legitimnom interesu (čl. 21.);</li>{" "}
                <li>
                  da ne budete predmetom odluke koja se temelji isključivo na automatiziranoj obradi, uključujući izradu
                  profila, u slučajevima iz članka 22.
                </li>{" "}
              </ul>{" "}
              <p className="t-body">
                Upit se ne temelji na privoli, pa ga ne povlačite povlačenjem privole; možete zatražiti brisanje ili
                uložiti prigovor, u granicama čl. 17. i 21. GDPR-a.
              </p>{" "}
              <p className="t-body">
                {"Zahtjev možete poslati obrascem na stranici "}
                <a href="/kontakt">Kontakt</a>. Odgovaramo u rokovima iz članka 12. GDPR-a. Prava nisu apsolutna u
                svakom slučaju.
              </p>{" "}
            </section>{" "}
            <section id="prituzba" data-reveal="7" aria-labelledby="h-prituzba">
              {" "}
              <h2 id="h-prituzba" className="t-h3">
                Pravo na pritužbu
              </h2>{" "}
              <p className="t-body">
                {
                  "Imate pravo podnijeti pritužbu, odnosno zahtjev za utvrđivanje povrede prava, Agenciji za zaštitu osobnih podataka (AZOP), Ulica Metela Ožegovića 16, HR-10000 Zagreb, "
                }
                <a href="https://azop.hr/" rel="noopener">
                  azop.hr
                </a>
                .
              </p>{" "}
            </section>{" "}
            <section id="automatizirano" data-reveal="8" aria-labelledby="h-automatizirano">
              {" "}
              <h2 id="h-automatizirano" className="t-h3">
                Automatizirano odlučivanje
              </h2>{" "}
              <p className="t-body">
                Na temelju ovog obrasca ne donosimo odluke koje proizvode pravne ili jednako značajne učinke isključivo
                automatiziranom obradom, uključujući izradu profila, u smislu članka 22. GDPR-a.
              </p>{" "}
            </section>{" "}
            <section id="kolacici" data-reveal="8" aria-labelledby="h-kolacici">
              {" "}
              <h2 id="h-kolacici" className="t-h3">
                Kolačići
              </h2>{" "}
              <p className="t-body">
                Pri učitavanju stranice ne postavljamo nenužne kolačiće i ne učitavamo skripte trećih strana prije vaše
                interakcije.
              </p>{" "}
              <p className="t-body">
                Ako se kasnije doda analitički ili marketinški alat, prije toga dodajemo izbor s jednako istaknutim
                «Prihvaćam» i «Odbijam» i mijenjamo ovaj odjeljak. Takav alat ne učitava se prije vaše privole.
              </p>{" "}
            </section>{" "}
          </div>{" "}
        </article>{" "}
        <figure className="tile is-line p-fig" data-reveal="1">
          {" "}
          <figcaption className="t-body">Tri polja obrasca. Drugo ne prikupljamo.</figcaption>{" "}
          <div className="p-ui p-ui-form" data-ui="" aria-hidden="true">
            {" "}
            <span className="p-ui-label">Ime</span>
            <span className="p-ui-input">
              <span className="p-ui-ph">Vaše ime</span>
            </span>{" "}
            <span className="p-ui-label">E-mail</span>
            <span className="p-ui-input">
              <span className="p-ui-ph">ime@domena.hr</span>
            </span>{" "}
            <span className="p-ui-label">Poruka</span>
            <span className="p-ui-input p-ui-area">
              <span className="p-ui-ph">Što trebate</span>
            </span>{" "}
          </div>{" "}
        </figure>{" "}
        <figure className="tile is-signal p-fig" data-reveal="2">
          {" "}
          <figcaption className="t-body">
            Kućica ispod obrasca je neoznačena. Potvrđuje čitanje, nije privola.
          </figcaption>{" "}
          <div className="p-ui p-ui-consent" data-ui="" aria-hidden="true">
            {" "}
            <span className="p-ui-row">
              <span className="p-ui-box">
                <svg viewBox="0 0 20 20" width="18" height="18">
                  <path className="p-ui-tick" d="M4.5 10.5l3.4 3.4 7.6-8" pathLength="1" />
                </svg>
              </span>
              <span>Pročitao/la sam Obavijest o privatnosti.</span>
            </span>{" "}
            <span className="p-ui-btn">Javite se →</span>{" "}
          </div>{" "}
        </figure>{" "}
        <figure className="tile is-ink p-fig" data-reveal="3">
          {" "}
          <figcaption className="t-body">Put upita od slanja do odgovora.</figcaption>{" "}
          <div className="p-ui p-ui-route" data-ui="" aria-hidden="true">
            {" "}
            <span className="p-ui-step">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle className="p-r" cx="12" cy="12" r="9" pathLength="100" />
                <path className="p-c" d="M7.8 12.3l2.8 2.8 5.6-6" pathLength="1" />
              </svg>
              <span>Obrazac na ionie.io</span>
            </span>{" "}
            <span className="p-ui-step">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle className="p-r" cx="12" cy="12" r="9" pathLength="100" />
                <path className="p-c" d="M7.8 12.3l2.8 2.8 5.6-6" pathLength="1" />
              </svg>
              <span>Vercel Inc., SAD</span>
            </span>{" "}
            <span className="p-ui-step">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle className="p-r" cx="12" cy="12" r="9" pathLength="100" />
                <path className="p-c" d="M7.8 12.3l2.8 2.8 5.6-6" pathLength="1" />
              </svg>
              <span>Brevo SAS, Francuska</span>
            </span>{" "}
            <span className="p-ui-step">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle className="p-r" cx="12" cy="12" r="9" pathLength="100" />
                <path className="p-c" d="M7.8 12.3l2.8 2.8 5.6-6" pathLength="1" />
              </svg>
              <span>Odgovor e-mailom</span>
            </span>{" "}
          </div>{" "}
        </figure>{" "}
        <figure className="tile is-tint p-fig" data-reveal="4">
          {" "}
          <figcaption className="t-body">Rok čuvanja upita kad suradnje nema.</figcaption>{" "}
          <div className="p-ui p-ui-time" data-ui="" aria-hidden="true">
            {" "}
            <span className="p-ui-big">12 mjeseci</span>{" "}
            <span className="p-ui-bar">
              <span className="p-ui-fill" />
            </span>{" "}
            <span className="p-ui-ends">
              <span>Zadnji kontakt</span>
              <span>Brisanje</span>
            </span>{" "}
          </div>{" "}
        </figure>{" "}
        <section id="pruzatelj" className="tile is-tint p-provider" aria-labelledby="h-pruzatelj" data-reveal="2">
          {" "}
          <h2 id="h-pruzatelj" className="t-h">
            Podaci o pružatelju usluge
          </h2>{" "}
          <p className="t-body">Podaci o voditelju obrade bit će objavljeni prije pokretanja stranice.</p>{" "}
          <p className="t-body">
            Za upit o usluzi i za prava u vezi s osobnim podacima koristite obrazac na stranici Kontakt.
          </p>{" "}
          <a className="btn" href="/kontakt">
            Javite se<span aria-hidden="true">→</span>
          </a>{" "}
        </section>{" "}
      </main>
      <SiteFooter />
      <Script src="/privatnost/privatnost.js" strategy="afterInteractive" />
    </>
  );
}
