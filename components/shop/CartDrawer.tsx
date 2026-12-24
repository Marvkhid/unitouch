"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/components/shop/CartProvider";
import { formatNaira } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  const orderLink = buildWhatsAppLink(
    buildOrderMessage(
      items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        size: item.size,
      })),
      subtotal
    )
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close cart"
            onClick={closeCart}
            className="absolute inset-0 bg-plum/60 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="relative flex h-full w-full max-w-md flex-col bg-cream shadow-[0_0_80px_rgba(43,10,27,0.5)] sm:rounded-l-panel"
          >
            <div className="flex items-center justify-between border-b border-plum/10 px-6 py-5">
              <div>
                <p className="kicker text-rose-deep">Your bag</p>
                <h2 className="mt-1 text-2xl text-plum">
                  {count === 0 ? "Empty for now" : `${count} item${count === 1 ? "" : "s"}`}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-plum/15 text-plum transition-colors hover:bg-blush"
              >
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blush text-rose-deep">
                  <ShoppingBag size={26} />
                </span>
                <p className="text-ink-soft">
                  Your bag is empty. Explore skincare, lips, nails and grooming essentials in the shop.
                </p>
                <Button href="/shop" onClick={closeCart} variant="dark" size="md">
                  Browse the shop
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 rounded-tile border border-plum/8 bg-white/70 p-3"
                    >
                      <Link
                        href="/shop"
                        onClick={closeCart}
                        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-blush"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-plum">{item.name}</p>
                        {item.size && (
                          <p className="mt-0.5 text-xs text-ink-soft">{item.size}</p>
                        )}
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="flex items-center rounded-pill border border-plum/15">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name} quantity`}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="flex h-8 w-8 items-center justify-center text-plum hover:text-fuchsia"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-7 text-center text-sm font-semibold text-plum">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name} quantity`}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="flex h-8 w-8 items-center justify-center text-plum hover:text-fuchsia"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-plum">
                              {formatNaira(item.price * item.quantity)}
                            </span>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => removeItem(item.id)}
                              className="text-ink-soft transition-colors hover:text-rose"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-plum/10 bg-cream-deep/50 px-6 py-5">
                  <div className="flex items-center justify-between text-sm text-ink-soft">
                    <span>Estimated subtotal</span>
                    <span className="font-display text-2xl text-plum">{formatNaira(subtotal)}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                    This site takes no online payments. Send your bag on WhatsApp and we confirm stock,
                    delivery and payment details with you.
                  </p>
                  <a
                    href={orderLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeCart}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-pill bg-[#1fa855] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#188f48]"
                  >
                    Order on WhatsApp
                  </a>
                  <div className="mt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-ink-soft underline decoration-plum/20 underline-offset-4 hover:text-rose"
                    >
                      Clear bag
                    </button>
                    <button
                      type="button"
                      onClick={closeCart}
                      className="text-xs font-semibold text-plum underline decoration-plum/20 underline-offset-4 hover:text-fuchsia"
                    >
                      Continue shopping
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
