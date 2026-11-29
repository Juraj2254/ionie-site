import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { InternalHref } from "@/config/nav";

interface SectionProps {
  readonly id: string;
  /** Visible h2. In the scaffold this is a clearly marked placeholder. */
  readonly title: ReactNode;
  /** Small tape label naming the brief section, for orientation while porting. */
  readonly eyebrow?: string;
  /**
   * Slot for the "više" link to the section's future subpage (brief §3a).
   * Leave undefined in this build: no dead links (AC-32).
   */
  readonly more?: { readonly label: string; readonly href: InternalHref };
  readonly tone?: "paper" | "white" | "ink";
  readonly className?: string;
  readonly children?: ReactNode;
}

const toneClass = {
  paper: "bg-paper text-ink",
  white: "bg-white text-ink",
  ink: "bg-ink text-paper",
} as const satisfies Record<NonNullable<SectionProps["tone"]>, string>;

export function Section({ id, title, eyebrow, more, tone = "paper", className, children }: SectionProps) {
  const headingId = `${id}-naslov`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn(toneClass[tone], className)}>
      <div className="mx-auto flex max-w-7xl flex-col gap-s6 px-gutter py-s9">
        <header className="flex flex-col gap-s3">
          {eyebrow ? <p className="t-tape">{eyebrow}</p> : null}
          <h2 id={headingId} className="t-h2 text-balance">
            {title}
          </h2>
        </header>
        {children}
        {more ? (
          <Link href={more.href} className="t-label underline underline-offset-4">
            {more.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
