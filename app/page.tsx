import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { ServicesTeaser } from "@/components/home/ServicesTeaser";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ShopTeaser } from "@/components/home/ShopTeaser";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { BookingCta } from "@/components/home/BookingCta";

export const metadata: Metadata = {
  title: "Beauty is an experience. Make it yours.",
  description:
    "UNITOUCH is a beauty, spa, wellness and personal-care destination in Ikeja, Lagos. Explore spa treatments, nails, lashes, makeup, gele and skincare, and shop curated beauty essentials.",
};

const ribbon = [
  "Spa & Body Massage",
  "Manicure & Nail Art",
  "Bridal Makeup",
  "Gele & Traditional Headgear",
  "Eyelash Extensions",
  "Skincare & Facial Care",
  "Unisex Salon & Grooming",
  "Lip Care",
  "Pedicure & Foot Care",
  "Professional Makeup",
];

function MarqueeRibbon() {
  return (
    <div className="relative overflow-hidden border-y border-gold/25 bg-gradient-to-r from-rose-deep via-fuchsia-deep to-rose-deep py-4 text-cream">
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {ribbon.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="font-accent whitespace-nowrap pl-6 text-[1.35rem] tracking-[0.14em] sm:text-[1.6rem]">
                  {item}
                </span>
                <span className="mx-6 h-1.5 w-1.5 rounded-full bg-gold-soft/90" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">Services: {ribbon.join(", ")}</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeRibbon />
      <div className="relative">
        <AboutTeaser />
        <ServicesTeaser />
        <WhyChooseUs />
        <ShopTeaser />
        <GalleryTeaser />
        <BookingCta />
      </div>
    </>
  );
}
