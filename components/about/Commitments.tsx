import { BadgeCheck, Heart, ShieldCheck, Gem, Smile, Sparkle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const commitments = [
  {
    icon: BadgeCheck,
    title: "Professional service delivery",
    text: "Treatments are performed to a consistent, professional standard, every time.",
  },
  {
    icon: Heart,
    title: "Personalised experiences",
    text: "A short consultation shapes every visit around your preferences and concerns.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene and cleanliness",
    text: "Treatment spaces and tools are carefully maintained between every client.",
  },
  {
    icon: Gem,
    title: "Quality beauty products",
    text: "What we use on you, and what we sell, is chosen with the same care.",
  },
  {
    icon: Smile,
    title: "Customer satisfaction",
    text: "We'd rather take the extra few minutes than rush a finish you're not happy with.",
  },
  {
    icon: Sparkle,
    title: "A welcoming environment",
    text: "A calm, relaxing space designed around how you want to feel while you're here.",
  },
];

export function Commitments() {
  return (
    <section className="bg-champagne/30 px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          title="What we hold ourselves to"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((item) => (
            <div key={item.title}>
              <item.icon size={26} className="text-rose-gold-dark" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-xl text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
