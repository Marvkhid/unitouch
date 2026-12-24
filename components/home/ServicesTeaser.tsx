import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { serviceCategories } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryIcon } from "@/components/services/CategoryIcon";

const spotlightIds = [
  "spa-massage",
  "manicure",
  "eyelash-extensions",
  "bridal-makeup",
  "gele",
  "skincare-facial",
];

export function ServicesTeaser() {
  const spotlight = spotlightIds
    .map((id) => serviceCategories.find((category) => category.id === id))
    .filter((category): category is (typeof serviceCategories)[number] => Boolean(category));

  const others = serviceCategories.filter((category) => !spotlightIds.includes(category.id));

  return (
    <section className="relative overflow-hidden bg-cream-deep/60 py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Experiences"
            title={
              <>
                Twelve ways to <em className="text-rose-deep">feel like yourself</em> again.
              </>
            }
            description="From a quiet massage to a full bridal look, each experience has its own ritual, products and pace. Choose one or combine a few into a day that is all about you."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button href="/services" variant="outline" size="lg">
              Explore all services
              <ArrowRight size={17} />
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spotlight.map((category, index) => (
            <Reveal
              key={category.id}
              delay={(index % 3) * 0.08}
              className={index === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
            >
              <Link
                href={`/services#${category.id}`}
                className={`group relative block overflow-hidden rounded-panel bg-plum shadow-[0_20px_50px_-28px_rgba(43,10,27,0.55)] ${
                  index === 0 ? "aspect-[16/10] sm:aspect-[21/10]" : "aspect-[4/5] sm:aspect-[5/6]"
                }`}
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes={index === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, 33vw"}
                  className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,5,15,0.05)_0%,rgba(26,5,15,0.15)_45%,rgba(26,5,15,0.88)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-gold-soft">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-soft/40 bg-plum/40 backdrop-blur">
                      <CategoryIcon name={category.icon} size={15} />
                    </span>
                    <span className="kicker !text-[0.6rem] !tracking-[0.24em] text-cream/75">
                      {category.number} · {category.tagline}
                    </span>
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-3">
                    <h3 className="text-balance text-[1.65rem] leading-[1.05] text-cream sm:text-[2rem]">
                      {category.label}
                    </h3>
                    <span className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream/12 text-cream backdrop-blur transition-all duration-300 group-hover:bg-gold-soft group-hover:text-plum">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8 rounded-panel border border-plum/8 bg-white/65 p-6 sm:p-7">
          <p className="kicker text-rose-deep">Also at UNITOUCH</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {others.map((category) => (
              <Link
                key={category.id}
                href={`/services#${category.id}`}
                className="group inline-flex items-center gap-2 rounded-pill border border-plum/12 bg-cream px-4 py-2.5 text-sm text-plum transition-all hover:border-fuchsia hover:bg-blush/60 hover:text-fuchsia-deep"
              >
                <CategoryIcon name={category.icon} size={15} className="text-rose-deep" />
                {category.label}
                <ArrowUpRight
                  size={13}
                  className="opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
