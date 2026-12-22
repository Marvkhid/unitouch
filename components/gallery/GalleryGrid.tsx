"use client";

import { useMemo, useState } from "react";
import { galleryItems, galleryCategories, type GalleryCategoryId } from "@/data/gallery";
import { GalleryTile } from "@/components/gallery/GalleryTile";

type Filter = "all" | GalleryCategoryId;

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("all");

  const visibleItems = useMemo(
    () =>
      filter === "all"
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter]
  );

  return (
    <div className="mx-auto max-w-6xl px-6 pb-28 sm:px-10 lg:px-16">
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
          All
        </button>
        {galleryCategories.map((category) => (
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

      <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {visibleItems.map((item, index) => (
          <GalleryTile key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}
