"use client";

import { useState } from "react";

const ENDPOINT = "https://formspree.io/f/xykzewwq";

type Status = "idle" | "sending" | "sent" | "failed";

const fieldClass =
  "mt-1 block w-full rounded-none border-b border-muted bg-charcoal py-2.5 text-base text-ivory focus-visible:border-champagne";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      // The typed message stays in the form so it can be sent again.
      setStatus("failed");
    }
  }

  return (
    <form action={ENDPOINT} method="POST" onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-muted">
          Name
          <input name="contactName" type="text" autoComplete="name" required minLength={2} className={fieldClass} />
        </label>
        <label className="block text-muted">
          Email
          <input name="contactEmail" type="email" autoComplete="email" spellCheck={false} required className={fieldClass} />
        </label>
      </div>
      <label className="block text-muted">
        Subject <span>(optional)</span>
        <input name="contactSubject" type="text" className={fieldClass} />
      </label>
      <label className="block text-muted">
        Message
        <textarea name="contactMessage" rows={6} required className={fieldClass} />
      </label>

      <button type="submit" disabled={status === "sending"} className="button">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <p role="status" className={status === "failed" ? "font-bold" : undefined}>
        {status === "sent" && (
          <span className="appear">Message sent. I&apos;ll get back to you as soon as possible.</span>
        )}
        {status === "failed" && (
          <span className="appear">
            Your message was not sent. Try again, or email{" "}
            <a href="mailto:josh@joshhaines.dev" className="link">
              josh@joshhaines.dev
            </a>
            .
          </span>
        )}
      </p>
    </form>
  );
}
