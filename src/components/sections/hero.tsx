import Link from "next/link";

import { Button } from "@/components/ui/button";
import { primaryCta } from "@/config/nav";

/**
 * Hero shell. The kron layout (IonieC.tsx) and the fixed strings from brief §3.1
 * are ported from design/ + copy.md after G2. No reference row here (brief §4).
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-naslov" className="bg-signal text-ink">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-center gap-s6 px-gutter py-s8">
        <h1 id="hero-naslov" className="t-h1 max-w-[18ch] text-balance">
          [PLACEHOLDER: naslov H1 iz copy.md]
        </h1>
        <p className="t-body max-w-prose">[PLACEHOLDER: podnaslov i linija brzine iz copy.md]</p>
        <div>
          <Button asChild variant="secondary" className="h-12 px-s6 text-base">
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
