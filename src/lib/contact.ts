import { z } from "zod";

/**
 * Contact form contract for POST /api/kontakt.
 * The visible messages live in /assets/form.js (frozen design, verbatim); the server
 * reuses the same strings so a 400 never says something the design does not.
 */
const MSG = {
  empty: "Ovo polje je obvezno.",
  email: "Unesite e-mail s @ i domenom.",
  consent: "Potvrdite da ste pročitali Obavijest o privatnosti.",
} as const;
export const contactFieldsSchema = z.object({
  ime: z.string().trim().min(1, MSG.empty).max(120),
  email: z.string().trim().min(1, MSG.empty).max(254).pipe(z.email(MSG.email)),
  poruka: z.string().trim().min(1, MSG.empty).max(5000),
  privola: z.literal(true, MSG.consent),
});

export type ContactFields = z.infer<typeof contactFieldsSchema>;

/** Spam checks (brief §7): hidden honeypot + minimum fill time, checked on the server. */
export const MIN_FILL_MS = 3000;
export const HONEYPOT_FIELD = "web_stranica";

export const contactRequestSchema = contactFieldsSchema.extend({
  [HONEYPOT_FIELD]: z.string().max(500).optional().default(""),
  /** ms since the form was rendered, measured on the client */
  elapsedMs: z.number().int().nonnegative().max(86_400_000),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

export type ContactResponse =
  | { readonly ok: true }
  | {
      readonly ok: false;
      readonly error: "validation" | "not_configured" | "send_failed" | "bad_request";
      readonly fieldErrors?: Partial<Record<keyof ContactFields, string[]>>;
    };
