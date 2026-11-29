// Ported from the frozen design: owner-2 @ 2889dbf, index.html. Strings verbatim; see build-notes.md.
import Script from "next/script";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { homeJsonLd, pageMetadata } from "@/config/seo";
import "@/styles/design/home.css";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader skipTo="#hero" />
      <section id="hero" className="board" aria-label="ionie">
        {" "}
        <div className="tile is-ink hero-copy hero-enter">
          {" "}
          <h1 className="hero-title">
            <span>Prodajni prostor,</span> <span>online.</span>
          </h1>{" "}
          <p className="t-lead">Radimo cijeli put do upita: stranicu, video, mreže i oglase.</p>{" "}
          <a className="btn" href="#kontakt">
            Javite se<span aria-hidden="true">→</span>
          </a>{" "}
        </div>{" "}
        <figure className="tile is-photo hero-work hero-enter">
          {" "}
          <div className="work-window">
            {" "}
            <p className="work-chrome">pd-aktivnatura.hr</p>{" "}
            <div className="work-stack">
              {" "}
              <img
                src="/img/pd-aktivnatura-hero.webp"
                alt="Početni zaslon stranice pd-aktivnatura.hr"
                width="1440"
                height="786"
                fetchPriority="high"
              />{" "}
            </div>{" "}
          </div>{" "}
        </figure>{" "}
      </section>{" "}
      <section id="problem" className="board" aria-labelledby="problem-heading">
        {" "}
        <div className="tile is-ink is-bottom tile-slogan">
          {" "}
          <h2 id="problem-heading" className="t-slogan">
            <span>Stranica predstavlja</span> <span>tvrtku.</span>
          </h2>{" "}
        </div>{" "}
        <div className="tile is-bottom tile-body">
          {" "}
          <p className="t-lead">Upit ili prodaja ide drugdje.</p>{" "}
        </div>{" "}
      </section>{" "}
      <section id="put" className="board" aria-labelledby="put-heading">
        {" "}
        <div className="tile put-head" data-reveal="0">
          {" "}
          <h2 id="put-heading" className="t-h">
            Što radimo
          </h2>{" "}
        </div>{" "}
        <a className="tile put-item" href="/usluge" data-reveal="1">
          Stranica
        </a>{" "}
        <a className="tile put-item" href="/usluge" data-reveal="2">
          Video
        </a>{" "}
        <a className="tile put-item" href="/usluge" data-reveal="3">
          Mreže
        </a>{" "}
        <a className="tile put-item" href="/usluge" data-reveal="4">
          Oglasi
        </a>{" "}
        <a className="tile put-item" href="/usluge" data-reveal="5">
          Prihvat upita
        </a>{" "}
      </section>{" "}
      <section id="usluge" className="board" aria-labelledby="usluge-heading">
        {" "}
        <div className="tile usluge-head" data-reveal="0">
          {" "}
          <h2 id="usluge-heading" className="t-h">
            <a href="/usluge">Usluge</a>
          </h2>{" "}
        </div>{" "}
        <div className="compare">
          {" "}
          <article className="tile pkg is-ink" data-reveal="1">
            {" "}
            <h3 className="t-h3">Web</h3> <p className="t-lead">Samo stranica.</p>{" "}
            <ul>
              {" "}
              <li>Jedna stranica, prilagođena telefonu.</li>{" "}
              <li>Obrazac za upit, kratka potvrda osobi koja je pisala i obavijest vama.</li>{" "}
              <li>Hrvatski i još jedan jezik, napisan iznova, s istim činjenicama.</li>{" "}
              <li>Vaše fotografije, poredane na stranici. Web ne uključuje video rađen uz AI.</li>{" "}
              <li>
                Postavimo domenu i hosting; obnove ostaju na vama. Uključena je jednostavna oznaka za analitiku.
                Stranica, domena i sadržaj ostaju vaši.
              </li>{" "}
              <li>Jedan smjer dizajna i dva kruga izmjena.</li>{" "}
              <li>Kratka kontrolna lista pred objavu: DNS, provjera obrasca, provjera na telefonu.</li>{" "}
            </ul>{" "}
            <p className="price">Oko 3 tjedna od potpunih materijala.</p>{" "}
            <p className="t-body offer">
              Cijenu dobivate u ponudi nakon kratkog razgovora.{" "}
              <a href="/kontakt">
                Javite se<span aria-hidden="true">→</span>
              </a>
            </p>{" "}
          </article>{" "}
          <article className="tile pkg is-ink2" data-reveal="2">
            {" "}
            <h3 className="t-h3">Cijeli put</h3>{" "}
            <p className="t-lead">Cijeli put: stranica, video, mreže, oglasi i prihvat upita.</p>{" "}
            <ul>
              {" "}
              <li>Uključuje i izradu stranice, prilagođene telefonu.</li>{" "}
              <li>
                Video od vašeg materijala, uz AI, duljine oko 45 do 90 sekundi, i izrezi za stranicu, jedan format za
                mreže i jedan za oglase.
              </li>{" "}
              <li>Pokretanje profila na mrežama: do šest objava ili kratkih isječaka i sređivanje do dva profila.</li>{" "}
              <li>Jedno postavljanje oglasa na Googleu ili Meti. Trošak oglasa snosite vi.</li>{" "}
              <li>Obrazac za upit, kratki automatski odgovor i jedan predložak za ponovni kontakt.</li>{" "}
              <li>Hrvatski i još jedan ili dva jezika, ovisno o poslu, napisani iznova, s istim činjenicama.</li>{" "}
              <li>Jedan smjer dizajna, dva kruga izmjena i 30 dana ispravaka nakon objave.</li>{" "}
              <li>
                Stranica, domena i sadržaj ostaju vaši. Postavimo domenu, hosting i jednostavnu oznaku za analitiku;
                obnove ostaju na vama.
              </li>{" "}
            </ul>{" "}
            <p className="price">6 tjedana od potpunih materijala.</p>{" "}
            <p className="t-body offer">
              Cijenu dobivate u ponudi nakon kratkog razgovora.{" "}
              <a href="/kontakt">
                Javite se<span aria-hidden="true">→</span>
              </a>
            </p>{" "}
          </article>{" "}
        </div>{" "}
        <article className="tile addon is-tint" data-reveal="3">
          {" "}
          <h3 className="t-h3">Mjesečna briga</h3>{" "}
          <ul>
            {" "}
            <li>
              Do 2 sata ili do 4 manja zahtjeva mjesečno, što prije nastupi. Ne prenosi se u sljedeći mjesec.
            </li>{" "}
            <li>
              Uključeno: ažuriranje sadržaja na stranici, cijene ako su javne, ponude koje ste već napisali, manje
              izmjene teksta ili fotografija, manji popravak.
            </li>{" "}
            <li>
              Nije uključeno: nove stranice, novi video, nove oglasne kampanje, stalno vođenje mreža, SEO, drugi
              projekt, pravni pregled. Obnove hostinga i domene ostaju na vama.
            </li>{" "}
            <li>Otkaz s obje strane uz 30 dana najave.</li>{" "}
          </ul>{" "}
          <p className="t-body offer offer-end">
            Cijenu dobivate u ponudi nakon kratkog razgovora.{" "}
            <a href="/kontakt">
              Javite se<span aria-hidden="true">→</span>
            </a>
          </p>{" "}
        </article>{" "}
        <article className="tile addon is-line" data-reveal="4">
          {" "}
          <h3 className="t-h3">Snimanje na terenu</h3> <p className="t-small">Dodatak</p>{" "}
          <ul>
            {" "}
            <li>
              Do 4 sata na terenu, da prikupimo dodatni materijal za video uz AI koji već ulazi u cijeli put.
            </li>{" "}
            <li>Put i vrijeme izvan Zagreba dogovaramo prije dolaska.</li>{" "}
            <li>Let dronom samo tamo gdje pravila i dozvole to dopuštaju, i samo ako je dogovoreno pisano.</li>{" "}
            <li>Nije cjelovito fotografsko ili filmsko snimanje, i nije dio usluge koja pokriva samo stranicu.</li>{" "}
            <li>Ako nema dolaska, cijeli put i dalje radimo od materijala koji pošaljete.</li>{" "}
          </ul>{" "}
          <p className="t-body offer offer-end">
            Cijenu dobivate u ponudi nakon kratkog razgovora.{" "}
            <a href="/kontakt">
              Javite se<span aria-hidden="true">→</span>
            </a>
          </p>{" "}
        </article>{" "}
      </section>{" "}
      <section className="cta-row" aria-label="Javite se">
        {" "}
        <div className="tile is-signal cta-main" data-reveal="0">
          {" "}
          <h2 className="t-h">Javite se</h2>{" "}
          <a className="btn" href="#kontakt">
            Javite se<span aria-hidden="true">→</span>
          </a>{" "}
        </div>{" "}
      </section>{" "}
      <section id="video" className="board" aria-labelledby="video-heading">
        {" "}
        <div className="tile is-ink is-bottom video-head" data-reveal="0">
          {" "}
          <h2 id="video-heading" className="t-h">
            Video
          </h2>{" "}
          <p className="t-lead">
            Od vašeg materijala, uz AI, radimo video prostora ili proizvoda. Ako treba snimanje na terenu, dođe Juraj.
          </p>{" "}
        </div>{" "}
        <figure className="tile is-photo video-clip" data-reveal="1">
          {" "}
          <img
            src="/img/adriatic-waves-poster.jpg"
            alt="Valovi Jadranskog mora, snimka atmosfere."
            width="608"
            height="1080"
            loading="lazy"
          />{" "}
          <video
            muted
            loop
            playsInline
            preload="none"
            poster="/img/adriatic-waves-poster.jpg"
            width="608"
            height="1080"
            aria-hidden="true"
          >
            {" "}
            <source src="/img/adriatic-waves.webm" type="video/webm" />{" "}
          </video>{" "}
        </figure>{" "}
      </section>{" "}
      <section id="kako" className="board" aria-labelledby="kako-heading">
        {" "}
        <div className="tile is-ink kako-claim" data-reveal="0">
          {" "}
          <h2 id="kako-heading" className="t-h">
            Kako radimo
          </h2>{" "}
          <p className="t-lead">Radimo brzo jer je AI u procesu. Kvalitetu određuje Jurajev zanat.</p>{" "}
        </div>{" "}
        <article className="tile kako-step" data-reveal="1">
          {" "}
          <h3 className="t-h3">Materijali</h3>{" "}
          <p className="t-body">
            Rad počinje kad su materijali potpuni. Ako kasne, rok pomičemo za isto toliko radnih dana.
          </p>{" "}
        </article>{" "}
        <article className="tile kako-step is-tint" data-reveal="2">
          {" "}
          <h3 className="t-h3">Struktura i dizajn</h3> <p className="t-body">Složimo strukturu i prvi dizajn.</p>{" "}
        </article>{" "}
        <article className="tile kako-step is-line" data-reveal="3">
          {" "}
          <h3 className="t-h3">Izrada i jezici</h3> <p className="t-body">Izradimo stranicu i jezike.</p>{" "}
        </article>{" "}
        <article className="tile kako-step is-ink2" data-reveal="4">
          {" "}
          <h3 className="t-h3">Izmjene i objava</h3> <p className="t-body">Radimo izmjene, zatim objavu.</p>{" "}
        </article>{" "}
        <div className="tile kako-own" data-reveal="5">
          {" "}
          <p className="t-lead">Stranica i domena ostaju vaše.</p>{" "}
        </div>{" "}
      </section>{" "}
      <section id="reference" className="board" aria-labelledby="reference-heading">
        {" "}
        <div className="tile ref-head" data-reveal="0">
          {" "}
          <h2 id="reference-heading" className="t-h">
            <a href="/reference">Reference</a>
          </h2>{" "}
        </div>{" "}
        <a className="tile is-photo ref-card" href="/reference" data-reveal="1">
          {" "}
          <img
            src="/reference/img/pd-aktivnatura-1440.webp"
            alt="Početni zaslon stranice pd-aktivnatura.hr"
            width="1440"
            height="900"
            loading="lazy"
          />{" "}
          <span className="ref-cap">
            {" "}
            <span className="t-h3">pd-aktivnatura.hr</span>{" "}
          </span>{" "}
        </a>{" "}
        <a className="tile is-photo ref-card" href="/reference" data-reveal="2">
          {" "}
          <img
            src="/reference/img/odvis-1440.webp"
            alt="Početni zaslon stranice odvis.hr"
            width="1440"
            height="900"
            loading="lazy"
          />{" "}
          <span className="ref-cap">
            {" "}
            <span className="t-h3">odvis.hr</span>{" "}
          </span>{" "}
        </a>{" "}
      </section>{" "}
      <section id="pitanja" className="board" aria-labelledby="pitanja-heading">
        {" "}
        <div className="tile faq-head" data-reveal="0">
          {" "}
          <h2 id="pitanja-heading" className="t-h">
            Pitanja
          </h2>{" "}
        </div>{" "}
        <article className="tile faq-item" data-reveal="1">
          {" "}
          <h3>
            {" "}
            <button className="faq-q" type="button" aria-expanded="false">
              {"Što trebate od nas? "}
              <span className="mark" aria-hidden="true">
                +
              </span>
            </button>{" "}
          </h3>{" "}
          <div className="faq-a">
            <div>
              <p className="t-body">
                Činjenice o poslu, fotografije, materijal za video ako ga imate, logo i boje ako ih imate, pristup
                domeni, odabir drugog jezika i osobu koja na pitanja odgovara unutar dva radna dana.
              </p>
            </div>
          </div>{" "}
        </article>{" "}
        <article className="tile faq-item is-tint" data-reveal="2">
          {" "}
          <h3>
            {" "}
            <button className="faq-q" type="button" aria-expanded="false">
              {"Čija su stranica i domena? "}
              <span className="mark" aria-hidden="true">
                +
              </span>
            </button>{" "}
          </h3>{" "}
          <div className="faq-a">
            <div>
              <p className="t-body">Stranica i domena ostaju vaše. To vrijedi i za sadržaj.</p>
            </div>
          </div>{" "}
        </article>{" "}
        <article className="tile faq-item is-ink" data-reveal="3">
          {" "}
          <h3>
            {" "}
            <button className="faq-q" type="button" aria-expanded="false">
              {"Tko snima video? "}
              <span className="mark" aria-hidden="true">
                +
              </span>
            </button>{" "}
          </h3>{" "}
          <div className="faq-a">
            <div>
              <p className="t-body">
                Video radimo od vašeg materijala, uz AI. Ako treba snimanje na terenu, dođe Juraj. Snimanje je dodatak i
                nije dio usluge koja pokriva samo stranicu. Ako nema dolaska, cijeli put radimo od materijala koji
                pošaljete.
              </p>
            </div>
          </div>{" "}
        </article>{" "}
        <article className="tile faq-item is-line" data-reveal="4">
          {" "}
          <h3>
            {" "}
            <button className="faq-q" type="button" aria-expanded="false">
              {"Na kojim jezicima radite? "}
              <span className="mark" aria-hidden="true">
                +
              </span>
            </button>{" "}
          </h3>{" "}
          <div className="faq-a">
            <div>
              <p className="t-body">
                Hrvatski je prvi. Uz njega pišemo još jedan jezik, iznova, s istim činjenicama. Na cijelom putu, ovisno
                o poslu, može biti i drugi dodatni jezik. Daljnji jezik dogovaramo posebno.
              </p>
            </div>
          </div>{" "}
        </article>{" "}
        <article className="tile faq-item is-tint" data-reveal="5">
          {" "}
          <h3>
            {" "}
            <button className="faq-q" type="button" aria-expanded="false">
              {"Što je nakon objave? "}
              <span className="mark" aria-hidden="true">
                +
              </span>
            </button>{" "}
          </h3>{" "}
          <div className="faq-a">
            <div>
              <p className="t-body">
                Ako želite, nakon objave možemo nastaviti s Mjesečnom brigom: ažuriranja na stranici, manje izmjene i
                manji popravci. Nove stranice, novi video i nove oglasne kampanje nisu u tome. Obnove hostinga i domene
                ostaju na vama. Otkaz je uz 30 dana najave.
              </p>
            </div>
          </div>{" "}
        </article>{" "}
        <article className="tile faq-item is-ink2" data-reveal="6">
          {" "}
          <h3>
            {" "}
            <button className="faq-q" type="button" aria-expanded="false">
              {"Obećavate li broj upita? "}
              <span className="mark" aria-hidden="true">
                +
              </span>
            </button>{" "}
          </h3>{" "}
          <div className="faq-a">
            <div>
              <p className="t-body">Ne obećavamo brojke.</p>
            </div>
          </div>{" "}
        </article>{" "}
        <article className="tile faq-item" data-reveal="7">
          {" "}
          <h3>
            {" "}
            <button className="faq-q" type="button" aria-expanded="false">
              {'Što se dogodi nakon "Javite se"? '}
              <span className="mark" aria-hidden="true">
                +
              </span>
            </button>{" "}
          </h3>{" "}
          <div className="faq-a">
            <div>
              <p className="t-body">
                Upit nam stigne obrascem. Odgovaramo e-mailom. Podatke koristimo samo da vam odgovorimo.
              </p>
            </div>
          </div>{" "}
        </article>{" "}
      </section>{" "}
      <section className="cta-row" aria-label="Javite se">
        {" "}
        <div className="tile is-ink cta-main" data-reveal="0">
          {" "}
          <h2 className="t-h">Javite se</h2>{" "}
          <a className="btn" href="#kontakt">
            Javite se<span aria-hidden="true">→</span>
          </a>{" "}
        </div>{" "}
      </section>{" "}
      <section id="kontakt" className="cta-row" aria-labelledby="kontakt-heading">
        {" "}
        <div className="tile is-signal cta-main" data-reveal="0">
          {" "}
          <h2 id="kontakt-heading" className="t-h">
            Kontakt
          </h2>{" "}
          <p className="t-lead">Napišite što trebate. Odgovaramo e-mailom.</p>{" "}
          <form id="upit" className="upit" action="/api/kontakt" method="post" data-state="idle" noValidate>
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
            <p className="field">
              {" "}
              <label htmlFor="ime">Ime</label> <input id="ime" name="ime" type="text" autoComplete="name" required />{" "}
              <span className="err" data-for="ime" hidden />{" "}
            </p>{" "}
            <p className="field">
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
              Podatke iz obrasca (ime, e-mail i poruku) koristimo samo da odgovorimo na vaš upit, na temelju poduzimanja
              koraka na vaš zahtjev prije mogućeg ugovora. Newsletter ne šaljemo i pretplatu ovim obrascem ne sklapamo.
            </p>{" "}
            <p className="field field-consent">
              {" "}
              <label>
                {" "}
                <input id="consent" name="consent" type="checkbox" required />
                {" Pročitao/la sam "}
                <a href="/privatnost">Obavijest o privatnosti</a>
                {". "}
              </label>{" "}
              <span className="err" data-for="consent" hidden />{" "}
            </p>{" "}
            <p className="form-status" role="status" aria-live="polite" hidden />{" "}
            <button className="btn" type="submit">
              Javite se<span aria-hidden="true">→</span>
            </button>{" "}
          </form>{" "}
        </div>{" "}
      </section>
      <SiteFooter>
        <p className="credits">
          Video: „Adriatic Sea waves“ Giacomo Alessandroni, CC BY-SA 4.0, preko Wikimedia Commons.
        </p>
      </SiteFooter>
      <Script src="/assets/form.js" strategy="afterInteractive" />
    </>
  );
}
