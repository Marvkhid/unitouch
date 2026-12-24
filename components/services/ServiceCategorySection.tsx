"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Info,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { ServiceCategory } from "@/data/services";
import { CategoryIcon } from "@/components/services/CategoryIcon";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { buildBookingMessage, buildWhatsAppLink } from "@/lib/whatsapp";

type Props = {
  service: ServiceCategory;
  index: number;
};

function DetailBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-tile border border-plum/8 bg-cream/70 p-4">
      <p className="kicker !text-[0.6rem] text-rose-deep">{title}</p>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

export function ServiceCategorySection({ service, index }: Props) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const flipped = index % 2 === 1;
  const bookingHref = `/contact?service=${encodeURIComponent(service.label)}`;
  const whatsappHref = buildWhatsAppLink(
    buildBookingMessage({ service: service.label, name: "", phone: "" }).replace(
      /Name: \nPhone: \s*$/,
      ""
    )
  );

  return (
    <section
      id={service.id}
      className={`relative scroll-mt-28 overflow-hidden py-14 sm:py-20 ${
        index % 3 === 0 ? "bg-cream" : index % 3 === 1 ? "bg-cream-deep/55" : "bg-cream"
      }`}
    >
      <div className="container-x">
        <div
          className={`grid items-start gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 ${
            flipped ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Image panel */}
          <Reveal className="relative">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-panel bg-plum shadow-luxe sm:aspect-[5/5] lg:sticky lg:top-24">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/5 to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-pill bg-cream/90 px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-rose-deep backdrop-blur">
                <CategoryIcon name={service.icon} size={13} />
                {service.number} / 12
              </div>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-[1.9rem] leading-none text-cream sm:text-[2.3rem]">
                    {service.number}
                  </p>
                  <p className="mt-1.5 font-display text-[1.35rem] italic leading-tight text-gold-soft">
                    {service.tagline}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia to-rose-deep text-cream shadow-[0_14px_30px_-14px_rgba(224,33,122,0.9)]">
                  <CategoryIcon name={service.icon} size={19} />
                </span>
                <p className="kicker text-rose-deep">Experience {service.number}</p>
              </div>
              <h2 className="mt-4 text-balance text-[2.2rem] leading-[1.04] text-plum sm:text-[2.9rem]">
                {service.label}
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft sm:text-[1.05rem]">
                {service.intro}
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {service.involves.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush text-rose-deep">
                      <Check size={12} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {service.variations.slice(0, 3).map((variation) => (
                  <span
                    key={variation}
                    className="rounded-pill border border-plum/10 bg-white/60 px-3.5 py-1.5 text-xs text-plum/85"
                  >
                    {variation}
                  </span>
                ))}
                {service.variations.length > 3 && (
                  <span className="rounded-pill bg-blush px-3.5 py-1.5 text-xs font-semibold text-rose-deep">
                    +{service.variations.length - 3} more
                  </span>
                )}
              </div>
            </Reveal>

            {service.note && (
              <Reveal delay={0.05} className="mt-6">
                <div className="flex gap-3.5 rounded-panel border border-gold/40 bg-[#fdf6ea] p-4 sm:p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/20 text-[#8a5a12]">
                    <Info size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#6c450b]">Please note</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#6c450b]/80">{service.note}</p>
                  </div>
                </div>
              </Reveal>
            )}

            <Reveal delay={0.08} className="mt-6">
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls={`details-${service.id}`}
                className="flex w-full items-center justify-between gap-4 rounded-panel border border-plum/12 bg-white/75 px-5 py-4 text-left transition-colors hover:border-fuchsia/50 hover:bg-white"
              >
                <span>
                  <span className="block font-display text-xl text-plum">
                    {open ? "Hide the full details" : "See the full experience"}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-soft">
                    Process, what to expect, variations, preparation and aftercare
                  </span>
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-plum text-cream transition-transform duration-300 ${
                    open ? "rotate-180 bg-fuchsia" : ""
                  }`}
                >
                  <ChevronDown size={17} />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={`details-${service.id}`}
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 grid gap-3.5">
                      <DetailBlock title="The process">
                        <ol className="grid gap-3 sm:grid-cols-2">
                          {service.process.map((step, stepIndex) => (
                            <li key={step.title} className="flex gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-plum font-display text-sm text-gold-soft">
                                {stepIndex + 1}
                              </span>
                              <div>
                                <p className="text-sm font-semibold text-plum">{step.title}</p>
                                <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{step.text}</p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </DetailBlock>

                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <DetailBlock title="What to expect">
                          <ul className="space-y-2">
                            {service.expect.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-ink/85">
                                <Sparkles size={13} className="mt-1 shrink-0 text-fuchsia" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </DetailBlock>

                        <DetailBlock title="Options & variations">
                          <ul className="space-y-2">
                            {service.variations.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-ink/85">
                                <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </DetailBlock>

                        <DetailBlock title="Before your visit">
                          <ul className="space-y-2">
                            {service.preparation.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-ink/85">
                                <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </DetailBlock>

                        <DetailBlock title="Aftercare">
                          <ul className="space-y-2">
                            {service.aftercare.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-ink/85">
                                <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </DetailBlock>
                      </div>

                      <DetailBlock title="Suited to">
                        <div className="flex flex-wrap gap-2">
                          {service.suitableFor.map((item) => (
                            <span
                              key={item}
                              className="rounded-pill bg-white px-3.5 py-1.5 text-xs text-plum/85 ring-1 ring-plum/8"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </DetailBlock>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>

            <Reveal delay={0.1} className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={bookingHref} size="md">
                Book this experience
                <ArrowUpRight size={16} />
              </Button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-pill border border-plum/18 px-6 py-3 text-sm font-semibold text-plum transition-all hover:-translate-y-0.5 hover:border-[#1fa855] hover:text-[#188f48]"
              >
                <MessageCircle size={16} />
                Ask on WhatsApp
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
