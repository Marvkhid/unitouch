import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { BookingCta } from "@/components/home/BookingCta";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Spa moments, finished looks and beauty products from UNITOUCH.",
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        kicker="Gallery"
        title="A look inside UNITOUCH"
        description="Browse by category to see the full range of experiences, finishes and products."
      />
      <GalleryGrid />
      <BookingCta />
    </>
  );
}
