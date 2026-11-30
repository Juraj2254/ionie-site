import { DesignScripts } from "@/components/design-scripts";

import { BrandPhoto } from "@/components/brand-photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("/kontakt", "en");

export default function KontaktPage() {
  return (
    <>
      <SiteHeader locale="en" current="/en/kontakt" ctaHref="#upit"></SiteHeader>
      <main id="sadrzaj">{" "}<section className="board" aria-labelledby="h1">{" "}<div className="lead-tile" data-reveal="0">{" "}<h1 id="h1">Start with a message.</h1>{" "}<div>{" "}<p className="t-lead">The first step towards new clients is one message. We reply by email.</p>{" "}<div className="cta-pair" data-reveal="2" style={{marginTop: "16px"}}><a className="btn" href="#upit">Get in touch</a><a className="call-link" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0bOLX9-xNDksIPPivsiBHHePS2-7O6pzItIoU0MAQv-BAraxUrUGTqOYjzWT_YrKpwVCWOaEnr" target="_blank" rel="noopener">Book a call</a></div>{" "}</div>{" "}</div>{" "}<div className="pic-tile" data-reveal="1">
        <BrandPhoto name="s5-kontakt" alt="A desk with a notebook, phone, and cup." sizes="(max-width: 800px) 100vw, 800px"></BrandPhoto>
      </div>{" "}</section>{" "}<section className="board" aria-label="Enquiry form">{" "}<div className="tile span-4" data-reveal="0" style={{padding: "clamp(20px,3vw,40px)"}}>{" "}<fieldset className="picker" data-picker="#poruka">{" "}<legend>What do you need?</legend>{" "}<div className="chips" data-reveal="1">{" "}<label data-reveal="2"><input type="radio" name="treba" defaultValue="web" data-fill="We are interested in the Web package." /><span>Web</span></label>{" "}<label data-reveal="3"><input type="radio" name="treba" defaultValue="put" data-fill="We are interested in the Full package." /><span>Full package</span></label>{" "}<label data-reveal="4"><input type="radio" name="treba" defaultValue="briga" data-fill="We are interested in Monthly care." /><span>Monthly care</span></label>{" "}<label data-reveal="5"><input type="radio" name="treba" defaultValue="neznam" data-fill="We need advice." /><span>Something else</span></label>{" "}</div>{" "}</fieldset>{" "}</div>{" "}<div className="tile is-signal span-8" data-reveal="1" style={{padding: "clamp(20px,3vw,40px)"}}>{" "}<form id="upit" className="upit" action="/api/kontakt?lang=en" method="post" data-state="idle" noValidate>{" "}<p data-reveal="2" className="field"><label htmlFor="ime">Name</label><input id="ime" name="ime" type="text" autoComplete="name" required /><span className="err" data-for="ime" hidden></span></p>{" "}<p data-reveal="3" className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required /><span className="err" data-for="email" hidden></span></p>{" "}<p data-reveal="4" className="field"><label htmlFor="poruka">Message</label><textarea id="poruka" name="poruka" rows={5} required></textarea><span className="err" data-for="poruka" hidden></span></p>{" "}<p className="hp" aria-hidden="true" style={{position: "absolute", left: "-9999px"}}><label htmlFor="web">Web</label><input id="web" name="web" type="text" tabIndex={-1} autoComplete="off" /></p>{" "}<p data-reveal="5" className="notice t-body">We use your name, email and message only to respond to your enquiry and take steps at your request before a possible contract. We do not send newsletters or create subscriptions through this form.</p>{" "}<p data-reveal="6" className="field field-consent"><label><input id="consent" name="consent" type="checkbox" required />{" "}<span>{"Confirm you've read the "}<a href="/en/privatnost">Privacy notice</a>.</span></label><span className="err" data-for="consent" hidden></span></p>{" "}<p className="form-status" role="status" aria-live="polite" hidden></p>{" "}<button className="btn" type="submit">Get in touch<span aria-hidden="true">{" →"}</span></button>{" "}</form>{" "}</div>{" "}</section>{" "}</main>
      <SiteFooter locale="en"></SiteFooter>
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
      <DesignScripts src="/assets/form.js" />
    </>
  );
}
