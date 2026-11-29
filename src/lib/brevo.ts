import "server-only";

import type { ContactFields } from "@/lib/contact";

/**
 * Brevo transactional e-mail (free plan; Juraj 19:59: "Forma ide preko Brevo free plana").
 * One API call per enquiry: POST /v3/smtp/email, a plain-text notification to the
 * studio inbox with Reply-To set to the visitor. No Brevo contact is created
 * (data minimisation: the enquiry is only used to reply, brief §7).
 *
 * Env (server only, Preview environment on Vercel, never Production until G3):
 *   BREVO_API_KEY        Brevo API v3 key
 *   BREVO_SENDER_EMAIL   a sender verified in Brevo (Senders & IPs)
 *   CONTACT_TO_EMAIL     inbox that receives enquiries
 */

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const TIMEOUT_MS = 10_000;

interface BrevoConfig {
  readonly apiKey: string;
  readonly senderEmail: string;
  readonly toEmail: string;
}

export function readBrevoConfig(): BrevoConfig | null {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !senderEmail || !toEmail) return null;
  return { apiKey, senderEmail, toEmail };
}

export type SendResult = { readonly ok: true } | { readonly ok: false; readonly status: number };

export async function sendEnquiry(config: BrevoConfig, fields: ContactFields): Promise<SendResult> {
  const receivedAt = new Date().toISOString();
  const textContent = [
    "Novi upit s obrasca na ionie.io",
    "",
    `Ime: ${fields.ime}`,
    `E-mail: ${fields.email}`,
    `Vrijeme (UTC): ${receivedAt}`,
    "",
    "Poruka:",
    fields.poruka,
  ].join("\n");

  const response = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": config.apiKey,
    },
    body: JSON.stringify({
      sender: { email: config.senderEmail, name: "ionie.io obrazac" },
      to: [{ email: config.toEmail }],
      replyTo: { email: fields.email, name: fields.ime },
      subject: `Novi upit: ${fields.ime.slice(0, 80)}`,
      textContent,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });

  return response.ok ? { ok: true } : { ok: false, status: response.status };
}
