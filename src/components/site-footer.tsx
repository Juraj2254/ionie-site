import type { ReactNode } from "react";

import { footerGroups, itemsInGroup } from "@/config/nav";

/** Footer as in the frozen design (partials/footer.html); columns come from nav.ts. */
export function SiteFooter({ children }: { children?: ReactNode }) {
  return (
    <footer className="site-footer board">
      <div className="mark-row">
        <img src="/logo/lockup-horizontal.svg" alt="ionie" width="320" height="94" />
      </div>
      {footerGroups.map((group) => (
        <nav key={group.id} className="foot-col" aria-label={group.label}>
          {itemsInGroup(group.id).map((item) => (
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
