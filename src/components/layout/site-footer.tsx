import Link from "next/link";

import { footerGroups, itemsInGroup } from "@/config/nav";
import { Logo } from "@/components/layout/logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink pb-[env(safe-area-inset-bottom)] text-paper">
      <div className="mx-auto grid max-w-7xl gap-s7 px-gutter py-s8 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <Logo tone="inverse" />
        {footerGroups.map((group) => {
          const links = itemsInGroup(group.id);
          if (links.length === 0) return null;
          return (
            <nav key={group.id} aria-label={group.title}>
              <h2 className="t-label text-ash">{group.title}</h2>
              <ul className="mt-s2 flex flex-col">
                {links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="inline-flex min-h-11 items-center text-paper underline-offset-4 hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          );
        })}
      </div>
      <div className="mx-auto max-w-7xl border-t border-ink-2 px-gutter py-s5">
        <p className="text-small text-ash">[NEED: pravni podaci u podnožju, vidi needs.md]</p>
      </div>
    </footer>
  );
}
