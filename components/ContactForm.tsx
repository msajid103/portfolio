"use client";

import { useState } from "react";

type Props = { email: string; endpoint?: string };

/**
 * Simple contact form.
 * - With NEXT_PUBLIC_FORM_ENDPOINT set (for example a Formspree URL) it posts there.
 * - Without it, it opens the visitor's email app with the message filled in.
 */
export default function ContactForm({ email, endpoint }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // honeypot

    if (!endpoint) {
      const subject = encodeURIComponent(`Project enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate={false}>
      <div>
        <label htmlFor="name" className="label block">Your name</label>
        <input id="name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="email" className="label block">Your email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div>
        <label htmlFor="message" className="label block">What is broken or missing?</label>
        <textarea id="message" name="message" required rows={5} className="field resize-y" />
      </div>
      {/* Honeypot: hidden from people, bots fill it in */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="btn btn-solid cursor-pointer" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"} <span className="arrow" aria-hidden="true">&rarr;</span>
        </button>
        <p role="status" aria-live="polite" className="text-[0.95rem]">
          {status === "sent" &&
            (endpoint ? "Thanks. I will reply by email." : "Your email app should open with the message ready to send.")}
          {status === "error" && (
            <span className="text-accent">Something went wrong. Please email me directly instead.</span>
          )}
        </p>
      </div>
    </form>
  );
}
