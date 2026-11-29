"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { HONEYPOT_FIELD, contactFieldsSchema, type ContactResponse } from "@/lib/contact";

/** Client-side variant: the checkbox holds a boolean; the server still requires `true`. */
const formSchema = contactFieldsSchema.extend({
  privola: z.boolean().refine((value) => value, "Potvrdite da ste pročitali obavijest o privatnosti."),
});
type FormValues = z.infer<typeof formSchema>;
type FieldName = keyof FormValues;

const SEND_ERROR = "Poruka nije poslana. Provjerite vezu i pokušajte ponovno.";

/** Network layer kept outside the component: POST /api/kontakt, never throws. */
async function postEnquiry(
  values: FormValues,
  honeypot: string,
  renderedAt: number | null,
): Promise<{ readonly ok: boolean; readonly body: ContactResponse | null }> {
  const elapsedMs = renderedAt === null ? 0 : Date.now() - renderedAt;
  try {
    const response = await fetch("/api/kontakt", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...values, [HONEYPOT_FIELD]: honeypot, elapsedMs }),
    });
    const body = (await response.json().catch(() => null)) as ContactResponse | null;
    return { ok: response.ok && body?.ok === true, body };
  } catch {
    return { ok: false, body: null };
  }
}

/** Brief §3.10 / AC-20: three fields, one unticked consent box, one "Javite se" button. */
export function ContactForm() {
  const formId = useId();
  const renderedAt = useRef<number | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { ime: "", email: "", poruka: "", privola: false },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  async function onSubmit(values: FormValues, honeypot: string, startedAt: number | null) {
    setStatus("idle");
    const { ok, body } = await postEnquiry(values, honeypot, startedAt);
    if (ok) {
      setStatus("success");
      return;
    }
    if (body && !body.ok && body.error === "validation" && body.fieldErrors) {
      for (const [name, messages] of Object.entries(body.fieldErrors)) {
        const message = messages?.[0];
        if (message) form.setError(name as FieldName, { type: "server", message });
      }
      return;
    }
    setStatus("error");
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
        <Alert className="bg-white">
          <AlertTitle>Hvala, poruka je poslana.</AlertTitle>
          <AlertDescription>Odgovorit ćemo vam e-mailom.</AlertDescription>
        </Alert>
      </div>
    );
  }

  const { isSubmitting } = form.formState;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        const honeypot = honeypotRef.current?.value ?? "";
        const startedAt = renderedAt.current;
        void form.handleSubmit((values) => onSubmit(values, honeypot, startedAt))(event);
      }}
      aria-busy={isSubmitting}
      className="relative flex max-w-xl flex-col gap-s5"
    >
      <FieldGroup>
        <Controller
          name="ime"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-ime`}>Ime</FieldLabel>
              <Input
                {...field}
                id={`${formId}-ime`}
                autoComplete="name"
                className="h-12 bg-white text-base"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-email`}>E-mail</FieldLabel>
              <Input
                {...field}
                id={`${formId}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                className="h-12 bg-white text-base"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
            </Field>
          )}
        />
        <Controller
          name="poruka"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={`${formId}-poruka`}>Poruka</FieldLabel>
              <Textarea
                {...field}
                id={`${formId}-poruka`}
                rows={5}
                className="min-h-32 bg-white text-base"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
            </Field>
          )}
        />

        {/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped server-side. */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor={`${formId}-hp`}>Ne ispunjavajte ovo polje</label>
          <input ref={honeypotRef} id={`${formId}-hp`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        <Controller
          name="privola"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field orientation="horizontal" data-invalid={fieldState.invalid}>
              <Checkbox
                id={`${formId}-privola`}
                aria-labelledby={`${formId}-privola-label`}
                name={field.name}
                ref={field.ref}
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
                className="mt-0.5 size-6"
              />
              <div className="flex flex-col gap-s1">
                <FieldLabel id={`${formId}-privola-label`} htmlFor={`${formId}-privola`} className="block font-normal">
                  [NEED: tekst privole iz copy decka]{" "}
                  <Link href="/privatnost" className="underline underline-offset-4">
                    Obavijest o privatnosti
                  </Link>
                </FieldLabel>
                {fieldState.invalid ? <FieldError errors={[fieldState.error]} /> : null}
              </div>
            </Field>
          )}
        />
      </FieldGroup>

      {status === "error" ? (
        <Alert variant="destructive" className="bg-white">
          <AlertTitle>{SEND_ERROR}</AlertTitle>
        </Alert>
      ) : null}

      <div>
        <Button type="submit" disabled={isSubmitting} className="h-12 px-s6 text-base">
          {isSubmitting ? <Spinner data-icon="inline-start" /> : null}
          Javite se
        </Button>
      </div>
    </form>
  );
}
