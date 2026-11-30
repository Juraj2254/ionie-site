import type { ReactNode } from "react";

import { itemsInGroup, navigationFor } from "@/config/nav";
import type { Locale } from "@/config/seo";

export function SiteFooter({ children, locale = "hr" }: { children?: ReactNode; locale?: Locale }) {
  return (
    <footer className="site-footer board">
      <div className="mark-row">
        <img src="/logo/lockup-horizontal.svg" alt="ionie" width={320} height={94} />
      </div>
      {navigationFor(locale).footerGroups.map((group) => (
        <nav key={group.id} className="foot-col" aria-label={group.label}>
          {itemsInGroup(group.id, locale).map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      ))}
      {children}
    </footer>
  );
}
