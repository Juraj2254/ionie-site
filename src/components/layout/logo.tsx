import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  /** `default` = ink lockup for paper/white grounds, `inverse` = for ink grounds. */
  readonly tone?: "default" | "inverse";
  readonly className?: string;
}

/** Logo masters are copied unchanged from 05-book/logo (never redrawn). */
export function Logo({ tone = "default", className }: LogoProps) {
  const src =
    tone === "inverse" ? "/brand/lockup-horizontal-inverse.svg" : "/brand/lockup-horizontal.svg";
  return (
    <Link href="/" className={cn("inline-flex min-h-11 items-center", className)} aria-label="ionie, početna stranica">
      <Image src={src} alt="" width={996} height={296} className="h-7 w-auto" priority />
    </Link>
  );
}
