"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";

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
          className="fixed inset-0 z-[60] flex flex-col bg-ivory/97 px-6 pt-6 backdrop-blur-md lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xl italic text-ink">
              UNITOUCH
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="mt-16 flex flex-1 flex-col gap-6">
            {links.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index, duration: 0.3 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={`font-display text-3xl ${
                    currentPath === link.href
                      ? "text-rose-gold-dark italic"
                      : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="mb-10">
            <Button href="/contact" onClick={onClose} className="w-full">
              Book an appointment
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
