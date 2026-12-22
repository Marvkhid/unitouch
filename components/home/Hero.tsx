import { Drizzle } from "@/components/effects/Drizzle";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

const floatingLabels = [
  "Beauty & skincare",
  "Spa & relaxation",
  "Nail & hair care",
  "Beauty products",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush/60 via-ivory to-ivory pb-24 pt-36 sm:pt-44">
      <Drizzle density={45} />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <Reveal>
          <div>
            <h1 className="text-balance text-4xl font-normal leading-[1.08] text-ink sm:text-5xl md:text-6xl">
              Beauty, wellness &amp; self-care, redefined.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft md:text-lg">
              Discover a world of beauty, relaxation and personal care at
              UNITOUCH. From rejuvenating spa treatments and professional
              salon services to premium skincare and beauty essentials, we
              bring everything you need to look good, feel confident and
              experience exceptional care.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/services">Explore our services</Button>
              <Button href="/contact" variant="secondary">
                Book your experience
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {floatingLabels.map((label) => (
                <span
                  key={label}
                  className="rounded-pill border border-ink/10 bg-white/50 px-4 py-2 text-xs text-ink-soft"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            <PhotoFrame
              alt="UNITOUCH editorial campaign portrait"
              aspect="aspect-[4/5]"
              tone="blush"
              priority
              className="relative z-10"
            />
            <PhotoFrame
              alt="UNITOUCH skincare detail"
              aspect="aspect-square"
              tone="champagne"
              className="absolute -bottom-10 -left-10 z-20 hidden w-40 sm:block md:w-48"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
