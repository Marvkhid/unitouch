import type { Metadata } from "next";
import { Suspense } from "react";
import { MapPin, Navigation } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { BookingForm } from "@/components/contact/BookingForm";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Faq } from "@/components/ui/Faq";
import { serviceFaqs } from "@/data/faq";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & booking",
  description:
    "Book a UNITOUCH experience in Ikeja, Lagos. Send a booking request on WhatsApp, call us, or find directions. Contact details are placeholders until confirmed.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact & booking"
        title={
          <>
            Let&apos;s plan your <em className="text-gradient-rose">visit.</em>
          </>
        }
        description="Tell us the experience you want, and the date and time that suit you. We confirm every booking personally on WhatsApp or by phone."
        image="/images/hero-contact.jpg"
        imageAlt="UNITOUCH reception desk with orchids, brass bell and a lit arched mirror"
        imageClassName="object-[68%_50%]"
      />

      <section className="relative bg-cream py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <Suspense
            fallback={
              <div className="rounded-panel border border-plum/8 bg-white/60 p-10 text-center text-sm text-ink-soft">
                Loading booking form…
              </div>
            }
          >
            <BookingForm />
          </Suspense>
          <div>
            <SectionHeading
              kicker="Reach us directly"
              title={
                <>
                  Talk to a <em className="text-rose-deep">person.</em>
                </>
              }
              className="mb-6"
            />
            <ContactDetails />
          </div>
        </div>
      </section>

      {/* Location strip */}
      <section className="bg-cream-deep/60 py-16 sm:py-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-panel bg-[radial-gradient(110%_100%_at_15%_10%,#5e1234_0%,#3b0d24_48%,#220714_100%)] p-7 text-cream shadow-luxe sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-10 h-72 w-72 rounded-full bg-fuchsia/25 blur-[100px]" />
            {site.mapsEmbedUrl ? (
              <div className="relative z-10 overflow-hidden rounded-tile">
                <iframe
                  src={site.mapsEmbedUrl}
                  title="UNITOUCH location on Google Maps"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[22rem] w-full border-0"
                />
              </div>
            ) : (
              <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <p className="kicker flex items-center gap-2 text-gold-soft">
                    <MapPin size={14} />
                    Find us
                  </p>
                  <h2 className="mt-3 text-3xl leading-tight text-cream sm:text-[2.5rem]">
                    {site.address.line2}, {site.address.country}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/70">
                    {site.address.line1}. A map will be embedded here once the full street address is
                    confirmed. For now, the button opens Ikeja, Lagos in Google Maps.
                  </p>
                  <p className="mt-2 text-xs text-cream/45">
                    Address and map are placeholders until the real location details are supplied.
                  </p>
                </div>
                <a
                  href={site.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-pill bg-cream px-6 py-3.5 text-sm font-semibold text-plum transition-all hover:-translate-y-0.5 hover:bg-white"
                >
                  <Navigation size={16} />
                  Open in Google Maps
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            kicker="Booking questions"
            title={
              <>
                Before you <em className="text-rose-deep">come in.</em>
              </>
            }
            description="Booking, hygiene, payment and how we handle skin concerns."
          />
          <Faq items={serviceFaqs} />
        </div>
      </section>
    </>
  );
}
