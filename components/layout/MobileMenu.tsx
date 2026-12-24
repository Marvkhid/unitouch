"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/data/site";

type Props = {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
  currentPath: string;
};

export function MobileMenu({ open, onClose, links, currentPath }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[radial-gradient(120%_90%_at_85%_0%,#7d1548_0%,#3b0d24_45%,#1f0612_100%)] px-6 pb-10 pt-6 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <Logo variant="light" onClick={onClose} />
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mt-14 flex flex-1 flex-col gap-1">
            {links.map((link, index) => {
              const active =
                link.href === "/" ? currentPath === "/" : currentPath.startsWith(link.href);
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`flex items-center justify-between border-b border-cream/10 py-4 font-display text-[2rem] leading-none transition-colors ${
                      active ? "italic text-gold-soft" : "text-cream hover:text-blush-deep"
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight size={22} className="opacity-50" />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="mt-10 space-y-3">
            <Button href="/contact" onClick={onClose} className="w-full" size="lg">
              Book an Experience
            </Button>
            <p className="text-center text-xs leading-relaxed text-cream/55">
              {site.address.line2}, {site.address.country} · {site.phone}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
