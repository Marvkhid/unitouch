"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, productCategories, type ProductCategoryId } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const sortLabels: Record<SortKey, string> = {
  featured: "Featured first",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name: A to Z",
};

export function ShopGrid() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category");
  const initialCategory: ProductCategoryId | "all" =
    productCategories.some((category) => category.id === paramCategory)
      ? (paramCategory as ProductCategoryId)
      : "all";

  const [category, setCategory] = useState<ProductCategoryId | "all">(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      if (!matchesCategory) return false;
      if (!needle) return true;
      const categoryLabel =
        productCategories.find((item) => item.id === product.category)?.label ?? "";
      return [product.name, product.tagline, product.description, product.size ?? "", categoryLabel]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });

    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return sorted;
  }, [category, query, sort]);

  const activeCategory = productCategories.find((item) => item.id === category);

  return (
    <div>
      {/* Filter bar */}
      <div className="rounded-panel border border-plum/8 bg-white/70 p-5 shadow-[0_24px_60px_-40px_rgba(43,10,27,0.45)] backdrop-blur sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={`rounded-pill px-4 py-2.5 text-sm font-semibold transition-all ${
                category === "all"
                  ? "bg-gradient-to-r from-fuchsia to-rose-deep text-cream shadow-[0_12px_26px_-14px_rgba(224,33,122,0.9)]"
                  : "border border-plum/12 bg-cream text-plum hover:border-fuchsia hover:text-fuchsia-deep"
              }`}
            >
              All products
            </button>
            {productCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                aria-pressed={category === item.id}
                className={`rounded-pill px-4 py-2.5 text-sm font-semibold transition-all ${
                  category === item.id
                    ? "bg-gradient-to-r from-fuchsia to-rose-deep text-cream shadow-[0_12px_26px_-14px_rgba(224,33,122,0.9)]"
                    : "border border-plum/12 bg-cream text-plum hover:border-fuchsia hover:text-fuchsia-deep"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1 sm:w-64">
              <span className="sr-only">Search products</span>
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products…"
                className="w-full rounded-pill border border-plum/12 bg-cream py-2.5 pl-10 pr-4 text-sm text-plum placeholder:text-ink-soft/70 focus:border-fuchsia focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft hover:text-rose"
                >
                  <X size={15} />
                </button>
              )}
            </label>

            <label className="relative">
              <span className="sr-only">Sort products</span>
              <SlidersHorizontal
                size={15}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft"
              />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="w-full appearance-none rounded-pill border border-plum/12 bg-cream py-2.5 pl-10 pr-9 text-sm text-plum focus:border-fuchsia focus:outline-none sm:w-56"
              >
                {(Object.keys(sortLabels) as SortKey[]).map((key) => (
                  <option key={key} value={key}>
                    {sortLabels[key]}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft">
                ▾
              </span>
            </label>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-plum/8 pt-4 text-sm text-ink-soft">
          <p>
            Showing <span className="font-semibold text-plum">{filtered.length}</span> of {products.length}{" "}
            products
            {activeCategory ? ` in ${activeCategory.label}` : ""}
            {query.trim() ? ` for “${query.trim()}”` : ""}
          </p>
          {(category !== "all" || query.trim() || sort !== "featured") && (
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setQuery("");
                setSort("featured");
              }}
              className="text-xs font-semibold text-rose-deep underline decoration-rose-deep/30 underline-offset-4 hover:text-fuchsia"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {activeCategory && (
        <p className="mt-5 text-sm italic text-ink-soft">{activeCategory.blurb}</p>
      )}

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-panel border border-dashed border-plum/20 bg-white/50 px-6 py-16 text-center">
          <p className="font-display text-3xl text-plum">No products match that search.</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-ink-soft">
            Try a different word, or clear the filters to see the full range.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
              setSort("featured");
            }}
            className="mt-6 rounded-pill bg-plum px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-fuchsia"
          >
            Show all products
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
