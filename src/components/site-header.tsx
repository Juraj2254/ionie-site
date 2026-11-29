import { headerItems, isCurrent } from "@/config/nav";

/**
 * Skip link + paper header bar + full-screen phone panel, markup as in the frozen
 * design (partials/header.html). /assets/motion.js drives .nav-toggle / .nav-panel.
 * Plain <a> on purpose: every navigation is a full page load, so motion.js keeps its
 * cross-page View Transitions and each page's own CSS/JS loads exactly as designed.
 */
export function SiteHeader({ current, skipTo = "#sadrzaj" }: { current?: string; skipTo?: string }) {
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
          <img src="/logo/lockup-horizontal.svg" alt="" width="112" height="33" />
        </a>
        <nav className="site-nav" aria-label="Glavna">
          {links}
        </nav>
        <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Izbornik">
          <span />
        </button>
        <nav id="nav-panel" className="nav-panel" data-ui="" hidden>
          {links}
        </nav>
      </header>
    </>
  );
}
