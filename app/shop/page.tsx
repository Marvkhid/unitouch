import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { BookingCta } from "@/components/home/BookingCta";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Beauty, skincare, grooming and personal-care products from UNITOUCH.",
};

export default function ShopPage() {
  return (
    <>
      <PageIntro
        kicker="Shop"
        title="Your beauty essentials, all in one place"
        description="Hair and grooming equipment, skincare, cosmetics and beauty accessories — browse by category or see everything at once."
      />
      <ShopGrid />
      <BookingCta />
    </>
  );
}
