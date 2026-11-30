import { z } from "zod";

/** Contact form contract for POST /api/kontakt, with matching client and server messages. */
const MESSAGES = {
  hr: {
    empty: "Ovo polje je obvezno.",
    email: "Unesite e-mail s @ i domenom.",
    consent: "Potvrdite da ste pročitali Obavijest o privatnosti.",
  },
  en: {
    empty: "This field is required.",
    email: "Enter an email address with @ and a domain.",
    consent: "Confirm that you have read the Privacy notice.",
  },
} as const;

export type ContactLocale = keyof typeof MESSAGES;

function fieldsSchemaFor(locale: ContactLocale) {
  const messages = MESSAGES[locale];
  return z.object({
    ime: z.string().trim().min(1, messages.empty).max(120),
    email: z.string().trim().min(1, messages.empty).max(254).pipe(z.email(messages.email)),
    poruka: z.string().trim().min(1, messages.empty).max(5000),
    privola: z.literal(true, messages.consent),
  });
}

export const contactFieldsSchema = fieldsSchemaFor("hr");

export type ContactFields = z.infer<typeof contactFieldsSchema>;

/** Spam checks: hidden honeypot + minimum fill time, checked on the server. */
export const MIN_FILL_MS = 3000;
export const HONEYPOT_FIELD = "web_stranica";

export function contactRequestSchemaFor(locale: ContactLocale) {
  return fieldsSchemaFor(locale).extend({
    [HONEYPOT_FIELD]: z.string().max(500).optional().default(""),
    /** ms since the form was rendered, measured on the client */
    elapsedMs: z.number().int().nonnegative().max(86_400_000),
  });
}

export const contactRequestSchema = contactRequestSchemaFor("hr");

export type ContactRequest = z.infer<typeof contactRequestSchema>;

export type ContactResponse =
  | { readonly ok: true }
  | {
      readonly ok: false;
      readonly error: "validation" | "not_configured" | "send_failed" | "bad_request";
      readonly fieldErrors?: Partial<Record<keyof ContactFields, string[]>>;
    };
