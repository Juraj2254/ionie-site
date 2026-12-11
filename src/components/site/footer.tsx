import { CALL_HREF, CONTACT_HREF, EMAIL, NAV } from "@/config/site";
import { Logo } from "@/components/site/logo";

/** The last screen of every page: the call, then the links. Pass `heading={null}` when the page already ends on its own call. */
export function SiteFooter({ heading = "Ready when your phone is." }: { heading?: string | null }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__in">
        {heading && (
          <div className="site-footer__top">
            <h2>{heading}</h2>
            <div className="site-footer__actions">
              <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
                <span className="dot dot--live" aria-hidden="true"></span>
                Book a call
              </a>
              <a className="btn btn--big btn--line" href={CONTACT_HREF}>
                Get in touch
              </a>
            </div>
          </div>
        )}
        <div className="site-footer__row">
          <a href="/" aria-label="ionie, home">
            <Logo />
          </a>
          <nav aria-label="Footer">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="/privacy">Privacy</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
