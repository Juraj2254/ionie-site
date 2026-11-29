// Ported from the frozen design: owner-2 @ 2889dbf, usluge/index.html. Strings verbatim; see build-notes.md.
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";
import "@/styles/design/usluge.css";

export const metadata = pageMetadata("/usluge");

export default function UslugePage() {
  return (
    <>
      <SiteHeader current="/usluge" />
      <main id="sadrzaj">
        {" "}
        <section className="board u-hero" aria-labelledby="u-title">
          {" "}
          <div className="tile is-paper u-hero-main" data-reveal="0">
            {" "}
            <h1 id="u-title" className="t-display u-display">
              Usluge
            </h1>{" "}
            <p className="t-lead u-lead">
              Radimo stranicu, ili cijeli put do upita: stranicu, video, mreže, oglase i prihvat upita.
            </p>{" "}
            <p className="t-body">Cijenu dobivate u ponudi nakon kratkog razgovora.</p>{" "}
            <a className="btn" href="/kontakt">
              Javite se<span aria-hidden="true">→</span>
            </a>{" "}
          </div>{" "}
          <a className="tile is-ink u-price" href="#web" data-reveal="1">
            {" "}
            <span className="u-fig">
              <span className="u-od">oko</span>
              {" 3\u00a0tjedna"}
            </span>{" "}
            <span className="t-h3 u-price-name">
              {"Web, samo stranica "}
              <span aria-hidden="true">↓</span>
            </span>{" "}
          </a>{" "}
          <a className="tile is-signal u-price" href="#cijeli-put" data-reveal="2">
            {" "}
            <span className="u-fig">{"6\u00a0tjedana"}</span>{" "}
            <span className="t-h3 u-price-name">
              {"Cijeli put do upita "}
              <span aria-hidden="true">↓</span>
            </span>{" "}
          </a>{" "}
        </section>{" "}
        <section className="board u-own" aria-labelledby="own-h">
          {" "}
          <div className="tile is-ink u-own-tile" data-reveal="0">
            {" "}
            <h2 id="own-h" className="t-h u-own-h">
              Stranica i domena ostaju vaše.
            </h2>{" "}
            <p className="t-lead u-own-line">
              To vrijedi i za sadržaj. Domenu i hosting postavljamo mi, a obnove ostaju na vama.
            </p>{" "}
          </div>{" "}
        </section>{" "}
        <section className="board u-tiers" aria-labelledby="paketi-h">
          {" "}
          <h2 id="paketi-h" className="t-h u-tiers-h" data-reveal="0">
            Dva paketa
          </h2>{" "}
          <div className="compare">
            {" "}
            <article id="web" className="tile u-tier" aria-labelledby="web-h" data-reveal="1">
              {" "}
              <h3 id="web-h" className="t-h u-tier-name">
                Web
              </h3>{" "}
              <p className="t-lead">Samo stranica, gotova za oko 3 tjedna od dana kad su materijali potpuni.</p>{" "}
              <p className="t-body offer">
                Cijenu dobivate u ponudi nakon kratkog razgovora.{" "}
                <a href="/kontakt">
                  Javite se<span aria-hidden="true">→</span>
                </a>
              </p>{" "}
              <ul className="u-list t-body">
                {" "}
                <li>
                  Stranica prilagođena telefonu: jedna duža stranica ili kratki niz (o poslu, ponuda, kontakt).
                </li>{" "}
                <li>Obrazac za upit, kratka potvrda osobi koja je pisala i obavijest vama.</li>{" "}
                <li>Hrvatski i još jedan jezik, napisan iznova, s istim činjenicama.</li>{" "}
                <li>Vaše fotografije poredane na stranici, i kratki isječak ako ga već imate.</li>{" "}
                <li>Postavimo domenu, hosting i jednostavnu oznaku za analitiku. Obnove ostaju na vama.</li>{" "}
                <li>Jedan smjer dizajna i dva kruga izmjena.</li>{" "}
                <li>Kratka kontrolna lista pred objavu: DNS, provjera obrasca, provjera na telefonu.</li>{" "}
              </ul>{" "}
              <p className="t-body u-out">
                Web ne uključuje video rađen uz AI. Nisu uključeni ni objave na mrežama, postavljanje oglasa, snimanje
                na terenu ni treći jezik.
              </p>{" "}
            </article>{" "}
            <article
              id="cijeli-put"
              className="tile is-signal u-tier u-tier-hot"
              aria-labelledby="put-h"
              data-reveal="2"
            >
              {" "}
              <h3 id="put-h" className="t-h u-tier-name">
                Cijeli put
              </h3>{" "}
              <p className="t-lead">
                Stranica, video, mreže, oglasi i prihvat upita, za 6 tjedana od potpunih materijala.
              </p>{" "}
              <p className="t-body offer">
                Cijenu dobivate u ponudi nakon kratkog razgovora.{" "}
                <a href="/kontakt">
                  Javite se<span aria-hidden="true">→</span>
                </a>
              </p>{" "}
              <dl className="u-parts t-body">
                {" "}
                <div>
                  <dt>Stranica</dt>
                  <dd>Sve iz Weba, uz 30 dana ispravaka nakon objave.</dd>
                </div>{" "}
                <div>
                  <dt>Video uz AI</dt>
                  <dd>Oko 45 do 90 sekundi od vašeg materijala, s izrezima za stranicu, mreže i oglase.</dd>
                </div>{" "}
                <div>
                  <dt>Mreže</dt>
                  <dd>Do šest objava ili kratkih isječaka i sređivanje do dva profila.</dd>
                </div>{" "}
                <div>
                  <dt>Oglasi</dt>
                  <dd>Jedno postavljanje oglasa na Googleu ili Meti. Trošak oglasa snosite vi.</dd>
                </div>{" "}
                <div>
                  <dt>Prihvat upita</dt>
                  <dd>Obrazac, kratki automatski odgovor i jedan predložak za ponovni kontakt.</dd>
                </div>{" "}
                <div>
                  <dt>Jezici</dt>
                  <dd>Hrvatski i još jedan jezik, napisan iznova, s istim činjenicama.</dd>
                </div>{" "}
              </dl>{" "}
            </article>{" "}
          </div>{" "}
        </section>{" "}
        <section id="primjeri" className="board u-work" aria-labelledby="primjeri-h">
          {" "}
          <div className="tile is-paper u-work-head" data-reveal="0">
            {" "}
            <h2 id="primjeri-h" className="t-h">
              Izrađene stranice
            </h2>{" "}
            <p className="t-body">
              {"pd-aktivnatura.hr i odvis.hr, na računalu i na telefonu. Više u "}
              <a href="/reference">Referencama</a>.
            </p>{" "}
          </div>{" "}
          <figure className="tile is-photo u-shot u-shot-d" data-reveal="1">
            <img
              src="/reference/img/pd-aktivnatura-1440.webp"
              alt="Naslovnica pd-aktivnatura.hr na računalu: planinski vrhovi pod oblacima i naslov Otkrij prirodu s nama."
              width="1440"
              height="900"
              loading="lazy"
            />
            <figcaption className="u-cap">
              <span>pd-aktivnatura.hr</span>
              <span>računalo</span>
            </figcaption>
          </figure>{" "}
          <figure className="tile is-photo u-shot u-shot-p" data-reveal="2">
            <img
              src="/reference/img/pd-aktivnatura-390.webp"
              alt="Naslovnica pd-aktivnatura.hr na telefonu."
              width="390"
              height="844"
              loading="lazy"
            />
            <figcaption className="u-cap">
              <span>pd-aktivnatura.hr</span>
              <span>telefon</span>
            </figcaption>
          </figure>{" "}
          <figure className="tile is-photo u-shot u-shot-d" data-reveal="3">
            <img
              src="/reference/img/odvis-1440.webp"
              alt="Naslovnica odvis.hr na računalu: tamna fotografija oštrih bridova zgrade i veliki bijeli naslov."
              width="1440"
              height="900"
              loading="lazy"
            />
            <figcaption className="u-cap">
              <span>odvis.hr</span>
              <span>računalo</span>
            </figcaption>
          </figure>{" "}
          <figure className="tile is-photo u-shot u-shot-p" data-reveal="4">
            <img
              src="/reference/img/odvis-390.webp"
              alt="Naslovnica odvis.hr na telefonu."
              width="390"
              height="844"
              loading="lazy"
            />
            <figcaption className="u-cap">
              <span>odvis.hr</span>
              <span>telefon</span>
            </figcaption>
          </figure>{" "}
        </section>{" "}
        <section id="dodaci" className="board u-add" aria-labelledby="dodaci-h">
          {" "}
          <h2 id="dodaci-h" className="t-h u-add-h" data-reveal="0">
            Dodaci
          </h2>{" "}
          <article className="tile is-tint u-care" aria-labelledby="care-h" data-reveal="1">
            {" "}
            <h3 id="care-h" className="t-h3">
              Mjesečna briga
            </h3>{" "}
            <ul className="u-list t-body">
              {" "}
              <li>
                Do 2 sata ili do 4 manja zahtjeva mjesečno, što prije nastupi. Ne prenosi se u sljedeći mjesec.
              </li>{" "}
              <li>
                Ažuriranje sadržaja, cijene ako su javne, ponude koje ste već napisali, manje izmjene teksta ili
                fotografija, manji popravak.
              </li>{" "}
              <li>Nove stranice, novi video i nove oglasne kampanje nisu uključeni.</li>{" "}
              <li>Otkaz s obje strane uz 30 dana najave.</li>{" "}
            </ul>{" "}
            <p className="t-body offer offer-end">
              Cijenu dobivate u ponudi nakon kratkog razgovora.{" "}
              <a href="/kontakt">
                Javite se<span aria-hidden="true">→</span>
              </a>
            </p>
          </article>{" "}
          <article className="tile is-line u-shoot" aria-labelledby="shoot-h" data-reveal="2">
            {" "}
            <h3 id="shoot-h" className="t-h3">
              Snimanje na terenu
            </h3>{" "}
            <ul className="u-list t-body">
              {" "}
              <li>Do 4 sata na terenu, za dodatni materijal za video u cijelom putu.</li> <li>Nije dio Weba.</li>{" "}
              <li>Put i vrijeme izvan Zagreba dogovaramo, s cijenom, prije dolaska.</li>{" "}
              <li>Ako nema dolaska, video radimo od materijala koji pošaljete.</li>{" "}
            </ul>{" "}
            <p className="t-body offer offer-end">
              Cijenu dobivate u ponudi nakon kratkog razgovora.{" "}
              <a href="/kontakt">
                Javite se<span aria-hidden="true">→</span>
              </a>
            </p>
          </article>{" "}
        </section>{" "}
        <section id="proces" className="board u-steps" aria-labelledby="proces-h">
          {" "}
          <div className="tile u-steps-head" data-reveal="0">
            {" "}
            <h2 id="proces-h" className="t-h">
              Kako teče posao
            </h2>{" "}
            <p className="t-body">
              Rok počinje kad su materijali potpuni. Ako kasne, rok se pomiče za isto toliko radnih dana.
            </p>{" "}
          </div>{" "}
          <ol className="u-step-list">
            {" "}
            <li className="tile is-ink u-step" data-reveal="1">
              <h3 className="t-h3">Materijali</h3>
              <p className="t-body">
                Činjenice o poslu, fotografije, logo i boje ako ih imate, pristup domeni i odabir drugog jezika.
              </p>
            </li>{" "}
            <li className="tile is-ink2 u-step" data-reveal="2">
              <h3 className="t-h3">Struktura i dizajn</h3>
              <p className="t-body">Složimo strukturu i prvi dizajn. Na Webu je to prvi tjedan.</p>
            </li>{" "}
            <li className="tile is-ink u-step" data-reveal="3">
              <h3 className="t-h3">Izrada i jezici</h3>
              <p className="t-body">Stranica, obrazac i drugi jezik. Na cijelom putu i video, mreže i oglasi.</p>
            </li>{" "}
            <li className="tile is-ink2 u-step" data-reveal="4">
              <h3 className="t-h3">Izmjene i objava</h3>
              <p className="t-body">Dva kruga izmjena, kontrolna lista i objava.</p>
            </li>{" "}
          </ol>{" "}
        </section>{" "}
        <section id="pitanja" className="board u-faq" aria-labelledby="pitanja-h">
          {" "}
          <h2 id="pitanja-h" className="t-h u-faq-h" data-reveal="0">
            Pitanja
          </h2>{" "}
          <div className="u-faq-list">
            {" "}
            <div className="tile is-ink faq-item" data-reveal="1">
              <button className="faq-q t-h3" type="button" aria-expanded="false">
                Što trebate od nas?<span aria-hidden="true">+</span>
              </button>
              <div className="faq-a">
                <div>
                  <p className="t-body">
                    Činjenice o poslu, fotografije, materijal za video ako ga imate, logo i boje ako ih imate, pristup
                    domeni, odabir drugog jezika i osobu koja odgovara na pitanja unutar dva radna dana.
                  </p>
                </div>
              </div>
            </div>{" "}
            <div className="tile is-ink faq-item" data-reveal="2">
              <button className="faq-q t-h3" type="button" aria-expanded="false">
                Mogu li s Weba prijeći na cijeli put?<span aria-hidden="true">+</span>
              </button>
              <div className="faq-a">
                <div>
                  <p className="t-body">
                    Možete. Ako prijeđete unutar 6 mjeseci od objave, iznos koji ste platili za Web uračunava se u
                    cijenu cijelog puta koja je vrijedila kad ste kupili Web. Postojeću stranicu nadograđujemo, ne
                    radimo je ispočetka.
                  </p>
                </div>
              </div>
            </div>{" "}
            <div className="tile is-ink faq-item" data-reveal="3">
              <button className="faq-q t-h3" type="button" aria-expanded="false">
                Tko plaća oglase?<span aria-hidden="true">+</span>
              </button>
              <div className="faq-a">
                <div>
                  <p className="t-body">
                    Na cijelom putu postavljamo jedne oglase, na Googleu ili Meti. Trošak oglasa snosite vi. Stalno
                    vođenje oglasa nije uključeno.
                  </p>
                </div>
              </div>
            </div>{" "}
            <div className="tile is-ink faq-item" data-reveal="4">
              <button className="faq-q t-h3" type="button" aria-expanded="false">
                Tko snima video?<span aria-hidden="true">+</span>
              </button>
              <div className="faq-a">
                <div>
                  <p className="t-body">
                    Video radimo uz AI od materijala koji pošaljete. Ako treba više materijala, možete dodati snimanje
                    na terenu.
                  </p>
                </div>
              </div>
            </div>{" "}
            <div className="tile is-ink faq-item" data-reveal="5">
              <button className="faq-q t-h3" type="button" aria-expanded="false">
                Što je nakon objave?<span aria-hidden="true">+</span>
              </button>
              <div className="faq-a">
                <div>
                  <p className="t-body">
                    Na cijelom putu 30 dana ispravljamo greške nakon objave. Ako želite, nastavljamo s Mjesečnom brigom.
                    Obnove hostinga i domene ostaju na vama.
                  </p>
                </div>
              </div>
            </div>{" "}
            <div className="tile is-ink faq-item" data-reveal="6">
              <button className="faq-q t-h3" type="button" aria-expanded="false">
                Obećavate li broj upita?<span aria-hidden="true">+</span>
              </button>
              <div className="faq-a">
                <div>
                  <p className="t-body">Ne. Ne obećavamo brojke.</p>
                </div>
              </div>
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="cta-row" aria-labelledby="close-h">
          {" "}
          <div className="tile is-signal cta-main" data-reveal="0">
            {" "}
            <h2 id="close-h" className="t-display u-display">
              Javite se
            </h2>{" "}
            <p className="t-lead">Napišite što trebate. Odgovaramo e-mailom.</p>{" "}
            <a className="btn" href="/kontakt">
              Javite se<span aria-hidden="true">→</span>
            </a>{" "}
          </div>{" "}
        </section>{" "}
      </main>
      <SiteFooter />
    </>
  );
}
