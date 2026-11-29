import { z } from "zod";

/**
 * Contact form contract, shared by the client form and POST /api/kontakt.
 * Messages: functional Croatian, formal "vi". Final wording comes from the
 * copy deck (Brand Guardian check) and replaces these strings.
 */
export const contactFieldsSchema = z.object({
  ime: z.string().trim().min(1, "Upišite ime.").max(120, "Ime je predugo."),
  email: z
    .string()
    .trim()
    .min(1, "Upišite e-mail adresu.")
    .max(254, "E-mail adresa je preduga.")
    .pipe(z.email("Upišite ispravnu e-mail adresu.")),
  poruka: z.string().trim().min(1, "Upišite poruku.").max(5000, "Poruka je preduga (najviše 5000 znakova)."),
  privola: z.literal(true, "Potvrdite da ste pročitali obavijest o privatnosti."),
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
