export type GalleryCategoryId =
  | "spa"
  | "nails"
  | "makeup"
  | "lashes"
  | "hair"
  | "skincare"
  | "gele"
  | "products";

export type GalleryCategory = {
  id: GalleryCategoryId;
  label: string;
};

export const galleryCategories: GalleryCategory[] = [
  { id: "spa", label: "Spa & Body" },
  { id: "nails", label: "Nails" },
  { id: "makeup", label: "Makeup" },
  { id: "lashes", label: "Lashes" },
  { id: "hair", label: "Hair & Grooming" },
  { id: "skincare", label: "Skincare" },
  { id: "gele", label: "Gele" },
  { id: "products", label: "Products" },
];

export type GalleryItem = {
  id: string;
  image: string;
  alt: string;
  category: GalleryCategoryId;
  caption: string;
  /** Larger tiles in the mosaic */
  featured?: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "spa-interior",
    image: "/images/spa-interior.jpg",
    alt: "Calm spa treatment room with a freshly prepared bed",
    category: "spa",
    caption: "The treatment room, set and waiting.",
    featured: true,
  },
  {
    id: "spa-massage",
    image: "/images/svc-spa-massage.jpg",
    alt: "Guest enjoying a relaxing back massage",
    category: "spa",
    caption: "Slow, steady massage for tired shoulders.",
  },
  {
    id: "spa-lounge",
    image: "/images/spa-lounge.jpg",
    alt: "Warm lounge with soft chairs and arched mirrors",
    category: "spa",
    caption: "Sit, breathe, and let the day slow down.",
  },
  {
    id: "body-care",
    image: "/images/svc-body-care.jpg",
    alt: "Body care treatment with a smooth cream application",
    category: "spa",
    caption: "Exfoliate, nourish and seal in softness.",
  },
  {
    id: "gal-spa-detail",
    image: "/images/gal-spa-detail.jpg",
    alt: "Rolled towels, candle and rose petals beside a spa bed",
    category: "spa",
    caption: "The small details that make a session feel like a pause.",
  },
  {
    id: "manicure",
    image: "/images/svc-manicure.jpg",
    alt: "Elegant burgundy manicure with a gold ring",
    category: "nails",
    caption: "Burgundy gloss with a clean, shaped edge.",
    featured: true,
  },
  {
    id: "pedicure",
    image: "/images/svc-pedicure.jpg",
    alt: "Pedicure treatment with warm water and polished toenails",
    category: "nails",
    caption: "A full foot-care ritual, from soak to polish.",
  },
  {
    id: "gal-nails",
    image: "/images/gal-nails.jpg",
    alt: "Deep plum nail art set held against soft pink fabric",
    category: "nails",
    caption: "Deep plum art for a night out.",
  },
  {
    id: "gal-glam",
    image: "/images/gal-glam.jpg",
    alt: "Portrait of a woman with luminous glam makeup",
    category: "makeup",
    caption: "Soft glam with a luminous finish.",
    featured: true,
  },
  {
    id: "svc-makeup",
    image: "/images/svc-makeup.jpg",
    alt: "Makeup artist applying makeup to a seated client",
    category: "makeup",
    caption: "Skin prep first, then colour built to suit you.",
  },
  {
    id: "svc-bridal",
    image: "/images/svc-bridal.jpg",
    alt: "Bride in a veil holding a bouquet of peach roses",
    category: "makeup",
    caption: "Bridal makeup that lasts from aisle to after-party.",
  },
  {
    id: "gal-lash-detail",
    image: "/images/gal-lash-detail.jpg",
    alt: "Close-up of long, wispy eyelash extensions",
    category: "lashes",
    caption: "Classic lashes, placed one at a time.",
    featured: true,
  },
  {
    id: "svc-lash",
    image: "/images/svc-lash.jpg",
    alt: "Close-up of an eye with full lash extensions",
    category: "lashes",
    caption: "A fuller fan for a softer, open eye.",
  },
  {
    id: "gal-hair",
    image: "/images/gal-hair.jpg",
    alt: "Barber shaping a client's hair in a warm salon",
    category: "hair",
    caption: "Sharp lines and a clean finish.",
  },
  {
    id: "svc-salon",
    image: "/images/svc-salon.jpg",
    alt: "Stylist shaping a bearded client's hair in a salon chair",
    category: "hair",
    caption: "A chair for every texture.",
  },
  {
    id: "svc-facial",
    image: "/images/svc-facial.jpg",
    alt: "Client relaxing during a facial treatment",
    category: "skincare",
    caption: "A proper reset for tired skin.",
  },
  {
    id: "svc-lip-care",
    image: "/images/svc-lip-care.jpg",
    alt: "Close-up of a lip care treatment in progress",
    category: "skincare",
    caption: "Soft, smooth lips, ready for colour.",
  },
  {
    id: "svc-gele",
    image: "/images/svc-gele.jpg",
    alt: "Nigerian woman wearing a magenta gele and matching outfit",
    category: "gele",
    caption: "Gele tied with precision, worn with pride.",
    featured: true,
  },
  {
    id: "brand-still-life",
    image: "/images/brand-still-life.jpg",
    alt: "Serum bottles on a gold tray with rose petals",
    category: "products",
    caption: "Serums and oils for a simple routine.",
  },
  {
    id: "gal-products",
    image: "/images/gal-products.jpg",
    alt: "Flat lay of skincare and makeup products on blush fabric",
    category: "products",
    caption: "A few favourites from the UNITOUCH shop.",
  },
];
