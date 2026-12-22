import { PhotoFrame } from "@/components/ui/PhotoFrame";
import type { GalleryItem } from "@/data/gallery";

const tones = ["blush", "champagne", "burgundy"] as const;

export function GalleryTile({
  item,
  index = 0,
}: {
  item: GalleryItem;
  index?: number;
}) {
  return (
    <div className={item.featured ? "sm:col-span-2 sm:row-span-2" : ""}>
      <PhotoFrame
        alt={item.caption}
        aspect={item.featured ? "aspect-square" : "aspect-[4/5]"}
        tone={tones[index % tones.length]}
        rounded="rounded-tile"
        className="transition-transform duration-500 hover:scale-[1.02]"
      />
      <p className="mt-2 text-sm text-ink-soft">{item.caption}</p>
    </div>
  );
}
