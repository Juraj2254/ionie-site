/**
 * One nav config drives header, phone menu and footer.
 * Header: Usluge, Reference, Blog, Kontakt. Privatnost only in the footer.
 */

export type FooterGroupId = "stranice" | "pravno";

/** A site-internal path (`/usluge`) or a path with an anchor (`/#kontakt`). */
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
  { label: "Blog", href: "/blog", group: "stranice", inHeader: true },
  { label: "Kontakt", href: "/kontakt", group: "stranice", inHeader: true },
  { label: "Privatnost", href: "/privatnost", group: "pravno", inHeader: false },
  { label: "Podaci o pružatelju", href: "/privatnost#pruzatelj", group: "pravno", inHeader: false },
] as const satisfies readonly NavItem[];

export const footerGroups = [
  { id: "stranice", label: "Stranice" },
  { id: "pravno", label: "Pravno" },
] as const satisfies readonly { id: FooterGroupId; label: string }[];

export const headerItems: readonly NavItem[] = navItems.filter((item) => item.inHeader);

/** Calendar booking page (secondary CTA). Shown as "Dogovorite poziv", new tab. */
export const CALENDAR_HREF =
  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0bOLX9-xNDksIPPivsiBHHePS2-7O6pzItIoU0MAQv-BAraxUrUGTqOYjzWT_YrKpwVCWOaEnr";

export function itemsInGroup(group: FooterGroupId): readonly NavItem[] {
  return navItems.filter((item) => item.group === group);
}

/** The header link that marks the current page (aria-current), if any. Anchors never count. */
export function isCurrent(item: NavItem, current: string | undefined): boolean {
  return current !== undefined && !item.href.includes("#") && item.href === current;
}
