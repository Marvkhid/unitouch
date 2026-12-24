"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/shop/CartProvider";

/** Small confirmation that appears after a product is added to the bag. */
export function CartToast() {
  const { toast, openCart, count } = useCart();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[65] flex justify-center px-4 sm:bottom-8 sm:justify-end sm:px-8">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-pill bg-plum py-2.5 pl-3 pr-2.5 text-cream shadow-[0_24px_50px_-18px_rgba(43,10,27,0.7)]"
            role="status"
            aria-live="polite"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-fuchsia text-white">
              <Check size={16} />
            </span>
            <span className="max-w-[13rem] truncate text-sm">
              <span className="font-semibold">Added:</span> {toast.name}
            </span>
            <button
              type="button"
              onClick={openCart}
              className="flex items-center gap-1.5 rounded-pill bg-cream/12 px-3.5 py-2 text-xs font-semibold text-gold-soft transition-colors hover:bg-cream/20"
            >
              <ShoppingBag size={13} />
              View bag ({count})
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
