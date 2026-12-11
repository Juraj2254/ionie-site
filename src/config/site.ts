/** One place for the site's links. The header, the footer and every page read from here. */
export const SITE_ORIGIN = "https://ionie.io";
export const EMAIL = "hello@ionie.io";

/** "Book a call" opens the booking calendar in a new tab. It is the main action on every page. */
export const CALL_HREF =
  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0bOLX9-xNDksIPPivsiBHHePS2-7O6pzItIoU0MAQv-BAraxUrUGTqOYjzWT_YrKpwVCWOaEnr";
/** "Get in touch" goes to the form. */
export const CONTACT_HREF = "/contact";

export type Route = "/" | "/work" | "/services" | "/contact" | "/privacy";

export const NAV: readonly { label: string; href: Route }[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];
