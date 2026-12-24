import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function OurStory() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-blush blur-[100px]" />
      <div className="container-x relative">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHeading
              kicker="Our story"
              title={
                <>
                  A place to pause, and a place to <em className="text-rose-deep">become.</em>
                </>
              }
            />
            <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-ink-soft sm:text-[1.05rem]">
              <p>
                UNITOUCH was built around a simple idea: beauty is not a quick transaction. It is an
                experience — the quiet of a treatment room, the care in a therapist&apos;s hands, the
                confidence of a finished look, and the small daily rituals that keep you feeling like
                yourself.
              </p>
              <p>
                We bring spa treatments, body care, nails, lashes, unisex salon and grooming, professional
                and bridal makeup, gele, facials, lip care and skin consultations together in one
                destination in Ikeja, Lagos. Alongside the chair and the treatment bed, our shop carries
                the products and tools we trust for everyday care at home.
              </p>
              <p>
                Our team keeps things warm, unhurried and honest. We ask before we assume. We explain what
                a service can and cannot do. And we make sure every guest — whatever their skin tone, hair
                texture, gender or budget — feels welcome and looked after.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { value: "12", label: "Experiences across spa, beauty and grooming" },
                { value: "1", label: "Destination in Ikeja, Lagos" },
                { value: "₦", label: "Shop prices in naira, confirmed on WhatsApp" },
              ].map((item, index) => (
                <Reveal
                  key={item.label}
                  delay={index * 0.08}
                  className="rounded-panel border border-plum/8 bg-white/65 p-5"
                >
                  <p className="font-display text-4xl leading-none text-rose-deep">{item.value}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">{item.label}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-panel shadow-luxe">
              <Image
                src="/images/spa-interior.jpg"
                alt="Calm UNITOUCH treatment room with a prepared bed"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-[1200ms] hover:scale-105"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-panel shadow-luxe">
              <Image
                src="/images/gal-hair.jpg"
                alt="Barber shaping a client's hair in a warm salon"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover transition-transform duration-[1200ms] hover:scale-105"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-panel shadow-luxe">
              <Image
                src="/images/brand-still-life.jpg"
                alt="UNITOUCH serum bottles on a gold tray with rose petals"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover transition-transform duration-[1200ms] hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
