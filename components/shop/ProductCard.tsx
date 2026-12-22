import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { Product } from "@/data/products";

export function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart?: (product: Product) => void;
}) {
  return (
    <div id={product.id} className="group">
      <PhotoFrame
        alt={product.name}
        aspect="aspect-square"
        tone="champagne"
        rounded="rounded-tile"
      />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg text-ink">{product.name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
            {product.description}
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm text-ink-soft">
          {product.price ?? "Price on request"}
        </span>
        {onAddToCart && (
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="rounded-pill border border-ink/15 px-4 py-1.5 text-xs text-ink transition-colors hover:border-rose-gold-dark hover:text-rose-gold-dark"
          >
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
}
