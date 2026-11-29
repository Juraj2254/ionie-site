/**
 * The one nav config (brief §3a, AC-28).
 * Header and footer both read this list; adding one entry adds the link to the
 * footer group it names and, when `inHeader` is true, to the header and the
 * mobile menu on every page. No component edits needed.
 *
 * This build links only to what resolves: landing anchors and /privatnost.
 * Later phases swap `/#usluge` etc. for subpage URLs (/usluge, /reference ...)
 * without touching the components. Do not add /usluge, /reference,
 * /o-studiju or /kontakt before those pages exist (AC-32).
 */

export type FooterGroupId = "studio" | "usluge" | "pravno";

/** Landing anchor (`/#id`) or a site-internal path (`/privatnost`). */
export type InternalHref = `/#${string}` | `/${string}`;

export interface NavItem {
  readonly label: string;
  readonly href: InternalHref;
  readonly group: FooterGroupId;
  readonly inHeader: boolean;
}

export const navItems = [
  { label: "Usluge", href: "/#usluge", group: "usluge", inHeader: true },
  { label: "Kako radimo", href: "/#kako-radimo", group: "usluge", inHeader: true },
  { label: "Reference", href: "/#reference", group: "studio", inHeader: true },
  { label: "Kontakt", href: "/#kontakt", group: "studio", inHeader: true },
  { label: "Privatnost", href: "/privatnost", group: "pravno", inHeader: false },
] as const satisfies readonly NavItem[];

export const footerGroups = [
  { id: "studio", title: "Studio" },
  { id: "usluge", title: "Usluge" },
  { id: "pravno", title: "Pravno" },
] as const satisfies readonly { id: FooterGroupId; title: string }[];

/** The one conversion action (brief §3): every CTA says "Javite se" and goes to the form. */
export const primaryCta = { label: "Javite se", href: "/#kontakt" } as const satisfies {
  label: string;
  href: InternalHref;
};

export const headerItems: readonly NavItem[] = navItems.filter((item) => item.inHeader);

export function itemsInGroup(group: FooterGroupId): readonly NavItem[] {
  return navItems.filter((item) => item.group === group);
}
