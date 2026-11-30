import { headerItems, isCurrent } from "@/config/nav";

/**
 * Sticky header with the primary CTA on every screen (C2).
 * /assets/motion.js drives .nav-toggle / .nav-panel.
 */
export function SiteHeader({
  current,
  skipTo = "#sadrzaj",
  ctaHref = "/kontakt",
}: {
  current?: string;
  skipTo?: string;
  ctaHref?: string;
}) {
  const links = headerItems.map((item) => (
    <a key={item.href} href={item.href} aria-current={isCurrent(item, current) ? "page" : undefined}>
      {item.label}
    </a>
  ));
  return (
    <>
      <a className="skip" href={skipTo}>
        Preskoči na sadržaj
      </a>
      <header className="site-header">
        <a className="site-logo" href="/" aria-label="ionie, početna">
          <img src="/logo/lockup-horizontal.svg" alt="" width={112} height={33} />
        </a>
        <div className="head-right">
          <nav className="site-nav" aria-label="Glavna">
            {links}
          </nav>
          <a className="btn site-cta" href={ctaHref}>
            Javite se
          </a>
          <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Izbornik">
            <span ></span>
          </button>
        </div>
        <nav id="nav-panel" className="nav-panel" data-ui="" hidden aria-label="Izbornik">
          {links}
        </nav>
      </header>
    </>
  );
}
