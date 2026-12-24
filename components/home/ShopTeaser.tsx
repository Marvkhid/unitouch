import { ArrowRight } from "lucide-react";
import { featuredProducts, productCategories } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/shop/ProductCard";

export function ShopTeaser() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="The shop"
            title={
              <>
                Take the glow <em className="text-rose-deep">home with you.</em>
              </>
            }
            description="Curated skincare, lip colour, nail tools and grooming essentials — the same kind of products we reach for in the treatment room. Add to your bag and order on WhatsApp."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button href="/shop" variant="outline" size="lg">
              Shop all products
              <ArrowRight size={17} />
            </Button>
          </Reveal>
        </div>

        <div className="mt-9 flex flex-wrap gap-2.5">
          {productCategories.map((category) => (
            <a
              key={category.id}
              href={`/shop?category=${category.id}`}
              className="kicker rounded-pill border border-plum/12 bg-white/60 px-4 py-2.5 !text-[0.62rem] !tracking-[0.18em] text-plum transition-all hover:border-fuchsia hover:bg-blush/60 hover:text-fuchsia-deep"
            >
              {category.label}
            </a>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.id} delay={(index % 3) * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-ink-soft">
          Prices are illustrative and shown in Nigerian naira (₦). We confirm the final price on WhatsApp.
        </p>
      </div>
    </section>
  );
}
