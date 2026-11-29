import { NextResponse } from "next/server";
import { z } from "zod";

import { sendEnquiry, readBrevoConfig } from "@/lib/brevo";
import {
  HONEYPOT_FIELD,
  MIN_FILL_MS,
  contactRequestSchema,
  type ContactFields,
  type ContactResponse,
} from "@/lib/contact";

const MAX_BODY_BYTES = 20_000;

function reply(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return reply({ ok: false, error: "bad_request" }, 413);

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply({ ok: false, error: "bad_request" }, 400);
  }

  const parsed = contactRequestSchema.safeParse(json);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    return reply({ ok: false, error: "validation", fieldErrors }, 400);
  }

  const { [HONEYPOT_FIELD]: honeypot, elapsedMs, ...rest } = parsed.data;

  // Spam trap: drop silently, the visitor sees the normal success message (brief §8).
  if (honeypot.length > 0 || elapsedMs < MIN_FILL_MS) {
    return reply({ ok: true }, 200);
  }

  const config = readBrevoConfig();
  if (!config) {
    console.error("[kontakt] Brevo is not configured (BREVO_API_KEY / BREVO_SENDER_EMAIL / CONTACT_TO_EMAIL).");
    return reply({ ok: false, error: "not_configured" }, 503);
  }

  const fields: ContactFields = { ...rest, privola: true };
  try {
    const result = await sendEnquiry(config, fields);
    if (!result.ok) {
      console.error(`[kontakt] Brevo responded ${result.status}.`);
      return reply({ ok: false, error: "send_failed" }, 502);
    }
  } catch (error) {
    console.error("[kontakt] Brevo request failed.", error instanceof Error ? error.name : "unknown");
    return reply({ ok: false, error: "send_failed" }, 502);
  }

  return reply({ ok: true }, 200);
}
