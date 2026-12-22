"use client";

import { useRef, useState } from "react";
import { serviceCategories } from "@/data/services";
import { buildBookingMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

const inputClasses =
  "w-full rounded-tile border border-ink/15 bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-rose-gold-dark focus:outline-none";

export function BookingForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const message = buildBookingMessage({
      service: String(data.get("service") ?? ""),
      date: String(data.get("date") ?? "") || undefined,
      time: String(data.get("time") ?? "") || undefined,
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? "") || undefined,
      notes: String(data.get("notes") ?? "") || undefined,
    });

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
    formRef.current?.reset();
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm text-ink-soft">
          Service
        </label>
        <select id="service" name="service" required className={inputClasses}>
          <option value="">Select a service</option>
          {serviceCategories.map((category) => (
            <optgroup key={category.id} label={category.label}>
              {category.services.map((service) => (
                <option key={service.id} value={service.name}>
                  {service.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="mb-1.5 block text-sm text-ink-soft">
            Preferred date
          </label>
          <input id="date" name="date" type="date" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="time" className="mb-1.5 block text-sm text-ink-soft">
            Preferred time
          </label>
          <input id="time" name="time" type="time" className={inputClasses} />
        </div>
      </div>

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-ink-soft">
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your full name"
          className={inputClasses}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm text-ink-soft">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="080..."
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm text-ink-soft">
            Email (optional)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@email.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-1.5 block text-sm text-ink-soft">
          Additional notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Anything we should know before your visit?"
          className={inputClasses}
        />
      </div>

      <Button type="submit" className="w-full">
        Send booking via WhatsApp
      </Button>

      {sent && (
        <p className="text-center text-sm text-ink-soft">
          WhatsApp should have opened with your booking details — send the
          message to confirm.
        </p>
      )}
    </form>
  );
}
