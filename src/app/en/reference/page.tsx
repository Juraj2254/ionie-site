import { DesignScripts } from "@/components/design-scripts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata("/reference", "en");

export default function ReferencePage() {
  return (
    <>
      <SiteHeader locale="en" current="/en/reference" ctaHref="/en/kontakt"></SiteHeader>
      <main id="sadrzaj">{" "}<section className="board" aria-labelledby="h1">{" "}<div className="lead-tile" data-reveal="0">{" "}<h1 id="h1">New clients, faster.</h1>{" "}<div>{" "}<p className="t-lead">Here are some projects we are proud of.</p>{" "}<div className="cta-pair" style={{marginTop: "20px"}}><a className="btn" href="/en/kontakt">Get in touch</a></div>{" "}</div>{" "}</div>{" "}<div className="pic-tile" data-reveal="1"><img src="/img/undraw/marketing-analysis_2u5r.svg" alt="" width="340" height="260" /></div>{" "}</section>{" "}<section className="board" aria-label="Work">{" "}<div className="sec-h" style={{display: "flex", justifyContent: "flex-end"}}>{" "}<div className="seg" role="radiogroup" aria-label="View" data-seg=".device">{" "}<span className="seg-pill" aria-hidden="true"></span>{" "}<button type="button" role="radio" aria-checked="true" data-view="desk">Desktop</button>{" "}<button type="button" role="radio" aria-checked="false" data-view="phone" tabIndex={-1}>Mobile</button>{" "}</div>{" "}</div>{" "}<article className="tile span-6" data-reveal="0" style={{padding: "0"}}>{" "}<div className="device" data-view="desk"><img className="shot-desk" src="/reference/img/pd-aktivnatura-1440.webp" alt="The pd-aktivnatura.hr website on a desktop computer" width="1440" height="786" loading="lazy" /><img className="shot-phone" src="/reference/img/pd-aktivnatura-390.webp" alt="The pd-aktivnatura.hr website on a mobile phone" width="390" height="844" loading="lazy" /></div>{" "}<div style={{padding: "20px 24px", display: "grid", gap: "8px"}}><h2 className="t-h3">pd-aktivnatura.hr</h2><a className="call-link" href="https://pd-aktivnatura.hr" target="_blank" rel="noopener">Visit website</a></div>{" "}</article>{" "}<article className="tile span-6" data-reveal="1" style={{padding: "0"}}>{" "}<div className="device" data-view="desk"><img className="shot-desk" src="/reference/img/odvis-1440.webp" alt="The odvis.hr website on a desktop computer" width="1440" height="786" loading="lazy" /><img className="shot-phone" src="/reference/img/odvis-390.webp" alt="The odvis.hr website on a mobile phone" width="390" height="844" loading="lazy" /></div>{" "}<div style={{padding: "20px 24px", display: "grid", gap: "8px"}}><h2 className="t-h3">Odvjetnički ured Vešligaj i Sliepčević</h2><p className="t-small">odvis.hr</p><a className="call-link" href="https://odvis.hr" target="_blank" rel="noopener">Visit website</a></div>{" "}</article>{" "}</section>{" "}</main>
      <SiteFooter locale="en"></SiteFooter>
      <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
    </>
  );
}
