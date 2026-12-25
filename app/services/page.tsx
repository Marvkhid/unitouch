import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceJumpNav } from "@/components/services/ServiceJumpNav";
import { ServiceCategorySection } from "@/components/services/ServiceCategorySection";
import { serviceCategories } from "@/data/services";
import { Faq } from "@/components/ui/Faq";
import { serviceFaqs } from "@/data/faq";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingCta } from "@/components/home/BookingCta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore 12 UNITOUCH experiences in Ikeja, Lagos: spa and body massage, body care, pedicure, manicure and nail art, unisex salon and grooming, eyelash extensions, professional and bridal makeup, gele, skincare and facials, lip care, and skin consultations.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="12 experiences, one destination"
        title={
          <>
            Find the experience that <em className="text-gradient-rose">fits your day.</em>
          </>
        }
        description="Each experience below explains what it involves, how a session runs, what to expect, your options and how to care for the result afterwards. Open the full details on any section, then book the one that suits you."
        image="/images/hero-services.jpg"
        imageAlt="Warm spa treatment room with candles, rolled towels and arched plaster alcoves"
        imageClassName="object-[65%_55%]"
      />

      {/* One wrapper so the jump nav stays sticky across all 12 sections */}
      <div className="relative">
        <div className="-mt-8">
          <ServiceJumpNav />
        </div>
        <div>
          {serviceCategories.map((service, index) => (
            <ServiceCategorySection key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>

      <section className="bg-cream-deep/60 py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            kicker="Good to know"
            title={
              <>
                Questions before you <em className="text-rose-deep">book.</em>
              </>
            }
            description="Booking, hygiene, payment and the limits of our cosmetic skincare services."
          />
          <Faq items={serviceFaqs} />
        </div>
      </section>

      <BookingCta />
    </>
  );
}
