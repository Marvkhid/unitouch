import Link from "next/link";
import { serviceCategories } from "@/data/services";
import { CategoryIcon } from "@/components/services/CategoryIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ServicesTeaser() {
  return (
    <section className="bg-champagne/30 px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            title="A full range of beauty, wellness & grooming"
            description="Six considered categories, each explained properly — not reduced to a one-line menu item."
          />
          <Button href="/services" variant="secondary" className="shrink-0">
            View the full catalogue
          </Button>
        </div>

        <div className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
          {serviceCategories.map((category) => (
            <Link
              key={category.id}
              href={`/services#${category.id}`}
              className="group flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:gap-10"
            >
              <span className="font-display text-4xl italic text-rose-gold-dark/70 sm:w-14">
                {category.label.charAt(0)}
              </span>

              <div className="flex-1">
                <div className="flex items-center gap-2 text-ink">
                  <CategoryIcon
                    name={category.icon}
                    size={18}
                    className="text-rose-gold-dark"
                  />
                  <h3 className="font-display text-xl sm:text-2xl">
                    {category.label}
                  </h3>
                </div>
                <p className="mt-2 max-w-xl text-sm text-ink-soft sm:text-base">
                  {category.intro}
                </p>
              </div>

              <span className="text-sm text-ink-soft transition-colors group-hover:text-rose-gold-dark">
                {category.services.length} service
                {category.services.length > 1 ? "s" : ""}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
