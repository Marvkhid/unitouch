"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { Drizzle } from "@/components/effects/Drizzle";
import { Button } from "@/components/ui/Button";
import { serviceCategories } from "@/data/services";

// Floating chips sit on the right side of the frame, clear of the headline on
// the left and around the model's face.
const floatChips = [
  { label: "Nails & Nail Art", id: "manicure", className: "right-[4%] top-[13%] hidden lg:flex" },
  { label: "Eyelash Extensions", id: "eyelash-extensions", className: "right-[24%] top-[49%] hidden xl:flex" },
  { label: "Spa & Massage", id: "spa-massage", className: "right-[5%] bottom-[31%] hidden lg:flex" },
  { label: "Bridal Makeup", id: "bridal-makeup", className: "right-[12%] bottom-[11%] hidden lg:flex" },
  { label: "Gele", id: "gele", className: "right-[46%] bottom-[9%] hidden xl:flex" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-plum sm:items-center"
    >
      {/* Full-bleed photograph under all text */}
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -z-20">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero-editorial.jpg"
            alt="Model with glowing skin in a satin robe against a warm plum backdrop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_22%] sm:object-[68%_25%]"
          />
        </motion.div>
      </motion.div>

      {/* Atmosphere: gradients, glow and grain of floating light */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,5,15,0.94)_0%,rgba(43,10,27,0.82)_34%,rgba(94,18,52,0.42)_62%,rgba(224,33,122,0.12)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_85%_30%,rgba(240,207,155,0.18)_0%,transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-plum via-plum/70 to-transparent" />
      <div className="ambient-float pointer-events-none absolute -left-20 top-10 -z-10 h-[26rem] w-[26rem] rounded-full bg-fuchsia/25 blur-[130px]" />
      <div className="ambient-float pointer-events-none absolute bottom-10 right-[10%] -z-10 h-72 w-72 rounded-full bg-rose/30 blur-[110px] [animation-delay:-4s]" />
      <Drizzle density={48} />

      {/* Floating service indicators */}
      {floatChips.map((chip, index) => (
        <motion.a
          key={chip.id}
          href={`/services#${chip.id}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + index * 0.16, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.05 }}
          className={`glass-chip absolute z-20 items-center gap-2 rounded-pill px-4 py-2.5 text-xs font-medium text-cream/95 ${chip.className} ${
            reduce ? "" : "animate-[ut-float_8s_ease-in-out_infinite]"
          }`}
          style={{ animationDelay: `${index * -1.6}s` }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold-soft shadow-[0_0_10px_2px_rgba(240,207,155,0.7)]" />
          {chip.label}
          <ArrowUpRight size={13} className="text-gold-soft" />
        </motion.a>
      ))}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10 w-full pb-24 pt-36 sm:pb-20 sm:pt-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="kicker flex items-center gap-3 text-gold-soft"
        >
          <span className="h-px w-8 bg-gold-soft/70" />
          Ikeja, Lagos · Spa · Beauty · Grooming · Shop
        </motion.p>

        <h1 className="mt-6 max-w-5xl text-balance text-[2.75rem] leading-[0.98] tracking-[-0.015em] text-cream sm:text-[4.6rem] lg:text-[5.8rem] xl:text-[6.6rem]">
          {["BEAUTY IS AN", "EXPERIENCE."].map((line, lineIndex) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.45 + lineIndex * 0.14, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {line}
              </motion.span>
            </span>
          ))}
          <span className="block overflow-hidden pb-2">
            <motion.span
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.72, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-gradient-rose block font-display italic"
            >
              MAKE IT YOURS.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.8 }}
          className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-cream/80 sm:text-lg"
        >
          From restorative spa treatments and professional beauty services to skincare, personal grooming
          and everyday beauty essentials, UNITOUCH brings your complete self-care experience together in
          one destination.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <Button href="/services" size="lg" className="px-7 sm:px-9">
            Discover UNITOUCH
            <ArrowUpRight size={17} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Button>
          <Button href="/contact" size="lg" variant="outline-light">
            Book an Experience
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.9 }}
          className="mt-10 flex items-center gap-5 text-xs text-cream/60"
        >
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-soft opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-soft" />
            </span>
            {serviceCategories.length} experiences, one destination
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#discover"
        aria-label="Scroll to discover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/65 transition-colors hover:text-cream sm:flex"
      >
        <span className="kicker !text-[0.58rem] !tracking-[0.32em]">Scroll</span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-cream/35 p-1.5">
          <motion.span
            animate={reduce ? undefined : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-gold-soft"
          />
        </span>
        <ArrowDown size={14} className="opacity-60" />
      </motion.a>
    </section>
  );
}
