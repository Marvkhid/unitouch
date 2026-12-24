"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Eye, Minus, Plus, ShoppingBag, X } from "lucide-react";
import type { Product } from "@/data/products";
import { getCategoryLabel } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { useCart } from "@/components/shop/CartProvider";

type Props = {
  product: Product;
  /** "shop" shows full card; "compact" is a slim row card */
  variant?: "shop" | "compact";
};

export function ProductCard({ product, variant = "shop" }: Props) {
  const { addItem } = useCart();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1400);
    return () => clearTimeout(timer);
  }, [justAdded]);

  useEffect(() => {
    if (!detailsOpen) return;
    setQuantity(1);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDetailsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detailsOpen]);

  const handleAdd = (count = 1) => {
    addItem(product, count);
    setJustAdded(true);
    setDetailsOpen(false);
  };

  if (variant === "compact") {
    return (
      <>
        <article className="group flex items-center gap-4 rounded-panel border border-plum/8 bg-white/70 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-luxe">
          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="relative h-24 w-24 shrink-0 overflow-hidden rounded-tile bg-blush"
            aria-label={`View details for ${product.name}`}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="96px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
          <div className="min-w-0 flex-1">
            <p className="kicker !text-[0.58rem] text-rose-deep">{getCategoryLabel(product.category)}</p>
            <h3 className="mt-1 truncate text-xl text-plum">{product.name}</h3>
            <p className="mt-0.5 text-xs text-ink-soft">{product.size}</p>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="font-semibold text-plum">{formatNaira(product.price)}</span>
              <button
                type="button"
                onClick={() => handleAdd(1)}
                className="inline-flex items-center gap-1.5 rounded-pill bg-plum px-3.5 py-2 text-xs font-semibold text-cream transition-colors hover:bg-fuchsia"
              >
                {justAdded ? <Check size={13} /> : <ShoppingBag size={13} />}
                {justAdded ? "Added" : "Add"}
              </button>
            </div>
          </div>
        </article>
        <ProductModal product={product} open={detailsOpen} onClose={() => setDetailsOpen(false)} onAdd={handleAdd} />
      </>
    );
  }

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-panel border border-plum/8 bg-white/75 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe">
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          className="relative block aspect-square w-full overflow-hidden bg-blush text-left"
          aria-label={`View details for ${product.name}`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-plum/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute left-3 top-3 rounded-pill bg-cream/90 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-rose-deep backdrop-blur">
            {getCategoryLabel(product.category)}
          </span>
          {!product.inStock && (
            <span className="absolute right-3 top-3 rounded-pill bg-plum/85 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-cream">
              Out of stock
            </span>
          )}
          <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-cream/95 text-plum opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Eye size={16} />
          </span>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[1.35rem] leading-tight text-plum">{product.name}</h3>
          </div>
          <p className="mt-1 text-xs text-ink-soft">{product.size}</p>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">{product.tagline}</p>

          <div className="mt-4 flex items-end justify-between gap-3 pt-1">
            <div>
              <p className="kicker !text-[0.55rem] text-ink-soft/70">Price</p>
              <p className="font-display text-[1.7rem] leading-none text-plum">
                {formatNaira(product.price)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDetailsOpen(true)}
                className="flex h-10 items-center justify-center rounded-pill border border-plum/15 px-3.5 text-xs font-semibold text-plum transition-colors hover:border-fuchsia hover:text-fuchsia"
              >
                Details
              </button>
              <button
                type="button"
                onClick={() => handleAdd(1)}
                disabled={!product.inStock}
                aria-label={`Add ${product.name} to bag`}
                className="flex h-10 items-center gap-1.5 rounded-pill bg-gradient-to-r from-fuchsia to-rose-deep px-4 text-xs font-semibold text-cream shadow-[0_12px_26px_-14px_rgba(224,33,122,0.9)] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {justAdded ? <Check size={14} /> : <ShoppingBag size={14} />}
                {justAdded ? "Added" : "Add"}
              </button>
            </div>
          </div>
        </div>
      </article>

      <ProductModal product={product} open={detailsOpen} onClose={() => setDetailsOpen(false)} onAdd={handleAdd} />
    </>
  );
}

function ProductModal({
  product,
  open,
  onClose,
  onAdd,
}: {
  product: Product;
  open: boolean;
  onClose: () => void;
  onAdd: (quantity: number) => void;
}) {
  const [quantity, setQuantity] = useState(1);
  const total = product.price * quantity;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close product details"
            onClick={onClose}
            className="absolute inset-0 bg-plum/65 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-panel bg-cream shadow-[0_40px_90px_-30px_rgba(43,10,27,0.7)] sm:rounded-panel"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-plum shadow-md transition-colors hover:bg-white"
            >
              <X size={18} />
            </button>

            <div className="grid sm:grid-cols-[0.95fr_1.05fr]">
              <div className="relative aspect-square w-full bg-blush sm:aspect-auto sm:min-h-[30rem]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col p-6 sm:p-8">
                <p className="kicker text-rose-deep">{getCategoryLabel(product.category)}</p>
                <h2 className="mt-2 text-3xl leading-tight text-plum sm:text-[2.2rem]">{product.name}</h2>
                {product.size && <p className="mt-1.5 text-sm text-ink-soft">{product.size}</p>}
                <p className="mt-4 font-display text-3xl text-rose-deep">{formatNaira(product.price)}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{product.description}</p>

                <ul className="mt-5 space-y-2">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-ink/85">
                      <Check size={15} className="mt-0.5 shrink-0 text-fuchsia" />
                      {detail}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <div className="flex items-center rounded-pill border border-plum/15">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-10 w-10 items-center justify-center text-plum hover:text-fuchsia"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="w-8 text-center font-semibold text-plum">{quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                      className="flex h-10 w-10 items-center justify-center text-plum hover:text-fuchsia"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                  <p className="text-sm text-ink-soft">
                    Total <span className="ml-1 font-semibold text-plum">{formatNaira(total)}</span>
                  </p>
                </div>

                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={!product.inStock}
                    onClick={() => onAdd(quantity)}
                    className="inline-flex items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-fuchsia to-rose-deep px-5 py-3.5 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ShoppingBag size={16} />
                    {product.inStock ? "Add to bag" : "Out of stock"}
                  </button>
                  <a
                    href={buildWhatsAppLink(
                      buildOrderMessage([
                        {
                          name: product.name,
                          quantity,
                          price: product.price,
                          size: product.size,
                        },
                      ])
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-pill border border-plum/20 px-5 py-3.5 text-sm font-semibold text-plum transition-colors hover:border-[#1fa855] hover:text-[#188f48]"
                  >
                    Order on WhatsApp
                  </a>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                  No online payment is taken here. We confirm stock, delivery and payment with you on
                  WhatsApp.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
