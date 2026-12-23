"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site, telHref } from "@/lib/site";

const selectClass =
  "field appearance-none bg-[url('data:image/svg+xml;utf8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2212%22%20height=%228%22%3E%3Cpath%20d=%22M1%201l5%205%205-5%22%20fill=%22none%22%20stroke=%22%230a1f44%22%20stroke-width=%221.5%22/%3E%3C/svg%3E')] bg-[right_0.25rem_center] bg-no-repeat pr-8";
const interests = ["Advisory", "Development", "Sales", "Leasing"] as const;

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  // The "How can we help?" selector hands its choice to this form.
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const { interest, message, replace } = (event as CustomEvent<{ interest: string; message: string; replace?: boolean }>).detail;
      const form = formRef.current;
      if (!form) return;
      (form.elements.namedItem("interest") as HTMLSelectElement).value = interest;
      const box = form.elements.namedItem("message") as HTMLTextAreaElement;
      if (replace || !box.value.trim()) box.value = message;
    };
    window.addEventListener("mt:prefill", onPrefill);
    return () => window.removeEventListener("mt:prefill", onPrefill);
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? "")) next.email = "Please enter a valid email address.";
    if (!data.message?.trim()) next.message = "Please include a brief message.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setStatus({
        state: "error",
        message:
          body?.error === "not_configured"
            ? `Online inquiries are not yet active. Please call us${site.contact.phone ? ` at ${site.contact.phone}` : ""}.`
            : "We could not send your inquiry. Please try again, or reach us directly.",
      });
    } catch {
      setStatus({ state: "error", message: "We could not send your inquiry. Please check your connection and try again." });
    }
  }

  const describe = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});
  const errorText = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-sm text-[#9b1c1c]">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="field-label">
          Name <span aria-hidden>*</span>
        </label>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={120} className="field" {...describe("name")} />
        {errorText("name")}
      </div>
      <div>
        <label htmlFor="email" className="field-label">
          Email <span aria-hidden>*</span>
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className="field" {...describe("email")} />
        {errorText("email")}
      </div>
      <div>
        <label htmlFor="phone" className="field-label">
          Phone
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className="field" />
      </div>
      <div>
        <label htmlFor="interest" className="field-label">
          Interest
        </label>
        <select id="interest" name="interest" defaultValue="Advisory" className={selectClass}>
          {interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="propertyType" className="field-label">
          Property type
        </label>
        <select id="propertyType" name="propertyType" defaultValue="" className={selectClass}>
          <option value="">Select</option>
          <option>Commercial</option>
          <option>Residential</option>
          <option>Both</option>
        </select>
      </div>
      <div>
        <label htmlFor="timeline" className="field-label">
          Timeline
        </label>
        <select id="timeline" name="timeline" defaultValue="" className={selectClass}>
          <option value="">Select</option>
          <option>Immediately</option>
          <option>Within 3 months</option>
          <option>3 to 12 months</option>
          <option>Exploring options</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="field-label">
          Message <span aria-hidden>*</span>
        </label>
        <textarea id="message" name="message" rows={6} required maxLength={4000} className="field resize-y" {...describe("message")} />
        {errorText("message")}
      </div>

      {/* Honeypot: hidden from people, attractive to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status.state === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          {status.state === "sending" ? "Sending" : "Submit Inquiry"}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-navy-600">
          {status.state === "sent" ? "Thank you. Your inquiry has been received and we will respond shortly." : null}
          {status.state === "error" ? <span className="text-[#9b1c1c]">{status.message}</span> : null}
        </p>
      </div>
      <p className="text-xs leading-relaxed text-navy-600 sm:col-span-2">
        By submitting, you agree to our{" "}
        <Link href="/privacy" className="underline decoration-gold-500 underline-offset-4">
          Privacy Policy
        </Link>
        . Your details are used only to respond to your inquiry.
        {site.contact.phone ? (
          <>
            {" "}
            Prefer to talk? Call{" "}
            <a href={telHref(site.contact.phone)} className="font-semibold text-navy-900 tabular-nums">
              {site.contact.phone}
            </a>
            .
          </>
        ) : null}
      </p>
    </form>
  );
}
