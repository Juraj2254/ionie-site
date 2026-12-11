import "@/components/contact/NotFound.css";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { Ring } from "@/components/site/logo";
import { CALL_HREF } from "@/config/site";

export default function NotFound() {
  return (
    <>
      <SiteHeader tone="ink" />
      <main id="content" className="nf4-stage">
        <div className="wrap nf4-inner">
          <h1 className="nf4-code" aria-label="404">
            <span aria-hidden="true">4</span>
            <Ring className="nf4-ring" />
            <span aria-hidden="true">4</span>
          </h1>
          <p className="nf4-line">
            No page lives at this address. The call button still works.
          </p>
          <div className="nf4-actions">
            <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
              <span className="dot dot--live" aria-hidden="true" />
              Book a call
            </a>
            <a className="btn btn--big btn--line" href="/">
              Go home
            </a>
          </div>
        </div>
      </main>
      <SiteFooter heading={null} />
    </>
  );
}
