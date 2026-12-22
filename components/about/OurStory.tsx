import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function OurStory() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10 sm:px-10 lg:px-16">
      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-balance font-display text-3xl font-normal text-ink sm:text-4xl">
            A touch of beauty. A world of confidence.
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-soft md:text-lg">
            <p>
              UNITOUCH exists for a simple reason: beauty, wellness and
              personal care shouldn&apos;t be scattered across five different
              appointments in five different places. We bring professional
              treatments, personal grooming and quality beauty essentials
              together, so a single visit can cover what used to take a
              week of errands.
            </p>
            <p>
              Every service here is built around the same standards —
              genuine attention to detail, careful hygiene, and treatment
              that&apos;s shaped around you rather than a fixed script. Whether
              you&apos;re here for an hour of relaxation, a full beauty
              transformation, or simply to pick up skincare essentials, the
              experience is designed to feel considered from the moment you
              walk in.
            </p>
          </div>
        </div>

        <div className="relative mx-auto max-w-sm lg:max-w-none">
          <PhotoFrame
            alt="UNITOUCH reception and lounge"
            aspect="aspect-[4/5]"
            tone="blush"
          />
          <PhotoFrame
            alt="Beauty product display"
            aspect="aspect-square"
            tone="burgundy"
            className="absolute -bottom-8 -right-8 z-10 hidden w-36 sm:block md:w-44"
          />
        </div>
      </div>
    </section>
  );
}
