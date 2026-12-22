"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // No email provider is wired up yet — wire this to one (e.g. Mailchimp,
    // Resend) before launch. For now this just confirms the input locally.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="text-sm text-ivory/80">
        Thank you — we&apos;ll be in touch.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        className="w-full rounded-pill border border-ivory/25 bg-transparent px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/50 focus:border-ivory/60 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20"
      >
        <ArrowRight size={16} />
      </button>
    </form>
  );
}
