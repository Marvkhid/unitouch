"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

/** Front-end only signup placeholder. Nothing is sent until a real provider is connected. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <form onSubmit={onSubmit} className="mt-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-2 rounded-pill border border-cream/20 bg-cream/5 p-1.5 pl-4">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setDone(false);
          }}
          placeholder="Your email address"
          className="min-w-0 flex-1 bg-transparent text-sm text-cream placeholder:text-cream/40 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Join the list"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia to-rose text-white transition-transform hover:scale-105"
        >
          {done ? <Check size={16} /> : <ArrowRight size={16} />}
        </button>
      </div>
      <p className="mt-2 text-[0.7rem] leading-relaxed text-cream/45">
        {done
          ? "Thank you. This demo form does not send yet — connect your email tool to go live."
          : "Occasional beauty tips and offers. This form is a placeholder and does not send yet."}
      </p>
    </form>
  );
}
