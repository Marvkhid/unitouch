import Image from "next/image";
import type { ReactNode } from "react";
import { Drizzle } from "@/components/effects/Drizzle";

type Props = {
  kicker: string;
  title: ReactNode;
  description?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
  /** Extra class for background position */
  imageClassName?: string;
};

/**
 * Full-bleed photographic header used at the top of every inner page.
 * Each page passes its own hero image. Gradients sit between the photo and
 * the text so the photo blends into the plum colour under the copy.
 */
export function PageHero({ kicker, title, description, image, imageAlt, children, imageClassName = "" }: Props) {
  return (
    <section className="relative isolate flex min-h-[68svh] items-end overflow-hidden bg-plum pb-16 pt-36 sm:min-h-[74svh] sm:pb-20 sm:pt-44">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={`-z-20 object-cover ${imageClassName}`}
      />
      {/* Blend: plum on the left under the copy, photo showing through on the right */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(96deg,rgba(28,6,18,0.96)_0%,rgba(43,10,27,0.9)_26%,rgba(74,15,43,0.66)_50%,rgba(123,17,72,0.3)_74%,rgba(43,10,27,0.28)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(78%_72%_at_16%_58%,rgba(34,7,20,0.78)_0%,rgba(34,7,20,0.35)_45%,transparent_70%)]" />
      {/* Top fade keeps the navbar readable */}
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-plum/90 via-plum/45 to-transparent" />
      {/* Bottom fade blends the photo into the page section below */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-plum via-plum/70 to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 h-80 w-80 rounded-full bg-fuchsia/25 blur-[110px]" />
      <Drizzle density={34} />

      <div className="container-x relative z-10 w-full">
        <p className="kicker text-gold-soft">
          <span className="mr-2 inline-block h-px w-6 translate-y-[-3px] bg-current opacity-60" />
          {kicker}
        </p>
        <h1 className="mt-4 max-w-4xl text-balance text-[2.6rem] leading-[1.02] text-cream drop-shadow-[0_2px_24px_rgba(28,6,18,0.55)] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-cream/80 drop-shadow-[0_1px_16px_rgba(28,6,18,0.6)] sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
