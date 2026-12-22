import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Button } from "@/components/ui/Button";

export function AboutTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:px-16">
      <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <PhotoFrame
          alt="UNITOUCH treatment room"
          aspect="aspect-[5/6]"
          tone="champagne"
        />

        <div>
          <h2 className="text-balance text-3xl font-normal text-ink sm:text-4xl">
            A touch of beauty. A world of confidence.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
            UNITOUCH brings professional treatments, personal grooming and
            beauty essentials together under one roof. Every visit is built
            around hygiene, genuine attention to detail and a calm,
            welcoming environment — whether you&apos;re here for an hour of
            relaxation or a full beauty transformation.
          </p>
          <ul className="mt-8 grid gap-3 text-sm text-ink-soft sm:grid-cols-2">
            <li>Professional service delivery</li>
            <li>Personalised beauty experiences</li>
            <li>Hygiene and cleanliness</li>
            <li>Quality beauty products</li>
          </ul>
          <div className="mt-9">
            <Button href="/about" variant="secondary">
              More about UNITOUCH
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
