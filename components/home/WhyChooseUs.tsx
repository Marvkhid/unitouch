import { Layers, BadgeCheck, Gem, Users, ShieldCheck, Heart } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: Layers,
    title: "One destination",
    text: "Beauty, spa, grooming and skincare under one roof, so you're not juggling five different bookings.",
  },
  {
    icon: BadgeCheck,
    title: "Professional care",
    text: "Every treatment is detail-led, from the first consultation to the final finish.",
  },
  {
    icon: Gem,
    title: "Quality products",
    text: "Beauty and grooming essentials chosen with the same care as our treatments.",
  },
  {
    icon: Users,
    title: "Open to everyone",
    text: "Grooming and beauty solutions built for every client, with no gendered pricing split.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene first",
    text: "Clean, carefully maintained treatment spaces, on every single visit.",
  },
  {
    icon: Heart,
    title: "A welcoming space",
    text: "An environment designed around how you actually want to feel while you're here.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:px-16">
      <SectionHeading
        align="center"
        title="Why clients choose UNITOUCH"
        className="mx-auto"
      />

      <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason) => (
          <div key={reason.title}>
            <reason.icon size={26} className="text-rose-gold-dark" strokeWidth={1.5} />
            <h3 className="mt-4 font-display text-xl text-ink">
              {reason.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {reason.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
