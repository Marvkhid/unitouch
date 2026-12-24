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

/** Dark photographic header used at the top of every inner page. */
export function PageHero({ kicker, title, description, image, imageAlt, children, imageClassName = "" }: Props) {
  return (
    <section className="relative isolate flex min-h-[64svh] items-end overflow-hidden bg-plum pb-16 pt-36 sm:min-h-[70svh] sm:pb-20 sm:pt-44">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={`-z-20 object-cover ${imageClassName}`}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(34,7,20,0.93)_0%,rgba(59,13,36,0.78)_42%,rgba(123,17,72,0.35)_78%,rgba(224,33,122,0.18)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-plum to-transparent" />
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 h-80 w-80 rounded-full bg-fuchsia/25 blur-[110px]" />
      <Drizzle density={34} />

      <div className="container-x relative z-10 w-full">
        <p className="kicker text-gold-soft">
          <span className="mr-2 inline-block h-px w-6 translate-y-[-3px] bg-current opacity-60" />
          {kicker}
        </p>
        <h1 className="mt-4 max-w-4xl text-balance text-[2.6rem] leading-[1.02] text-cream sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-cream/78 sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
