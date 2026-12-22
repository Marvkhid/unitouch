import { CategoryIcon } from "@/components/services/CategoryIcon";
import { ServiceDetailCard } from "@/components/services/ServiceDetailCard";
import type { ServiceCategory } from "@/data/services";

export function ServiceCategorySection({
  category,
}: {
  category: ServiceCategory;
}) {
  return (
    <section
      id={category.id}
      className="mx-auto max-w-5xl scroll-mt-28 px-6 py-16 sm:px-10 lg:px-16"
    >
      <div className="flex items-center gap-3">
        <CategoryIcon name={category.icon} size={22} className="text-rose-gold-dark" />
        <h2 className="font-display text-2xl text-ink sm:text-3xl">
          {category.label}
        </h2>
      </div>
      <p className="mt-3 max-w-xl text-sm text-ink-soft sm:text-base">
        {category.intro}
      </p>

      <div className="mt-8">
        {category.services.map((service) => (
          <ServiceDetailCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
