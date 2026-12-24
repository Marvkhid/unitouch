"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/faq";

type Props = {
  items: FaqItem[];
  tone?: "light" | "dark";
};

export function Faq({ items, tone = "light" }: Props) {
  const [open, setOpen] = useState<number | null>(0);
  const dark = tone === "dark";

  return (
    <div className="divide-y divide-current/10">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div
            key={item.question}
            className={dark ? "divide-cream/15 border-b border-cream/15" : "border-b border-plum/10"}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-6 py-5 text-left"
            >
              <span
                className={`font-display text-xl leading-snug sm:text-2xl ${
                  dark ? "text-cream" : "text-plum"
                }`}
              >
                {item.question}
              </span>
              <span
                className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                  dark
                    ? "border-cream/25 text-gold-soft"
                    : "border-plum/15 text-rose-deep"
                } ${isOpen ? "rotate-45" : ""}`}
              >
                <Plus size={16} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={`max-w-3xl pb-6 pr-10 text-sm leading-relaxed sm:text-base ${
                      dark ? "text-cream/70" : "text-ink-soft"
                    }`}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
