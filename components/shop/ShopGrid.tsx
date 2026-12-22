"use client";

import { useMemo, useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import { products, productCategories, type Product, type ProductCategoryId } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { buildOrderMessage, buildWhatsAppLink } from "@/lib/whatsapp";

type Filter = "all" | ProductCategoryId;

export function ShopGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [cart, setCart] = useState<Record<string, number>>({});

  const visibleProducts = useMemo(
    () =>
      filter === "all"
        ? products
        : products.filter((product) => product.category === filter),
    [filter]
  );

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, quantity]) => {
          const product = products.find((p) => p.id === id);
          return product ? { product, quantity } : null;
        })
        .filter((entry): entry is { product: Product; quantity: number } => entry !== null),
    [cart]
  );

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(product: Product) {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }));
  }

  function removeFromCart(id: string) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function checkoutOnWhatsApp() {
    const message = buildOrderMessage(
      cartItems.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price ?? undefined,
      }))
    );
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-32 sm:px-10 lg:px-16">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-pill px-4 py-2 text-sm transition-colors ${
            filter === "all"
              ? "bg-ink text-ivory"
              : "border border-ink/15 text-ink-soft hover:border-ink/30"
          }`}
        >
          All products
        </button>
        {productCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setFilter(category.id)}
            className={`rounded-pill px-4 py-2 text-sm transition-colors ${
              filter === category.id
                ? "bg-ink text-ivory"
                : "border border-ink/15 text-ink-soft hover:border-ink/30"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 lg:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>

      {totalCount > 0 && (
        <div className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-xl rounded-panel border border-ink/10 bg-ivory/95 p-4 shadow-xl backdrop-blur sm:inset-x-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-ink">
              <ShoppingBag size={18} className="text-rose-gold-dark" />
              {totalCount} item{totalCount > 1 ? "s" : ""} in your order
            </div>
            <button
              type="button"
              onClick={checkoutOnWhatsApp}
              className="rounded-pill bg-rose-gold px-5 py-2 text-sm font-medium text-ivory hover:bg-rose-gold-dark"
            >
              Order via WhatsApp
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {cartItems.map((item) => (
              <span
                key={item.product.id}
                className="flex items-center gap-1.5 rounded-pill bg-champagne/60 px-3 py-1 text-xs text-ink-soft"
              >
                {item.product.name} × {item.quantity}
                <button
                  type="button"
                  aria-label={`Remove ${item.product.name}`}
                  onClick={() => removeFromCart(item.product.id)}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
