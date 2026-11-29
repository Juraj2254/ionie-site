import Link from "next/link";

import { Button } from "@/components/ui/button";
import { headerItems, primaryCta } from "@/config/nav";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-s4 px-gutter">
        <Logo />
        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-s5">
            {headerItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center whitespace-nowrap text-label font-medium text-ink underline-offset-4 hover:underline focus-visible:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-s2">
          <Button asChild className="hidden h-10 px-s4 lg:inline-flex">
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
          <MobileMenu items={headerItems} cta={primaryCta} />
        </div>
      </div>
    </header>
  );
}
