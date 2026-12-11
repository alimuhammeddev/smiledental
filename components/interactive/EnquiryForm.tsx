"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, LoaderCircle, Mail, Phone, Send } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "@/app/actions";
import { enquiryTopics } from "@/lib/treatments";
import { site } from "@/lib/site";

const initial: EnquiryState = { status: "idle" };

const topicFromQuery: Record<string, string> = {
  "general-dentistry": "General Dentistry",
  dentures: "Dentures",
  "denture-repair": "Denture Repair",
  "cosmetic-dentistry": "Cosmetic Dentistry",
  "dental-implants": "Dental Implant",
};

export function EnquiryForm({ tone = "light", compact = false }: { tone?: "light" | "card"; compact?: boolean }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const topicRef = useRef<HTMLSelectElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Prefill the topic from ?treatment=… links on treatment pages
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("treatment");
    if (t && topicFromQuery[t] && topicRef.current) topicRef.current.value = topicFromQuery[t];
  }, []);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};

  if (state.status === "sent") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[1.75rem] bg-forest p-10 text-ivory outline-none"
        role="status"
      >
        <span className="grid size-14 place-items-center rounded-full bg-champagne text-forest-950">
          <Check className="size-7" aria-hidden />
        </span>
        <h3 className="mt-8 text-4xl">Thank you{state.name ? `, ${state.name}` : ""}.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-ivory/75">
          Your enquiry has reached our team. This isn&apos;t a confirmed appointment yet: we&apos;ll be in touch during opening hours to
          arrange a time that suits you.
        </p>
        <p className="mt-6 text-sm text-ivory/60">
          Need us sooner? Call{" "}
          <a href={site.phone.href} className="font-semibold text-ivory underline">
            {site.phone.display}
          </a>
          .
        </p>
      </motion.div>
    );
  }

  const field =
    "peer w-full rounded-xl border bg-ivory-50 px-4 pb-3 pt-6 text-[0.97rem] text-ink outline-none transition-colors placeholder:text-transparent focus:border-forest focus:bg-white";
  const label =
    "pointer-events-none absolute left-4 top-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted transition-colors peer-focus:text-forest";
  const err = (k: keyof typeof errors) => (errors[k] ? "border-red-700/60" : "border-forest/15");

  return (
    <form
      action={action}
      aria-describedby="form-note"
      className={tone === "card" ? "rounded-[1.75rem] border border-forest/10 bg-ivory-50 p-6 sm:p-10" : ""}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" required placeholder="Full name" className={`${field} ${err("name")}`} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          <label htmlFor="name" className={label}>Full name *</label>
        </Field>
        <Field id="phone" label="Phone" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone" className={`${field} ${err("phone")}`} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
          <label htmlFor="phone" className={label}>Phone</label>
        </Field>
        <Field id="email" label="Email" error={errors.email} className="sm:col-span-2">
          <input id="email" name="email" type="email" autoComplete="email" required placeholder="Email" className={`${field} ${err("email")}`} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          <label htmlFor="email" className={label}>Email address *</label>
        </Field>
        <Field id="topic" label="Enquiry about" error={errors.topic}>
          <select
            id="topic"
            name="topic"
            required
            ref={topicRef}
            defaultValue=""
            className={`${field} ${err("topic")} appearance-none`}
            aria-invalid={!!errors.topic}
            aria-describedby={errors.topic ? "topic-error" : undefined}
          >
            <option value="" disabled>
              Choose…
            </option>
            {enquiryTopics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <label htmlFor="topic" className={label}>I&apos;d like to know about *</label>
        </Field>
        <Field id="preferred" label="Preferred time">
          <select id="preferred" name="preferred" defaultValue="" className={`${field} border-forest/15 appearance-none`}>
            <option value="">No preference</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Friday</option>
          </select>
          <label htmlFor="preferred" className={label}>Preferred time</label>
        </Field>
        {!compact && (
          <fieldset className="sm:col-span-2">
            <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">Are you a…</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {["New patient", "Existing patient"].map((v) => (
                <label key={v} className="cursor-pointer">
                  <input type="radio" name="patientType" value={v} className="peer sr-only" />
                  <span className="inline-block rounded-full border border-forest/20 px-4 py-2 text-sm text-forest transition-colors peer-checked:border-forest peer-checked:bg-forest peer-checked:text-ivory peer-focus-visible:ring-2 peer-focus-visible:ring-champagne">
                    {v}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <Field id="message" label="Message" className="sm:col-span-2">
          <textarea id="message" name="message" rows={compact ? 3 : 5} placeholder="Message" className={`${field} border-forest/15 resize-y`} />
          <label htmlFor="message" className={label}>How can we help?</label>
        </Field>

        {/* Honeypot */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="space-y-3 sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-muted">
            <input type="checkbox" name="consent" required className="mt-0.5 size-4 shrink-0 accent-forest" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
            <span>
              I consent to Smile on the Square using my details to respond to this enquiry, in line with the{" "}
              <Link href="/privacy-policy" className="font-medium text-forest underline underline-offset-2">
                privacy policy
              </Link>
              . *
            </span>
          </label>
          {errors.consent && (
            <p id="consent-error" className="text-sm text-red-800">
              {errors.consent}
            </p>
          )}
          <label className="flex items-start gap-3 text-sm text-muted">
            <input type="checkbox" name="marketing" className="mt-0.5 size-4 shrink-0 accent-forest" />
            <span>I&apos;m happy to receive occasional updates from the practice (optional).</span>
          </label>
        </div>
      </div>

      <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
        <AnimatePresence>
          {state.status === "error" && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
              {state.message}
            </motion.p>
          )}
          {state.status === "fallback" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl border border-champagne/60 bg-champagne-200/30 p-5">
              <p className="flex gap-3 text-sm text-ink">
                <Info className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden />
                <span>
                  Online sending isn&apos;t switched on yet, so your enquiry has <strong>not</strong> been sent. Your details are ready
                  to go: send them from your email app, or give us a call.
                </span>
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={state.mailto} className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-700">
                  <Mail className="size-4" aria-hidden /> Send by email
                </a>
                <a href={site.phone.href} className="inline-flex items-center gap-2 rounded-full border border-forest/25 px-5 py-2.5 text-sm font-semibold text-forest hover:border-forest">
                  <Phone className="size-4" aria-hidden /> {site.phone.display}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-xs text-xs leading-relaxed text-muted">
          This sends an enquiry, not a confirmed booking. We&apos;ll contact you to arrange your appointment.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-4 text-[0.92rem] font-semibold text-ivory transition-colors hover:bg-forest-700 disabled:opacity-70"
        >
          {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Send className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />}
          {pending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}

function Field({ id, error, className = "", children }: { id: string; label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <div className="relative">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
