"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavItem, InternalHref } from "@/config/nav";

interface MobileMenuProps {
  readonly items: readonly NavItem[];
  readonly cta: { readonly label: string; readonly href: InternalHref };
}

/**
 * Phone nav (brief §3a: must hold more items than today). A Sheet with a
 * scrollable list, so 7+ entries from the config still fit (AC-29).
 * Final menu pattern is Swarm Studio's call; this is the scaffold default.
 */
export function MobileMenu({ items, cta }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="size-11 md:hidden" aria-label="Otvori izbornik">
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="overflow-y-auto bg-white pb-[env(safe-area-inset-bottom)]">
        <SheetHeader>
          <SheetTitle>Izbornik</SheetTitle>
          <SheetDescription className="sr-only">Poveznice na dijelove stranice</SheetDescription>
        </SheetHeader>
        <nav aria-label="Izbornik" className="px-s4">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex min-h-12 items-center border-b border-line text-body text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-s5 h-12 w-full">
            <Link href={cta.href} onClick={close}>
              {cta.label}
            </Link>
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
