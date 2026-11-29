/**
 * The one nav config (brief §3a, AC-28).
 * Header (bar + full-screen phone panel) and footer both read this list.
 * Adding one entry adds the link everywhere it belongs; no component edits.
 *
 * Order and labels follow the frozen design (owner-2 @ 2889dbf, SHARED.md):
 * Usluge, Reference, Kako radimo, Kontakt in the header; Privatnost only in the footer.
 */

export type FooterGroupId = "stranice" | "pravno";

/** A site-internal path (`/usluge`) or a path with an anchor (`/#kako`). */
export type InternalHref = `/${string}`;

export interface NavItem {
  readonly label: string;
  readonly href: InternalHref;
  readonly group: FooterGroupId;
  readonly inHeader: boolean;
}

export const navItems = [
  { label: "Usluge", href: "/usluge", group: "stranice", inHeader: true },
  { label: "Reference", href: "/reference", group: "stranice", inHeader: true },
  { label: "Kako radimo", href: "/#kako", group: "stranice", inHeader: true },
  { label: "Kontakt", href: "/kontakt", group: "stranice", inHeader: true },
  { label: "Privatnost", href: "/privatnost", group: "pravno", inHeader: false },
  { label: "Podaci o pružatelju", href: "/privatnost#pruzatelj", group: "pravno", inHeader: false },
] as const satisfies readonly NavItem[];

/** Footer columns, in order. `label` is the column's aria-label (no visible heading in the design). */
export const footerGroups = [
  { id: "stranice", label: "Stranice" },
  { id: "pravno", label: "Pravno" },
] as const satisfies readonly { id: FooterGroupId; label: string }[];

export const headerItems: readonly NavItem[] = navItems.filter((item) => item.inHeader);

export function itemsInGroup(group: FooterGroupId): readonly NavItem[] {
  return navItems.filter((item) => item.group === group);
}

/** The header link that marks the current page (aria-current), if any. Anchors never count. */
export function isCurrent(item: NavItem, current: string | undefined): boolean {
  return current !== undefined && !item.href.includes("#") && item.href === current;
}
