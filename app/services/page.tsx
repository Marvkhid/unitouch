import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { ServiceJumpNav } from "@/components/services/ServiceJumpNav";
import { ServiceCategorySection } from "@/components/services/ServiceCategorySection";
import { serviceCategories } from "@/data/services";
import { BookingCta } from "@/components/home/BookingCta";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "The full UNITOUCH service catalogue — spa, nails, hair, lashes and makeup, gele styling, and skincare — explained in detail.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        kicker="Our services"
        title="Every treatment, explained properly"
        description="Not a one-line menu — a real look at what each treatment involves, how it's performed, and what to expect."
      />
      <ServiceJumpNav />
      <div className="divide-y divide-ink/10">
        {serviceCategories.map((category) => (
          <ServiceCategorySection key={category.id} category={category} />
        ))}
      </div>
      <BookingCta />
    </>
  );
}
