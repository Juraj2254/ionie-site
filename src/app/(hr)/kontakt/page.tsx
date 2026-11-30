import { DesignScripts } from "@/components/design-scripts";

import { BrandPhoto } from "@/components/brand-photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("/kontakt");

export default function KontaktPage() {
  return (
    <>
      <SiteHeader current="/kontakt" ctaHref="#upit"></SiteHeader>
      <main id="sadrzaj">{" "}<section className="board" aria-labelledby="h1">{" "}<div className="lead-tile" data-reveal="0">{" "}<h1 id="h1">Počnimo s porukom.</h1>{" "}<div>{" "}<p className="t-lead">Prvi korak do novih klijenata je jedna poruka. Odgovaramo e-mailom.</p>{" "}<div className="cta-pair" data-reveal="2" style={{marginTop: "16px"}}><a className="btn" href="#upit">Javite se</a><a className="call-link" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0bOLX9-xNDksIPPivsiBHHePS2-7O6pzItIoU0MAQv-BAraxUrUGTqOYjzWT_YrKpwVCWOaEnr" target="_blank" rel="noopener">Dogovorite poziv</a></div>{" "}</div>{" "}</div>{" "}<div className="pic-tile" data-reveal="1">
        <BrandPhoto name="s5-kontakt" alt="Radni stol s bilježnicom, telefonom i šalicom." sizes="(max-width: 800px) 100vw, 800px"></BrandPhoto>
      </div>{" "}</section>{" "}<section className="board" aria-label="Obrazac">{" "}<div className="tile span-4" data-reveal="0" style={{padding: "clamp(20px,3vw,40px)"}}>{" "}<fieldset className="picker" data-picker="#poruka">{" "}<legend>Što trebate?</legend>{" "}<div className="chips" data-reveal="1">{" "}<label data-reveal="2"><input type="radio" name="treba" defaultValue="web" data-fill="Zanima nas paket Web." /><span>Web</span></label>{" "}<label data-reveal="3"><input type="radio" name="treba" defaultValue="put" data-fill="Zanima nas Cijeli put." /><span>Cijeli put</span></label>{" "}<label data-reveal="4"><input type="radio" name="treba" defaultValue="briga" data-fill="Zanima nas Mjesečna briga." /><span>Mjesečna briga</span></label>{" "}<label data-reveal="5"><input type="radio" name="treba" defaultValue="neznam" data-fill="Trebamo savjet." /><span>Nešto drugo</span></label>{" "}</div>{" "}</fieldset>{" "}</div>{" "}<div className="tile is-signal span-8" data-reveal="1" style={{padding: "clamp(20px,3vw,40px)"}}>{" "}<form id="upit" className="upit" action="/api/kontakt" method="post" data-state="idle" noValidate>{" "}<p data-reveal="2" className="field"><label htmlFor="ime">Ime</label><input id="ime" name="ime" type="text" autoComplete="name" required /><span className="err" data-for="ime" hidden></span></p>{" "}<p data-reveal="3" className="field"><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" autoComplete="email" required /><span className="err" data-for="email" hidden></span></p>{" "}<p data-reveal="4" className="field"><label htmlFor="poruka">Poruka</label><textarea id="poruka" name="poruka" rows={5} required></textarea><span className="err" data-for="poruka" hidden></span></p>{" "}<p className="hp" aria-hidden="true" style={{position: "absolute", left: "-9999px"}}><label htmlFor="web">Web</label><input id="web" name="web" type="text" tabIndex={-1} autoComplete="off" /></p>{" "}<p data-reveal="5" className="notice t-body">Podatke iz obrasca (ime, e-mail i poruku) koristimo samo da odgovorimo na vaš upit, na temelju poduzimanja koraka na vaš zahtjev prije mogućeg ugovora. Newsletter ne šaljemo i pretplatu ovim obrascem ne sklapamo.</p>{" "}<p data-reveal="6" className="field field-consent"><label><input id="consent" name="consent" type="checkbox" required />{" "}<span>{"Pročitao/la sam "}<a href="/privatnost">Obavijest o privatnosti</a>.</span></label><span className="err" data-for="consent" hidden></span></p>{" "}<p className="form-status" role="status" aria-live="polite" hidden></p>{" "}<button className="btn" type="submit">Javite se<span aria-hidden="true">{" →"}</span></button>{" "}</form>{" "}</div>{" "}</section>{" "}</main>
      <SiteFooter ></SiteFooter>
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
      <DesignScripts src="/assets/form.js" />
    </>
  );
}
