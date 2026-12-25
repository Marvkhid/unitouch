import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { OurStory } from "@/components/about/OurStory";
import { Commitments } from "@/components/about/Commitments";
import { BookingCta } from "@/components/home/BookingCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "UNITOUCH is a beauty, spa, wellness and personal-care destination in Ikeja, Lagos. Learn about our approach to care, our commitments and what to expect on your visit.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About UNITOUCH"
        title={
          <>
            Care that sees you — <em className="text-gradient-rose">the whole of you.</em>
          </>
        }
        description="A beauty and self-care destination in Ikeja, Lagos, bringing spa, salon, makeup, nails, lashes, skincare and everyday essentials together in one calm place."
        image="/images/hero-about.jpg"
        imageAlt="Beauty consultant welcoming a client at a bright UNITOUCH reception counter"
        imageClassName="object-[68%_40%]"
      />
      <OurStory />
      <Commitments />
      <BookingCta />
    </>
  );
}
