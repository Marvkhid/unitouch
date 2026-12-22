import { Hero } from "@/components/home/Hero";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { ServicesTeaser } from "@/components/home/ServicesTeaser";
import { ShopTeaser } from "@/components/home/ShopTeaser";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { BookingCta } from "@/components/home/BookingCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutTeaser />
      <ServicesTeaser />
      <WhyChooseUs />
      <ShopTeaser />
      <GalleryTeaser />
      <BookingCta />
    </>
  );
}
