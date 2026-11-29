import type { Metadata } from "next";

import { PlaceholderCard } from "@/components/sections/placeholder-card";

export const metadata: Metadata = {
  title: "Obavijest o privatnosti",
  alternates: { canonical: "/privatnost" },
};

/** Shell only. Full GDPR Art. 13 text (controller, purpose, basis, recipients incl. Brevo, retention, rights, AZOP) needs the lawyer. */
export default function PrivacyPage() {
  return (
    <article className="bg-paper text-ink">
      <div className="mx-auto flex max-w-3xl flex-col gap-s6 px-gutter py-s9">
        <h1 className="t-h1">Obavijest o privatnosti</h1>
        <PlaceholderCard>[NEED: privacy text]</PlaceholderCard>
      </div>
    </article>
  );
}
