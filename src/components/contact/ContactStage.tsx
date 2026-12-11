"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Ring } from "@/components/site/logo";
import { CALL_HREF, EMAIL } from "@/config/site";
import { HONEYPOT_FIELD, type ContactFields, type ContactResponse } from "@/lib/contact";
import "./ContactStage.css";

type FieldErrors = Partial<Record<keyof ContactFields, string[]>>;

export function ContactStage() {
  const mountedAtRef = useRef<number | null>(null);
  const stageRef = useRef<HTMLElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [ime, setIme] = useState("");
  const [email, setEmail] = useState("");
  const [poruka, setPoruka] = useState("");
  const [privola, setPrivola] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    mountedAtRef.current = performance.now();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let ptrX = 0;
    let ptrY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;

    const apply = () => {
      raf = 0;
      const r = stage.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh + 1)));

      curX += (ptrX - curX) * 0.08;
      curY += (ptrY - curY) * 0.08;

      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(${(curX * 18).toFixed(1)}px, ${(-p * 32 + curY * 10).toFixed(1)}px, 0) scale(1.06)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${(-curX * 10).toFixed(1)}px, ${(curY * 8).toFixed(1)}px, 0)`;
      }

      if (Math.abs(ptrX - curX) > 0.002 || Math.abs(ptrY - curY) > 0.002) {
        raf = requestAnimationFrame(apply);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const onPointer = (e: PointerEvent) => {
      if (!fine) return;
      const r = stage.getBoundingClientRect();
      ptrX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      ptrY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      schedule();
    };

    window.addEventListener("scroll", schedule, { passive: true });
    if (fine) stage.addEventListener("pointermove", onPointer, { passive: true });
    apply();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      if (fine) stage.removeEventListener("pointermove", onPointer);
    };
  }, []);

  const clearFieldError = (field: keyof ContactFields) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setFailed(false);
    setFieldErrors({});

    const elapsedMs =
      mountedAtRef.current === null ? 0 : Math.max(0, Math.round(performance.now() - mountedAtRef.current));

    try {
      const response = await fetch("/api/kontakt?lang=en", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ime,
          email,
          poruka,
          privola,
          [HONEYPOT_FIELD]: honeypot,
          elapsedMs,
        }),
      });

      const data = (await response.json().catch(() => null)) as ContactResponse | null;
      if (response.ok && data?.ok) {
        setSent(true);
        setIme("");
        setEmail("");
        setPoruka("");
        setPrivola(false);
        return;
      }

      if (data && !data.ok && data.error === "validation" && data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
        const firstKey = (["ime", "email", "poruka", "privola"] as const).find(
          (k) => data.fieldErrors?.[k]?.length,
        );
        if (firstKey) {
          document.getElementById(`contact-${firstKey}`)?.focus();
        }
        return;
      }

      setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section ref={stageRef} className="cnt-stage" aria-labelledby="contact-h1">
      <div className="cnt-backdrop" aria-hidden="true">
        <img src="/img/home/s5-scene.webp" alt="" width={2560} height={1440} className="cnt-sceneImg" />
        <div ref={nearRef} className="cnt-nearPlane">
          <img src="/img/home/s5-near.webp" alt="" width={2560} height={1440} />
        </div>
      </div>

      <div className="wrap cnt-grid">
        <div className="cnt-callSide">
          <div ref={ringRef} className="cnt-ringWrap" aria-hidden="true">
            <Ring className="cnt-ringSvg" />
          </div>

          <div className="cnt-callCopy">
            <h1 id="contact-h1" className="cnt-heading">
              Book a call, or write to us.
            </h1>
            <p className="lead cnt-lead">
              Tell us what your business does, and who calls you today.
            </p>
          </div>

          <div className="cnt-callActions">
            <a className="btn btn--big" href={CALL_HREF} target="_blank" rel="noopener">
              <span className="dot dot--live" aria-hidden="true" />
              Book a call
            </a>
            <a className="link cnt-mailLink" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </div>

        <div className="cnt-formSide">
          {sent ? (
            <div className="cnt-sentBox" role="status" aria-live="polite">
              <div className="cnt-sentDot" aria-hidden="true">
                <span className="dot dot--live" />
              </div>
              <h2>Message sent.</h2>
              <p>We received your enquiry and will answer by email.</p>
              <button
                type="button"
                className="btn btn--line"
                onClick={() => {
                  setSent(false);
                  mountedAtRef.current = performance.now();
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="cnt-form" onSubmit={handleSubmit} noValidate>
              <h2 className="cnt-formTitle">Send a message</h2>

              <div className="cnt-field">
                <div className="cnt-labelRow">
                  <label htmlFor="contact-ime">Name</label>
                  {fieldErrors.ime?.[0] && (
                    <span id="contact-ime-err" className="cnt-fieldErr" role="alert">
                      {fieldErrors.ime[0]}
                    </span>
                  )}
                </div>
                <input
                  id="contact-ime"
                  name="ime"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={ime}
                  suppressHydrationWarning
                  onChange={(e) => {
                    setIme(e.target.value);
                    clearFieldError("ime");
                  }}
                  aria-invalid={Boolean(fieldErrors.ime?.length)}
                  aria-describedby={fieldErrors.ime?.length ? "contact-ime-err" : undefined}
                  className="cnt-input"
                />
              </div>

              <div className="cnt-field">
                <div className="cnt-labelRow">
                  <label htmlFor="contact-email">Email</label>
                  {fieldErrors.email?.[0] && (
                    <span id="contact-email-err" className="cnt-fieldErr" role="alert">
                      {fieldErrors.email[0]}
                    </span>
                  )}
                </div>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  suppressHydrationWarning
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  aria-invalid={Boolean(fieldErrors.email?.length)}
                  aria-describedby={fieldErrors.email?.length ? "contact-email-err" : undefined}
                  className="cnt-input"
                />
              </div>

              <div className="cnt-field">
                <div className="cnt-labelRow">
                  <label htmlFor="contact-poruka">Message</label>
                  {fieldErrors.poruka?.[0] && (
                    <span id="contact-poruka-err" className="cnt-fieldErr" role="alert">
                      {fieldErrors.poruka[0]}
                    </span>
                  )}
                </div>
                <textarea
                  id="contact-poruka"
                  name="poruka"
                  rows={4}
                  required
                  maxLength={5000}
                  value={poruka}
                  suppressHydrationWarning
                  onChange={(e) => {
                    setPoruka(e.target.value);
                    clearFieldError("poruka");
                  }}
                  aria-invalid={Boolean(fieldErrors.poruka?.length)}
                  aria-describedby={fieldErrors.poruka?.length ? "contact-poruka-err" : undefined}
                  className="cnt-input cnt-textarea"
                />
              </div>

              <div className="cnt-honeypot" aria-hidden="true">
                <label htmlFor="contact-web-stranica">Website</label>
                <input
                  id="contact-web-stranica"
                  name={HONEYPOT_FIELD}
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  suppressHydrationWarning
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="cnt-consentBlock">
                <label className="cnt-checkRow" htmlFor="contact-privola">
                  <input
                    id="contact-privola"
                    name="privola"
                    type="checkbox"
                    checked={privola}
                    suppressHydrationWarning
                    onChange={(e) => {
                      setPrivola(e.target.checked);
                      clearFieldError("privola");
                    }}
                    aria-invalid={Boolean(fieldErrors.privola?.length)}
                    aria-describedby={fieldErrors.privola?.length ? "contact-privola-err" : undefined}
                    className="cnt-checkbox"
                  />
                  <span>
                    I have read the{" "}
                    <a className="link" href="/privacy">
                      Privacy notice
                    </a>
                    .
                  </span>
                </label>
                {fieldErrors.privola?.[0] && (
                  <span id="contact-privola-err" className="cnt-fieldErr" role="alert">
                    {fieldErrors.privola[0]}
                  </span>
                )}
                <p className="cnt-notice">
                  We use your name, email address and message only to reply to your enquiry and, if we work together, to prepare a contract. Read the{" "}
                  <a className="link" href="/privacy">
                    Privacy notice
                  </a>{" "}
                  for full details.
                </p>
              </div>

              {failed && (
                <div className="cnt-errorBanner" role="alert">
                  That did not send. Write to{" "}
                  <a className="link" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>{" "}
                  and we will answer today.
                </div>
              )}

              <button type="submit" className="btn btn--big cnt-submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
