import { galleryItems } from "@/data/gallery";
import { GalleryTile } from "@/components/gallery/GalleryTile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function GalleryTeaser() {
  const preview = galleryItems.slice(0, 6);

  return (
    <section className="bg-champagne/30 px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            title="A look inside UNITOUCH"
            description="Spa moments, finished looks and the details in between."
          />
          <Button href="/gallery" variant="secondary" className="shrink-0">
            See the full gallery
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {preview.map((item, index) => (
            <GalleryTile key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
