"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategoryId,
  type GalleryItem,
} from "@/data/gallery";

type Filter = GalleryCategoryId | "all";

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo<GalleryItem[]>(
    () => (filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter]
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (direction: 1 | -1) => {
      setLightbox((current) => {
        if (current === null) return current;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  const active = lightbox !== null ? items[lightbox] : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setFilter("all");
            setLightbox(null);
          }}
          aria-pressed={filter === "all"}
          className={`rounded-pill px-4 py-2.5 text-sm font-semibold transition-all ${
            filter === "all"
              ? "bg-gradient-to-r from-fuchsia to-rose-deep text-cream shadow-[0_12px_26px_-14px_rgba(224,33,122,0.9)]"
              : "border border-plum/12 bg-white/70 text-plum hover:border-fuchsia hover:text-fuchsia-deep"
          }`}
        >
          All ({galleryItems.length})
        </button>
        {galleryCategories.map((category) => {
          const count = galleryItems.filter((item) => item.category === category.id).length;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setFilter(category.id);
                setLightbox(null);
              }}
              aria-pressed={filter === category.id}
              className={`rounded-pill px-4 py-2.5 text-sm font-semibold transition-all ${
                filter === category.id
                  ? "bg-gradient-to-r from-fuchsia to-rose-deep text-cream shadow-[0_12px_26px_-14px_rgba(224,33,122,0.9)]"
                  : "border border-plum/12 bg-white/70 text-plum hover:border-fuchsia hover:text-fuchsia-deep"
              }`}
            >
              {category.label} ({count})
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-8 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((item, index) => (
            <motion.button
              layout
              key={item.id}
              type="button"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setLightbox(index)}
              aria-label={`Open image: ${item.caption}`}
              className={`group relative overflow-hidden rounded-panel bg-plum text-left ${
                item.featured ? "col-span-2 row-span-2" : "col-span-1 row-span-1 sm:row-span-1"
              }`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes={item.featured ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 50vw, 25vw"}
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />
              <span className="absolute right-3 top-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-cream/90 text-plum opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <Expand size={14} />
              </span>
              <span className="absolute inset-x-0 bottom-0 block p-3.5 sm:p-4">
                <span className="kicker !text-[0.55rem] !tracking-[0.2em] text-gold-soft">
                  {galleryCategories.find((category) => category.id === item.category)?.label}
                </span>
                <span
                  className={`mt-1 block font-display leading-snug text-cream ${
                    item.featured ? "text-xl sm:text-2xl" : "line-clamp-2 text-base sm:text-lg"
                  }`}
                >
                  {item.caption}
                </span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {items.length === 0 && (
        <p className="mt-10 rounded-panel border border-dashed border-plum/20 bg-white/50 px-6 py-14 text-center text-ink-soft">
          No images in this category yet. Please check back soon.
        </p>
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
          >
            <button
              type="button"
              aria-label="Close image viewer"
              onClick={close}
              className="absolute inset-0 bg-plum/90 backdrop-blur-md"
            />
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:bg-cream/10 sm:right-7 sm:top-7"
            >
              <X size={20} />
            </button>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => step(-1)}
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-plum/50 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-plum sm:left-7"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-plum/50 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-plum sm:right-7"
            >
              <ChevronRight size={20} />
            </button>

            <motion.figure
              key={active.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-[1] flex w-full max-w-4xl flex-col items-center"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-panel bg-plum shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]">
                <Image
                  src={active.image}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 max-w-2xl text-center text-sm text-cream/85 sm:text-base">
                {active.caption}
                <span className="mt-1 block text-xs text-cream/50">
                  {(lightbox ?? 0) + 1} / {items.length} · Use arrow keys to browse
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
