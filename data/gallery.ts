export type GalleryCategoryId =
  | "spa"
  | "massage"
  | "pedicure-manicure"
  | "nail-designs"
  | "makeup"
  | "eyelash"
  | "gele"
  | "skincare"
  | "products";

export const galleryCategories: { id: GalleryCategoryId; label: string }[] = [
  { id: "spa", label: "Spa experiences" },
  { id: "massage", label: "Massage treatments" },
  { id: "pedicure-manicure", label: "Pedicure & manicure" },
  { id: "nail-designs", label: "Nail designs" },
  { id: "makeup", label: "Makeup transformations" },
  { id: "eyelash", label: "Eyelash styling" },
  { id: "gele", label: "Gele designs" },
  { id: "skincare", label: "Skincare" },
  { id: "products", label: "Beauty products" },
];

export type GalleryItem = {
  id: string;
  category: GalleryCategoryId;
  caption: string;
  /** Larger tiles break the grid rhythm on purpose — set on roughly one in four items. */
  featured?: boolean;
};

export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "spa", caption: "Treatment room", featured: true },
  { id: "g2", category: "spa", caption: "Relaxation lounge" },
  { id: "g3", category: "massage", caption: "Full-body massage" },
  { id: "g4", category: "massage", caption: "Targeted massage" },
  { id: "g5", category: "pedicure-manicure", caption: "Pedicure finish" },
  { id: "g6", category: "pedicure-manicure", caption: "Manicure detail", featured: true },
  { id: "g7", category: "nail-designs", caption: "Nail art, set one" },
  { id: "g8", category: "nail-designs", caption: "Nail art, set two" },
  { id: "g9", category: "makeup", caption: "Bridal makeup" },
  { id: "g10", category: "makeup", caption: "Glam makeup", featured: true },
  { id: "g11", category: "eyelash", caption: "Natural lash set" },
  { id: "g12", category: "eyelash", caption: "Dramatic lash set" },
  { id: "g13", category: "gele", caption: "Bridal gele" },
  { id: "g14", category: "gele", caption: "Contemporary gele", featured: true },
  { id: "g15", category: "skincare", caption: "Facial treatment" },
  { id: "g16", category: "skincare", caption: "Skin consultation" },
  { id: "g17", category: "products", caption: "Beauty essentials" },
  { id: "g18", category: "products", caption: "Grooming tools" },
];
