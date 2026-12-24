import { HeartHandshake, Leaf, ListCheck, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const commitments = [
  {
    icon: HeartHandshake,
    title: "Make everyone feel welcome",
    text: "Every skin tone, hair texture, gender and body. Our team asks about your preferences and comfort before any service starts.",
  },
  {
    icon: ShieldCheck,
    title: "Be honest about what we do",
    text: "Our facials and skin consultations are cosmetic. We do not claim medical treatment or resident medical staff, and we refer you on when a concern needs a doctor.",
  },
  {
    icon: ListCheck,
    title: "Keep things clean and clear",
    text: "Tools are sanitised or replaced between guests. Prices, timings and what a service includes are explained before you commit.",
  },
  {
    icon: Leaf,
    title: "Care for the result after you leave",
    text: "Every service ends with simple aftercare advice. If a product or habit will help the result last, we will tell you — and you decide.",
  },
];

export function Commitments() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(110%_90%_at_10%_10%,#5e1234_0%,#3b0d24_45%,#220714_100%)] py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute -right-16 top-10 h-96 w-96 rounded-full bg-fuchsia/20 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          tone="dark"
          align="center"
          kicker="Our commitments"
          title={
            <>
              What you can <em className="text-gradient-rose">expect from us.</em>
            </>
          }
          description="These are the standards we hold ourselves to on every visit."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {commitments.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.08}
              className="rounded-panel border border-cream/12 bg-cream/[0.06] p-6 backdrop-blur-sm sm:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-soft/30 bg-cream/5 text-gold-soft">
                <item.icon size={19} />
              </span>
              <h3 className="mt-4 text-[1.5rem] leading-tight text-cream">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cream/65">{item.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl rounded-panel border border-gold-soft/25 bg-plum/40 p-5 text-center text-xs leading-relaxed text-cream/55">
          This page does not list awards, certifications, years of experience, staff counts or client
          numbers. Those details are added only when the business supplies verified information.
        </Reveal>
      </div>
    </section>
  );
}
