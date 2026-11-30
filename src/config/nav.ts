import type { Locale } from "@/config/seo";

/** One nav config drives the header, phone menu and footer in each locale. */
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
  { label: "Kontakt", href: "/kontakt", group: "stranice", inHeader: true },
  { label: "Privatnost", href: "/privatnost", group: "pravno", inHeader: false },
  { label: "Podaci o pružatelju", href: "/privatnost#pruzatelj", group: "pravno", inHeader: false },
] as const satisfies readonly NavItem[];

const enLabels: Record<string, string> = {
  "/usluge": "Services",
  "/reference": "Work",
  "/kontakt": "Contact",
  "/privatnost": "Privacy",
  "/privatnost#pruzatelj": "Service provider details",
};

export const enNavItems: readonly NavItem[] = navItems.map((item) => ({
  ...item,
  label: enLabels[item.href] ?? item.label,
  href: `/en${item.href}`,
}));

export const footerGroups = [
  { id: "stranice", label: "Stranice" },
  { id: "pravno", label: "Pravno" },
] as const satisfies readonly { id: FooterGroupId; label: string }[];

export const enFooterGroups = [
  { id: "stranice", label: "Pages" },
  { id: "pravno", label: "Legal" },
] as const satisfies readonly { id: FooterGroupId; label: string }[];

export const headerItems: readonly NavItem[] = navItems.filter((item) => item.inHeader);

/** Calendar booking page (secondary CTA). Shown as "Dogovorite poziv", new tab. */
export const CALENDAR_HREF =
  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0bOLX9-xNDksIPPivsiBHHePS2-7O6pzItIoU0MAQv-BAraxUrUGTqOYjzWT_YrKpwVCWOaEnr";

export function itemsInGroup(group: FooterGroupId, locale: Locale = "hr"): readonly NavItem[] {
  return (locale === "en" ? enNavItems : navItems).filter((item) => item.group === group);
}

export function navigationFor(locale: Locale) {
  return {
    headerItems: (locale === "en" ? enNavItems : navItems).filter((item) => item.inHeader),
    footerGroups: locale === "en" ? enFooterGroups : footerGroups,
  };
}

/** The header link that marks the current page (aria-current), if any. Anchors never count. */
export function isCurrent(item: NavItem, current: string | undefined): boolean {
  return current !== undefined && !item.href.includes("#") && item.href === current;
}

export function languageHref(current: string | undefined, locale: Locale): InternalHref {
  if (locale === "hr") return `/en${current && current !== "/" ? current : "/"}` as InternalHref;
  if (!current || current === "/en") return "/";
  return (current.startsWith("/en/") ? current.slice(3) : "/") as InternalHref;
}
