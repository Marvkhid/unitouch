export type ProductCategoryId =
  | "hair-grooming-equipment"
  | "skincare-body-care"
  | "lip-care-cosmetics"
  | "beauty-accessories";

export type Product = {
  id: string;
  name: string;
  category: ProductCategoryId;
  description: string;
  /** Null until the business confirms real pricing — never invent a figure. */
  price: string | null;
};

export const productCategories: { id: ProductCategoryId; label: string }[] = [
  { id: "hair-grooming-equipment", label: "Hair & grooming equipment" },
  { id: "skincare-body-care", label: "Skincare & body care" },
  { id: "lip-care-cosmetics", label: "Lip care & cosmetics" },
  { id: "beauty-accessories", label: "Beauty accessories" },
];

export const products: Product[] = [
  {
    id: "pro-clipper-set",
    name: "Professional hair clipper set",
    category: "hair-grooming-equipment",
    description:
      "A cordless clipper with interchangeable guide combs, built for precise fades and everyday trims alike.",
    price: null,
  },
  {
    id: "precision-trimmer",
    name: "Precision edge trimmer",
    category: "hair-grooming-equipment",
    description:
      "A lightweight trimmer for hairlines, edges and detail work where a full clipper is too much tool.",
    price: null,
  },
  {
    id: "styling-kit",
    name: "Hair styling tool kit",
    category: "hair-grooming-equipment",
    description:
      "Brushes, sectioning clips and a heat-styling tool bundled for an at-home finish that holds.",
    price: null,
  },
  {
    id: "grooming-cape-set",
    name: "Grooming cape & accessory set",
    category: "hair-grooming-equipment",
    description:
      "A salon-grade cape with neck strips and clips, for a clean, hair-free finish to any grooming session.",
    price: null,
  },
  {
    id: "body-oil",
    name: "Nourishing body oil",
    category: "skincare-body-care",
    description:
      "A fast-absorbing oil blend that leaves skin soft without a heavy residue — suited to daily use after a shower.",
    price: null,
  },
  {
    id: "body-lotion",
    name: "Daily hydration body lotion",
    category: "skincare-body-care",
    description:
      "A lightweight, fragrance-balanced lotion for everyday moisture across face and body.",
    price: null,
  },
  {
    id: "exfoliating-scrub",
    name: "Gentle exfoliating body scrub",
    category: "skincare-body-care",
    description:
      "Fine, skin-safe exfoliants lift away dry surface skin ahead of your moisturising routine.",
    price: null,
  },
  {
    id: "facial-cleanser",
    name: "Everyday facial cleanser",
    category: "skincare-body-care",
    description:
      "A gentle, pH-balanced cleanser suited to daily use across most skin types.",
    price: null,
  },
  {
    id: "signature-lipstick",
    name: "Signature matte lipstick",
    category: "lip-care-cosmetics",
    description:
      "A long-wear matte finish in a curated colour range, formulated to avoid the usual dry, tight feel.",
    price: null,
  },
  {
    id: "lip-gloss",
    name: "High-shine lip gloss",
    category: "lip-care-cosmetics",
    description:
      "A non-sticky gloss that layers comfortably over lipstick or wears beautifully on its own.",
    price: null,
  },
  {
    id: "lip-balm",
    name: "Repairing lip balm",
    category: "lip-care-cosmetics",
    description:
      "A barrier-repair balm for dry or flaking lips, light enough for daily wear under makeup.",
    price: null,
  },
  {
    id: "makeup-essentials-kit",
    name: "Everyday makeup essentials kit",
    category: "lip-care-cosmetics",
    description:
      "A compact set of foundation, concealer and setting powder for a clean, natural base.",
    price: null,
  },
  {
    id: "nail-care-kit",
    name: "Nail care tool kit",
    category: "beauty-accessories",
    description:
      "Cuticle tools, buffers and files for salon-standard upkeep between appointments.",
    price: null,
  },
  {
    id: "salon-towel-set",
    name: "Salon towel & headband set",
    category: "beauty-accessories",
    description:
      "Soft, absorbent towels and a headband for a proper at-home skincare or makeup routine.",
    price: null,
  },
  {
    id: "makeup-brush-set",
    name: "Professional makeup brush set",
    category: "beauty-accessories",
    description:
      "A full set covering base, eye and precision work, for an application that blends rather than sits on top.",
    price: null,
  },
  {
    id: "grooming-pouch",
    name: "Personal grooming pouch",
    category: "beauty-accessories",
    description:
      "A compact, structured pouch for carrying daily grooming and touch-up essentials.",
    price: null,
  },
];
