import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutTeaser() {
  return (
    <section id="discover" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-blush blur-[90px]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-panel shadow-luxe sm:aspect-[5/5]">
            <Image
              src="/images/spa-lounge.jpg"
              alt="Warm lounge at UNITOUCH with arched mirrors and soft chairs"
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover transition-transform duration-[1200ms] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/45 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-6 -right-2 hidden w-52 overflow-hidden rounded-panel border-4 border-cream shadow-luxe sm:block">
            <div className="relative aspect-square">
              <Image
                src="/images/gal-nails.jpg"
                alt="Deep plum nail art"
                fill
                sizes="208px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="absolute -left-3 top-6 rounded-2xl bg-plum/90 px-4 py-3 text-cream shadow-luxe backdrop-blur sm:-left-6">
            <p className="font-accent text-2xl tracking-[0.2em] text-gold-soft">UNITOUCH</p>
            <p className="mt-0.5 text-[0.68rem] uppercase tracking-[0.2em] text-cream/70">Ikeja, Lagos</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            kicker="The UNITOUCH experience"
            title={
              <>
                One destination for the way you want to <em className="text-rose-deep">look and feel.</em>
              </>
            }
            description="UNITOUCH brings spa treatments, salon and grooming services, makeup, nails, lashes, skincare and everyday beauty essentials under one roof. Come for one appointment or settle in for a full day of care."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Care, not a conveyor belt",
                text: "Every appointment starts with a short conversation, so your treatment fits your body, skin and hair.",
              },
              {
                title: "A calm, private space",
                text: "Warm rooms, soft light and a team that keeps things unhurried from start to finish.",
              },
              {
                title: "Skilled hands, clean tools",
                text: "Tools are sanitised or replaced between guests, and we tell you honestly when a service is not right for you.",
              },
              {
                title: "A shop that matches the chair",
                text: "Take home the products we use and recommend, from skincare to grooming tools and lip colour.",
              },
            ].map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="rounded-panel border border-plum/8 bg-white/65 p-5"
              >
                <p className="font-display text-xl text-plum">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-8">
            <Button href="/about" variant="dark" size="lg">
              Our story
              <ArrowUpRight size={17} />
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
