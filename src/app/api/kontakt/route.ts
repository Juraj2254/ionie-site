import { NextResponse } from "next/server";
import { z } from "zod";

import { sendEnquiry, readBrevoConfig } from "@/lib/brevo";
import {
  HONEYPOT_FIELD,
  MIN_FILL_MS,
  contactRequestSchemaFor,
  type ContactFields,
  type ContactResponse,
} from "@/lib/contact";

const MAX_BODY_BYTES = 20_000;

function reply(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}

/**
 * The design's form.js posts FormData (`consent` = "on"); JSON stays supported for
 * scripts and tests. Both land on the same object before validation.
 */
async function readBody(raw: string, contentType: string): Promise<unknown> {
  if (contentType.includes("application/json")) return JSON.parse(raw);
  if (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded")) {
    const form = await new Response(raw, { headers: { "content-type": contentType } }).formData();
    const text = (name: string) => {
      const value = form.get(name);
      return typeof value === "string" ? value : undefined;
    };
    const consent = text("consent") ?? text("privola");
    const elapsed = text("elapsedMs");
    return {
      ime: text("ime"),
      email: text("email"),
      poruka: text("poruka"),
      privola: consent === "on" || consent === "true",
      [HONEYPOT_FIELD]: text(HONEYPOT_FIELD),
      elapsedMs: elapsed === undefined || elapsed === "" ? undefined : Number(elapsed),
    };
  }
  throw new Error("unsupported content type");
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return reply({ ok: false, error: "bad_request" }, 413);

  let body: unknown;
  try {
    body = await readBody(raw, request.headers.get("content-type") ?? "");
  } catch {
    return reply({ ok: false, error: "bad_request" }, 400);
  }

  const locale = new URL(request.url).searchParams.get("lang") === "en" ? "en" : "hr";
  const parsed = contactRequestSchemaFor(locale).safeParse(body);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    return reply({ ok: false, error: "validation", fieldErrors }, 400);
  }

  const { [HONEYPOT_FIELD]: honeypot, elapsedMs, ...rest } = parsed.data;

  // Spam trap: drop silently, the visitor sees the normal success message.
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
