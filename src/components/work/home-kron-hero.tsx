"use client";

import { useRouter } from "next/navigation";

import Kron from "@/components/design/Kron";
import { CALENDAR_HREF } from "@/config/nav";
import type { HomeHeroData } from "@/types/case-study";

export function HomeKronHero({ data }: { data: HomeHeroData }) {
  const router = useRouter();

  const handleLink = (index: number) => {
    const href = data.linkHrefs[index];
    if (!href) return;
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(href);
    }
  };

  return (
    <section className="home-kron-wrap" aria-label={data.sectionLabel}>
      <Kron
        name={data.topLabel}
        rows={data.rows}
        links={[...data.links]}
        note={data.note}
        ground="#FF4F1F"
        ink="#0D0D0D"
        pace={1}
        play={1}
        autoplay={true}
        navLabel={data.navLabel}
        onNameClick={() => document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })}
        onLink={handleLink}
        onContact={() => document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" })}
        primaryCta={{ label: data.primaryCtaLabel, href: "#kontakt" }}
        secondaryCta={{ label: data.secondaryCtaLabel, href: CALENDAR_HREF, external: true }}
      />
    </section>
  );
}
