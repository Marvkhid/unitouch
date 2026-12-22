import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { OurStory } from "@/components/about/OurStory";
import { Commitments } from "@/components/about/Commitments";
import { BookingCta } from "@/components/home/BookingCta";

export const metadata: Metadata = {
  title: "About UNITOUCH",
  description:
    "UNITOUCH is a beauty, spa, wellness and personal care destination built around professional standards, hygiene and a genuinely welcoming environment.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About UNITOUCH"
        title="Where beauty, wellness and personal care come together"
      />
      <OurStory />
      <Commitments />
      <BookingCta />
    </>
  );
}
