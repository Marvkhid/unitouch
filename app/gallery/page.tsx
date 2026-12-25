import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { BookingCta } from "@/components/home/BookingCta";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the UNITOUCH gallery: spa rooms, nails, lashes, makeup, bridal looks, gele, hair and grooming, skincare and products.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Gallery"
        title={
          <>
            Moments of care, <em className="text-gradient-rose">made visible.</em>
          </>
        }
        description="A selection of finished looks, quiet corners and treatments in progress. Filter by category, then tap any image to view it larger."
        image="/images/hero-gallery.jpg"
        imageAlt="Portrait of a woman with glowing skin, glam makeup and a satin plum robe"
        imageClassName="object-[70%_25%]"
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="container-x">
          <GalleryGrid />
          <p className="mt-8 text-center text-xs text-ink-soft">
            Images on this site are illustrative and represent the style of services offered.
          </p>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
