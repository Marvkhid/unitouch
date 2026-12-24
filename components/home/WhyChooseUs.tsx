import Image from "next/image";
import { HeartHandshake, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    icon: Sparkles,
    title: "A full self-care menu",
    text: "Spa, body care, nails, lashes, hair, grooming, makeup, gele and skincare — book one service or build a full day across the house.",
  },
  {
    icon: HeartHandshake,
    title: "Your comfort leads",
    text: "Pressure, products and pace are checked with you. If something does not suit your skin or hair, we say so before we start.",
  },
  {
    icon: ShieldCheck,
    title: "Clean tools, clear standards",
    text: "Tools are sanitised or replaced between guests. We are honest about what our cosmetic services can and cannot do.",
  },
  {
    icon: Leaf,
    title: "Care that goes home with you",
    text: "You leave with simple aftercare advice and the option to pick up the same products from our shop, so results last.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(110%_90%_at_85%_10%,#5e1234_0%,#3b0d24_42%,#220714_100%)] py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-fuchsia/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[8%] top-6 h-64 w-64 rounded-full bg-gold/15 blur-[100px]" />

      <div className="container-x relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            tone="dark"
            kicker="Why UNITOUCH"
            title={
              <>
                Beauty that feels <em className="text-gradient-rose">personal</em>, every visit.
              </>
            }
            description="We are a beauty and self-care destination in Ikeja, Lagos — built around careful service, a calm space and a complete range of experiences to match your mood, your event and your everyday life."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.08}>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-soft/30 bg-cream/5 text-gold-soft">
                  <pillar.icon size={19} />
                </span>
                <h3 className="mt-4 text-[1.4rem] leading-tight text-cream">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/65">{pillar.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-panel border border-cream/10 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
            <Image
              src="/images/svc-body-care.jpg"
              alt="Smooth body care treatment in progress"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover transition-transform duration-[1200ms] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-cream/15 bg-plum/55 p-5 backdrop-blur-md">
              <p className="font-accent text-2xl tracking-[0.18em] text-gold-soft">Beauty is an experience.</p>
              <p className="mt-1 text-sm text-cream/75">Make it yours — at your pace, on your terms.</p>
            </div>
          </div>
          <div className="absolute -right-3 -top-4 hidden h-24 w-24 items-center justify-center rounded-full border border-gold-soft/40 bg-plum/85 text-center shadow-luxe backdrop-blur sm:flex">
            <span className="font-display text-[0.95rem] leading-tight text-gold-soft">
              One
              <br />
              destination
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
