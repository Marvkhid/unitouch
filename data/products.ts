export type ProductCategoryId =
  | "hair-grooming"
  | "skincare"
  | "lip-cosmetics"
  | "nail-equipment";

export type ProductCategory = {
  id: ProductCategoryId;
  label: string;
  short: string;
  blurb: string;
};

export const productCategories: ProductCategory[] = [
  {
    id: "hair-grooming",
    label: "Hair & Grooming",
    short: "Hair & Grooming",
    blurb: "Tools for clean cuts, sharp lines and everyday styling at home.",
  },
  {
    id: "skincare",
    label: "Skincare",
    short: "Skincare",
    blurb: "Simple, effective formulas for cleansing, treating and protecting skin.",
  },
  {
    id: "lip-cosmetics",
    label: "Lip Care & Cosmetics",
    short: "Lip & Cosmetics",
    blurb: "Lip colour, gloss, balms and brushes to finish your look.",
  },
  {
    id: "nail-equipment",
    label: "Nail & Beauty Equipment",
    short: "Nail & Equipment",
    blurb: "Nail colour, lamps, files and kits for a neat set at home.",
  },
];

export type Product = {
  id: string;
  name: string;
  category: ProductCategoryId;
  /** Whole naira. Edit freely — all prices are illustrative. */
  price: number;
  size?: string;
  tagline: string;
  description: string;
  details: string[];
  image: string;
  inStock: boolean;
  featured?: boolean;
};

// Prices are illustrative placeholders. Update them to match real stock.
export const products: Product[] = [
  // ── Hair & Grooming ──────────────────────────────────────────────
  {
    id: "clipper-set",
    name: "Cordless Clipper & Fade Set",
    category: "hair-grooming",
    price: 45000,
    size: "Clipper, trimmer, 6 guards, dock",
    tagline: "Clean fades and sharp line-ups at home.",
    description:
      "A two-piece cordless set built for crisp fades, clean edges and beard shaping. The main clipper has a wide blade, the slim trimmer handles the detail, and the dock keeps both charged and ready.",
    details: [
      "Cordless clippers with adjustable blade lever",
      "Slim detail trimmer for edges and beard lines",
      "Six guide combs, cleaning brush, blade oil and charging dock",
      "Runs for about 120 minutes on a full charge",
    ],
    image: "/images/p-clipper-set.jpg",
    inStock: true,
    featured: true,
  },
  {
    id: "trimmer",
    name: "Precision Detail Trimmer",
    category: "hair-grooming",
    price: 18500,
    size: "USB-C rechargeable",
    tagline: "Small tool, sharp edges.",
    description:
      "A slim pen-style trimmer for hairline touch-ups, eyebrow edging and beard outlines. Light in the hand and quiet enough for quick morning clean-ups.",
    details: [
      "Fine T-blade for close, precise lines",
      "USB-C charging with about 90 minutes of use",
      "Washable detachable head",
      "Includes two comb guides and a cleaning brush",
    ],
    image: "/images/p-trimmer.jpg",
    inStock: true,
  },
  {
    id: "hair-dryer",
    name: "Ionic Blow-Dry Styler",
    category: "hair-grooming",
    price: 38000,
    tagline: "Fast drying, less frizz.",
    description:
      "A lightweight dryer with ionic airflow that helps hair dry faster with less heat damage. Two speed and heat settings, plus a cool shot to set your style.",
    details: [
      "1600W motor with two heat and two speed settings",
      "Cool-shot button to set the shape",
      "Concentrator nozzle for smooth blow-outs and diffuser for curls",
      "Cool-touch barrel and hanging loop",
    ],
    image: "/images/p-hair-dryer.jpg",
    inStock: true,
  },
  {
    id: "straightener",
    name: "Rose Gold Ceramic Straightener",
    category: "hair-grooming",
    price: 32500,
    tagline: "Sleek, smooth, one pass.",
    description:
      "Floating ceramic plates glide through natural hair and wigs without snagging. Heats quickly and holds a steady temperature for smooth results without scorching.",
    details: [
      "Floating ceramic plates with even heat",
      "Variable temperature up to 230°C",
      "Automatic shut-off after 30 minutes",
      "360° swivel cord and heat-resistant pouch",
    ],
    image: "/images/p-straightener.jpg",
    inStock: true,
  },
  {
    id: "styling-brush",
    name: "Detangling & Smoothing Brush",
    category: "hair-grooming",
    price: 16000,
    tagline: "Tames tangles without the tug.",
    description:
      "Flexible bristles work through knots gently and spread natural oils from root to tip. Good for wet hair, dry hair and protective styles.",
    details: [
      "Flexible, ball-tipped bristles that glide through knots",
      "Works on wet and dry hair",
      "Cushioned bristle pad and ergonomic handle",
      "Suitable for natural hair, curls and wigs",
    ],
    image: "/images/p-styling-brush.jpg",
    inStock: true,
  },
  {
    id: "grooming-cape",
    name: "Barber Grooming Cape",
    category: "hair-grooming",
    price: 9500,
    tagline: "Keep hair off your clothes.",
    description:
      "A water-resistant cutting cape with a snap closure at the neck. Large enough for adults, sturdy enough for weekly home cuts.",
    details: [
      "Water-resistant fabric that brushes hair off easily",
      "Adjustable snap closure with elastic neckline",
      "Generous size: 140 × 120 cm",
      "Wipe clean or machine wash on gentle",
    ],
    image: "/images/p-grooming-cape.jpg",
    inStock: true,
  },

  // ── Skincare ─────────────────────────────────────────────────────
  {
    id: "cleanser",
    name: "Gentle Gel Cleanser",
    category: "skincare",
    price: 8500,
    size: "200 ml",
    tagline: "A clean start, without the tight feeling.",
    description:
      "A low-foam gel that lifts dirt, sweat and sunscreen without stripping your skin. Gentle enough for daily morning and evening use.",
    details: [
      "Low-foam gel formula for daily use",
      "Rinses clean without a tight or dry finish",
      "Fragrance-free and pH-balanced",
      "Massage onto damp skin, rinse with lukewarm water",
    ],
    image: "/images/p-cleanser.jpg",
    inStock: true,
    featured: true,
  },
  {
    id: "moisturiser",
    name: "Barrier Repair Moisturiser",
    category: "skincare",
    price: 12000,
    size: "50 ml",
    tagline: "Comfort that lasts all day.",
    description:
      "A rich but light cream with ceramides and glycerin that helps skin hold on to water. Softens dry patches and leaves a smooth base for makeup.",
    details: [
      "Ceramide and glycerin blend to support the skin barrier",
      "Lightweight cream that sinks in quickly",
      "Unscented and suitable for sensitive skin",
      "Use morning and night on clean skin",
    ],
    image: "/images/p-moisturiser.jpg",
    inStock: true,
    featured: true,
  },
  {
    id: "sunscreen",
    name: "Daily Glow Sunscreen SPF 50",
    category: "skincare",
    price: 11000,
    size: "50 ml",
    tagline: "Protection with no white cast.",
    description:
      "A broad-spectrum SPF 50 lotion that blends clear on deeper skin tones. No chalky finish and no heavy feel, so you can wear it every day.",
    details: [
      "Broad-spectrum UVA and UVB protection, SPF 50",
      "Invisible finish with no white cast",
      "Lightweight, non-greasy texture that sits well under makeup",
      "Apply generously each morning and reapply every two hours outdoors",
    ],
    image: "/images/p-sunscreen.jpg",
    inStock: true,
  },
  {
    id: "serum",
    name: "Vitamin C Brightening Serum",
    category: "skincare",
    price: 24000,
    size: "30 ml",
    tagline: "A brighter, more even tone over time.",
    description:
      "A stable vitamin C serum with hyaluronic acid that helps fade the look of dark marks and dullness. Use in the morning before sunscreen.",
    details: [
      "10% stabilised vitamin C with hyaluronic acid",
      "Amber dropper bottle to protect the formula from light",
      "Use 3–4 drops on clean skin in the morning",
      "Follow with moisturiser and sunscreen",
      "Patch test first if your skin is easily irritated",
    ],
    image: "/images/p-serum.jpg",
    inStock: true,
    featured: true,
  },
  {
    id: "toner",
    name: "Hydrating Rose Toner",
    category: "skincare",
    price: 9000,
    size: "150 ml",
    tagline: "Tone, hydrate, prepare.",
    description:
      "An alcohol-free toner with rose water and glycerin that refreshes skin after cleansing and prepares it for serum or moisturiser.",
    details: [
      "Alcohol-free formula with rose water and glycerin",
      "Gentle enough for daily use",
      "Sweep over clean skin with a cotton pad or pat in with fingers",
      "Light floral scent",
    ],
    image: "/images/p-toner.jpg",
    inStock: true,
  },
  {
    id: "body-lotion",
    name: "Shea & Ceramide Body Lotion",
    category: "skincare",
    price: 14500,
    size: "250 ml",
    tagline: "Soft, comfortable skin all day.",
    description:
      "A smooth daily lotion with shea butter and ceramides that melts into dry skin and keeps it comfortable well into the evening.",
    details: [
      "Shea butter, glycerin and ceramide blend",
      "Fast-absorbing, non-sticky finish",
      "Pump bottle for easy daily use",
      "Best applied straight after showering",
    ],
    image: "/images/p-body-lotion.jpg",
    inStock: true,
  },
  {
    id: "body-oil",
    name: "Golden Glow Body Oil",
    category: "skincare",
    price: 16000,
    size: "100 ml",
    tagline: "A warm sheen on shoulders and legs.",
    description:
      "A lightweight oil blend with vitamin E that seals in moisture and gives skin a soft, healthy shine. Good on damp skin after a shower.",
    details: [
      "Blend of plant oils with vitamin E",
      "Absorbs without a heavy or greasy feel",
      "Can be added to bath water or used for massage",
      "Glass bottle with pump dispenser",
    ],
    image: "/images/p-body-oil.jpg",
    inStock: true,
  },
  {
    id: "body-scrub",
    name: "Rose Sugar Body Scrub",
    category: "skincare",
    price: 10500,
    size: "250 g",
    tagline: "Smooth skin in a few minutes.",
    description:
      "Fine sugar crystals in a shea oil base polish away dry surface skin, leaving shoulders, elbows and legs soft and ready for moisturiser.",
    details: [
      "Fine sugar exfoliant that dissolves as you massage",
      "Shea and jojoba oils to soften skin",
      "Use once or twice a week in the shower",
      "Not for use on broken or irritated skin",
    ],
    image: "/images/p-body-scrub.jpg",
    inStock: true,
  },

  // ── Lip Care & Cosmetics ─────────────────────────────────────────
  {
    id: "lipstick",
    name: "Velvet Matte Lipstick",
    category: "lip-cosmetics",
    price: 12500,
    tagline: "Full colour with a soft matte finish.",
    description:
      "A creamy, pigment-rich lipstick that glides on smooth and sets to a comfortable matte. Available in deep berry, red and rose nude shades.",
    details: [
      "High-pigment matte formula",
      "Creamy application that doesn't drag",
      "Enriched with shea butter and vitamin E",
      "Shades: Berry, Classic Red, Rose Nude",
    ],
    image: "/images/p-lipstick.jpg",
    inStock: true,
    featured: true,
  },
  {
    id: "lip-gloss",
    name: "High-Shine Lip Gloss",
    category: "lip-cosmetics",
    price: 6500,
    tagline: "Glass shine, no stickiness.",
    description:
      "A cushiony gloss with a mirror shine and a hint of tint. Looks good alone on bare lips or layered over lipstick.",
    details: [
      "Non-sticky formula with a glass-like shine",
      "Sheer tint that works alone or over lipstick",
      "Soft doe-foot applicator wand",
      "Enriched with jojoba oil",
    ],
    image: "/images/p-lip-gloss.jpg",
    inStock: true,
    featured: true,
  },
  {
    id: "lip-balm",
    name: "Shea Rose Lip Butter Balm",
    category: "lip-cosmetics",
    price: 3500,
    tagline: "Overnight repair for soft lips.",
    description:
      "A thick, buttery balm in a pocket tin that seals in moisture and helps dry, flaky lips recover. Comfortable enough to wear all day.",
    details: [
      "Shea butter, beeswax and rosehip oil",
      "Unscented, non-irritating formula",
      "Use morning and night, or any time lips feel dry",
      "Reusable tin, 15 g",
    ],
    image: "/images/p-lip-balm.jpg",
    inStock: true,
  },
  {
    id: "lip-oil",
    name: "Tinted Lip Oil",
    category: "lip-cosmetics",
    price: 8500,
    tagline: "Glossy care with a wash of colour.",
    description:
      "A light, juicy lip oil that softens lips and leaves a sheer tint and soft shine. The dropper bottle makes it simple to apply on the go.",
    details: [
      "Lightweight oil that hydrates without stickiness",
      "Sheer tint: Peach, Rose and Berry",
      "Dropper applicator for easy layering",
      "Wear alone, over balm or over lipstick",
    ],
    image: "/images/p-lip-oil.jpg",
    inStock: true,
  },
  {
    id: "lip-liner",
    name: "Precision Lip Liner",
    category: "lip-cosmetics",
    price: 5000,
    tagline: "Define the shape, hold the colour.",
    description:
      "A smooth pencil that defines the lips and keeps lipstick from feathering. Soft enough to blend, firm enough for a clean line.",
    details: [
      "Creamy formula that glides without skipping",
      "Helps lipstick stay inside the lip line",
      "Shade: Warm Berry Nude",
      "Sharpens with any standard sharpener",
    ],
    image: "/images/p-lip-liner.jpg",
    inStock: true,
  },
  {
    id: "brush-set",
    name: "Rose Gold Makeup Brush Set",
    category: "lip-cosmetics",
    price: 15000,
    tagline: "Every brush you need, nothing you don't.",
    description:
      "A 10-piece set with soft, dense bristles for face and eyes. Smooth rose gold ferrules and handles that are easy to hold and clean.",
    details: [
      "10 brushes: foundation, powder, blush, concealer, blending, eyeshadow, liner and more",
      "Soft synthetic bristles for liquid and powder products",
      "Rose gold ferrules with matte handles",
      "Wash weekly with gentle soap and dry flat",
    ],
    image: "/images/p-brush-set.jpg",
    inStock: true,
  },

  // ── Nail & Beauty Equipment ──────────────────────────────────────
  {
    id: "nail-polish",
    name: "Long-Wear Nail Colour Trio",
    category: "nail-equipment",
    price: 4500,
    size: "3 × 10 ml",
    tagline: "Chip-resistant colour, chip-free week.",
    description:
      "A trio of glossy, long-wear shades — deep plum, blush pink and champagne gold. The brush applies an even coat in two passes.",
    details: [
      "Set of three: Deep Plum, Blush Pink, Champagne Gold",
      "Glossy finish that resists chipping for up to seven days",
      "Wide brush for smooth, even coverage",
      "10-free formula, cruelty-free",
    ],
    image: "/images/p-nail-polish.jpg",
    inStock: true,
  },
  {
    id: "nail-lamp",
    name: "UV/LED Gel Nail Lamp",
    category: "nail-equipment",
    price: 28000,
    tagline: "Quick, even gel curing.",
    description:
      "A 36W arc lamp with two timer settings that cures gel polish evenly, including thumbs. Auto-sensor turns it on when your hand goes in.",
    details: [
      "36W LED beads for fast, even curing",
      "30s and 60s timer settings",
      "Auto-sensor and removable base plate",
      "Compatible with UV and LED gel polishes",
    ],
    image: "/images/p-nail-lamp.jpg",
    inStock: true,
  },
  {
    id: "nail-files",
    name: "Nail File & Buffer Set",
    category: "nail-equipment",
    price: 3000,
    size: "Pack of 6",
    tagline: "Shape, smooth, shine.",
    description:
      "A pack of six double-sided files and buffers in graduated grits. Shape the edge, soften ridges and buff to a natural shine.",
    details: [
      "Three shaping files and three buffers",
      "Double-sided with graduated grits",
      "Gentle on natural nails",
      "Rinse and air-dry after use",
    ],
    image: "/images/p-nail-files.jpg",
    inStock: true,
  },
  {
    id: "cuticle-kit",
    name: "Stainless Cuticle Care Kit",
    category: "nail-equipment",
    price: 7500,
    tagline: "Neat cuticles, done properly.",
    description:
      "A compact kit with cuticle nippers, pusher, scissors and tweezers in a soft case. Everything you need for clean home nail prep.",
    details: [
      "Cuticle nippers, pusher, small scissors and tweezers",
      "Stainless steel, rust-resistant",
      "Soft zip case for storage",
      "Sanitise with alcohol before and after each use",
    ],
    image: "/images/p-cuticle-kit.jpg",
    inStock: true,
  },
  {
    id: "nail-accessories",
    name: "Nail Art Accessories Jar Set",
    category: "nail-equipment",
    price: 5500,
    tagline: "Gems, beads and tools for custom art.",
    description:
      "Four small jars of gems, caviar beads and pearl beads, plus dotting tools and tweezers. Good for French tips, accents and full art sets.",
    details: [
      "Four jars: clear gems, gold beads, mixed stones and pearls",
      "Two dotting tools and fine tweezers",
      "Flat storage jars with screw lids",
      "Use on wet nail glue or top coat and seal afterwards",
    ],
    image: "/images/p-nail-accessories.jpg",
    inStock: true,
  },
  {
    id: "beauty-kit",
    name: "The UNITOUCH Beauty Case",
    category: "nail-equipment",
    price: 42000,
    tagline: "A tidy home for your whole routine.",
    description:
      "A burgundy velvet-finish case with a mirror, elastic straps and compartments for nail tools, brushes and polish. Built to keep everything in one place at home or on the go.",
    details: [
      "Hard case with zip closure and carry handle",
      "Inside mirror, elastic tool straps and polish slots",
      "Fits brushes, nail tools, polish and small skincare bottles",
      "Wipe-clean exterior, 24 × 17 × 9 cm",
    ],
    image: "/images/p-beauty-kit.jpg",
    inStock: true,
    featured: true,
  },
];

export const featuredProducts = products.filter((product) => product.featured);

export function getCategoryLabel(id: ProductCategoryId) {
  return productCategories.find((category) => category.id === id)?.label ?? id;
}
