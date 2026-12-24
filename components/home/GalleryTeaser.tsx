import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GalleryTeaser() {
  const strip = galleryItems.slice(0, 9);

  return (
    <section className="overflow-hidden bg-cream-deep/60 py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Inside UNITOUCH"
            title={
              <>
                A look at the <em className="text-rose-deep">craft and the calm.</em>
              </>
            }
            description="Finished looks, quiet moments and the details that shape each experience. Browse the full gallery for nails, lashes, makeup, gele, hair and skincare."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button href="/gallery" variant="outline" size="lg">
              Open the gallery
              <ArrowRight size={17} />
            </Button>
          </Reveal>
        </div>
      </div>

      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-12">
        {strip.map((item, index) => (
          <Link
            key={item.id}
            href="/gallery"
            className={`group relative block shrink-0 snap-start overflow-hidden rounded-panel bg-plum ${
              index % 3 === 0 ? "aspect-[3/4] w-64 sm:w-72" : "aspect-[4/5] w-56 sm:w-64"
            } ${index === 1 ? "sm:mt-8" : ""} ${index === 4 ? "sm:mt-10" : ""}`}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="288px"
              className="object-cover transition-transform duration-[1000ms] group-hover:scale-[1.08]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
              <p className="text-sm leading-snug text-cream/95">{item.caption}</p>
              <ArrowUpRight size={16} className="mb-0.5 shrink-0 text-gold-soft" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
