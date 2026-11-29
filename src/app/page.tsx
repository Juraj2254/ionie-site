import { ContactForm } from "@/components/contact/contact-form";
import { Hero } from "@/components/sections/hero";
import { PlaceholderCard } from "@/components/sections/placeholder-card";
import { Section } from "@/components/sections/section";

/**
 * Landing shell: section order and ids from brief §3. Every visible string that is
 * not a fixed label from the brief is a marked placeholder until copy.md and
 * design/ arrive after G2.
 */
export default function HomePage() {
  return (
    <>
      <Hero />

      <Section id="problem" eyebrow="Problem" title="[PLACEHOLDER: naslov sekcije]">
        <PlaceholderCard>[PLACEHOLDER: tvrdnja i dokaz iz copy.md]</PlaceholderCard>
      </Section>

      <Section id="sto-radimo" eyebrow="Što radimo" tone="white" title="[PLACEHOLDER: naslov sekcije]">
        <PlaceholderCard>[PLACEHOLDER: tvrdnja i dokaz iz copy.md]</PlaceholderCard>
      </Section>

      <Section id="usluge" eyebrow="Usluge i paketi" title="[PLACEHOLDER: naslov sekcije]">
        <div className="grid gap-s5 md:grid-cols-2">
          <PlaceholderCard title="[NEED: naziv paketa, Juraj / Offer Designer]">
            [CIJENA: čeka Jurajev G4] · [ROK: čeka Jurajev G4]
          </PlaceholderCard>
          <PlaceholderCard title="[NEED: naziv paketa, Juraj / Offer Designer]">
            [CIJENA: čeka Jurajev G4] · [ROK: čeka Jurajev G4]
          </PlaceholderCard>
        </div>
      </Section>

      <Section id="video" eyebrow="Video" tone="white" title="[PLACEHOLDER: naslov sekcije]">
        <PlaceholderCard>[PLACEHOLDER: tvrdnja i dokaz iz copy.md]</PlaceholderCard>
      </Section>

      <Section id="kako-radimo" eyebrow="Kako radimo" title="[PLACEHOLDER: naslov sekcije]">
        <PlaceholderCard>[PLACEHOLDER: koraci iz copy.md, bez broja tjedana do G4]</PlaceholderCard>
      </Section>

      <Section id="reference" eyebrow="Reference" tone="white" title="[PLACEHOLDER: naslov sekcije]">
        <div className="grid gap-s5 md:grid-cols-2">
          <PlaceholderCard title="pd-aktivnatura.hr">
            [PLACEHOLDER: screenshot i opis posla, nakon Jurajevog redizajna]
          </PlaceholderCard>
          <PlaceholderCard title="odvis.hr">
            [PLACEHOLDER: screenshot i opis posla, nakon Jurajevog redizajna]
          </PlaceholderCard>
        </div>
      </Section>

      <Section id="o-studiju" eyebrow="O studiju" title="[PLACEHOLDER: naslov sekcije]">
        <div className="grid gap-s5 md:grid-cols-2">
          <PlaceholderCard>[ASK JURAJ: zašto i kada je ionie nastao]</PlaceholderCard>
          <PlaceholderCard>
            [ASK JURAJ: što smijemo reći o marketinškom radu u CROZ-u, i smije li ime na stranicu]
          </PlaceholderCard>
        </div>
      </Section>

      <Section id="pitanja" eyebrow="Pitanja" tone="white" title="[PLACEHOLDER: naslov sekcije]">
        <PlaceholderCard>[PLACEHOLDER: pitanja i odgovori iz copy.md]</PlaceholderCard>
      </Section>

      <Section id="kontakt" eyebrow="Kontakt" title="[PLACEHOLDER: naslov završnog poziva]">
        <ContactForm />
      </Section>
    </>
  );
}
