import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PlaceholderCardProps {
  readonly title?: ReactNode;
  readonly children: ReactNode;
  readonly className?: string;
}

/** Visible placeholder, never an empty box (brief §8). Replaced when copy.md / design/ arrive. */
export function PlaceholderCard({ title, children, className }: PlaceholderCardProps) {
  return (
    <div
      data-placeholder=""
      className={cn(
        "flex flex-col gap-s2 rounded-lg border-2 border-dashed border-steel bg-white p-s5 text-ink",
        className,
      )}
    >
      {title ? <h3 className="t-label">{title}</h3> : null}
      <p className="text-steel">{children}</p>
    </div>
  );
}
