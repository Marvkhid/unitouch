import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { BookingForm } from "@/components/contact/BookingForm";
import { ContactDetails } from "@/components/contact/ContactDetails";

export const metadata: Metadata = {
  title: "Contact & booking",
  description:
    "Book an appointment or get in touch with the UNITOUCH team.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact & booking"
        title="Your next beauty experience starts here"
        description="Book an appointment below, or reach us directly — whichever is easier for you."
      />

      <section className="mx-auto max-w-5xl px-6 pb-28 sm:px-10 lg:px-16">
        <div className="grid gap-14 rounded-panel border border-ink/10 bg-white/50 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
          <BookingForm />
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
