"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarDays, Check, MessageCircle, Send } from "lucide-react";
import { serviceCategories } from "@/data/services";
import { buildBookingMessage, buildWhatsAppLink } from "@/lib/whatsapp";

const timeSlots = [
  "Morning (9:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:00 PM)",
];

const inputClass =
  "w-full rounded-tile border border-plum/12 bg-white/80 px-4 py-3 text-sm text-plum placeholder:text-ink-soft/60 transition-colors focus:border-fuchsia focus:outline-none focus:ring-2 focus:ring-fuchsia/15";

const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft";

export function BookingForm() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("service") ?? "";

  const initialService =
    serviceCategories.find(
      (category) =>
        category.label.toLowerCase() === requested.toLowerCase() ||
        category.id === requested.toLowerCase()
    )?.label ?? "";

  const [service, setService] = useState(initialService);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  const today = new Date().toISOString().split("T")[0];

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!service || !name.trim() || !phone.trim()) {
      setError("Please choose a service and add your name and phone number.");
      return;
    }
    setError("");
    const message = buildBookingMessage({
      service,
      date: date || undefined,
      time: time || undefined,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      notes: notes.trim() || undefined,
    });
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-panel border border-plum/8 bg-white/70 p-6 shadow-[0_30px_70px_-45px_rgba(43,10,27,0.5)] backdrop-blur sm:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia to-rose-deep text-cream">
          <CalendarDays size={19} />
        </span>
        <div>
          <h2 className="text-[1.9rem] leading-none text-plum">Request a booking</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Fill this in and we will continue the conversation on WhatsApp.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="booking-service" className={labelClass}>
            Service <span className="text-fuchsia">*</span>
          </label>
          <select
            id="booking-service"
            required
            value={service}
            onChange={(event) => setService(event.target.value)}
            className={`${inputClass} appearance-none`}
          >
            <option value="" disabled>
              Choose an experience…
            </option>
            {serviceCategories.map((category) => (
              <option key={category.id} value={category.label}>
                {category.number} · {category.label}
              </option>
            ))}
            <option value="Not sure yet — please advise">Not sure yet — please advise</option>
            <option value="Multiple services / group booking">
              Multiple services or group booking
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="booking-date" className={labelClass}>
            Preferred date
          </label>
          <input
            id="booking-date"
            type="date"
            min={today}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="booking-time" className={labelClass}>
            Preferred time
          </label>
          <select
            id="booking-time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className={`${inputClass} appearance-none`}
          >
            <option value="">Any time</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="booking-name" className={labelClass}>
            Your name <span className="text-fuchsia">*</span>
          </label>
          <input
            id="booking-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="First and last name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="booking-phone" className={labelClass}>
            Phone / WhatsApp <span className="text-fuchsia">*</span>
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="e.g. 0803 000 0000"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-email" className={labelClass}>
            Email <span className="font-normal normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-notes" className={labelClass}>
            Notes <span className="font-normal normal-case tracking-normal">(optional)</span>
          </label>
          <textarea
            id="booking-notes"
            rows={4}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Style ideas, allergies, event date, number of people, or anything else we should know."
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-tile bg-rose/10 px-4 py-3 text-sm text-rose-deep">
          {error}
        </p>
      )}

      {sent && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-tile border border-[#1fa855]/30 bg-[#1fa855]/10 px-4 py-3.5 text-sm text-[#156b3a]"
        >
          <Check size={17} className="mt-0.5 shrink-0" />
          <p>
            WhatsApp should now be open with your request ready to send. If it did not open, tap the
            button below again or message us directly on {""}
            <a
              href={buildWhatsAppLink(
                buildBookingMessage({
                  service: service || "a service",
                  date: date || undefined,
                  time: time || undefined,
                  name: name.trim() || "Guest",
                  phone: phone.trim() || "—",
                  email: email.trim() || undefined,
                  notes: notes.trim() || undefined,
                })
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-fuchsia to-rose-deep px-7 py-3.5 text-sm font-semibold text-cream shadow-[0_18px_40px_-18px_rgba(224,33,122,0.9)] transition-all hover:-translate-y-0.5"
        >
          <Send size={16} />
          Send request via WhatsApp
        </button>
        <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
          <MessageCircle size={14} className="mt-0.5 shrink-0 text-[#1fa855]" />
          This form does not store your details. It opens WhatsApp with a ready-made message for you to
          send. A booking is confirmed only when we reply.
        </p>
      </div>
    </form>
  );
}
