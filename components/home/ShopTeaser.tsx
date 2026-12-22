import { products } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/shop/ProductCard";

export function ShopTeaser() {
  const featured = products.slice(0, 4);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:px-16">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          title="Your beauty essentials, all in one place"
          description="Browse a curated collection of beauty, skincare, grooming and personal-care products."
        />
        <Button href="/shop" variant="secondary" className="shrink-0">
          Visit the shop
        </Button>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
