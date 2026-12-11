import { CALL_HREF, NAV, type Route } from "@/config/site";
import { Logo } from "@/components/site/logo";

/**
 * The header on every page: logo, three links, and the call.
 * tone "paper" sits on light pages, "ink" on dark ones, "clear" floats over a full-bleed first screen.
 */
export function SiteHeader({ current, tone = "paper" }: { current?: Route; tone?: "paper" | "ink" | "clear" }) {
  const links = NAV.map((item) => (
    <a key={item.href} href={item.href} aria-current={item.href === current ? "page" : undefined}>
      {item.label}
    </a>
  ));
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="site-header" data-tone={tone}>
        <a className="site-logo" href="/" aria-label="ionie, home">
          <Logo />
        </a>
        <nav className="site-nav" aria-label="Main">
          {NAV.map((item) => (
            <a key={item.href} className="site-nav__link" href={item.href} aria-current={item.href === current ? "page" : undefined}>
              {item.label}
            </a>
          ))}
          <a className="btn" href={CALL_HREF} target="_blank" rel="noopener">
            <span className="dot dot--live" aria-hidden="true"></span>
            Book a call
          </a>
          <details className="site-menu">
            <summary aria-label="Menu">
              <span></span>
            </summary>
            <nav aria-label="Menu">{links}</nav>
          </details>
        </nav>
      </header>
    </>
  );
}
