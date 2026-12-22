export type Service = {
  id: string;
  name: string;
  summary: string;
  description: string;
  highlights: string[];
};

export type ServiceCategory = {
  id: string;
  label: string;
  intro: string;
  icon: "Flower2" | "Sparkles" | "Scissors" | "Wand2" | "Crown" | "Droplets";
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "spa-body",
    label: "Spa & body wellness",
    intro:
      "Treatments built for a proper reset, not just a pause between appointments.",
    icon: "Flower2",
    services: [
      {
        id: "body-massage",
        name: "Body massage",
        summary:
          "Relaxation, full-body and targeted massage for easing everyday tension.",
        description:
          "Every massage begins with a short conversation about where you're holding tension and how much pressure you prefer, so the session is shaped around your body rather than a fixed routine. Choose a full relaxation massage to unwind completely, a full-body treatment that covers everything from shoulders to feet, or a targeted session focused on one area that's been carrying the week's stress.",
        highlights: [
          "Pressure adjusted to your comfort",
          "Full-body or targeted sessions",
          "A calm, private treatment room",
        ],
      },
      {
        id: "body-care",
        name: "Body care treatments",
        summary:
          "Exfoliation, polishing and moisturising for visibly smoother skin.",
        description:
          "Body exfoliation lifts away dry, dull surface skin, while polishing treatments follow with nourishing oils and butters that leave skin soft and even in tone. Each treatment closes with a deep moisturising step chosen for your skin type, so results last well past the visit itself.",
        highlights: [
          "Exfoliation suited to your skin type",
          "Nourishing polish and moisturising finish",
          "A gentle, non-invasive treatment",
        ],
      },
      {
        id: "pedicure",
        name: "Pedicure",
        summary: "A complete foot-care ritual, from soak to polish.",
        description:
          "The treatment opens with a warm soak to soften skin and nails, followed by careful trimming, cuticle care and gentle exfoliation of rough areas. A foot and lower-leg massage with rich moisturiser follows, and the service finishes with professional nail shaping and polishing in a colour of your choice.",
        highlights: [
          "Warm soak and exfoliation",
          "Cuticle care and nail shaping",
          "Finished with polish of your choice",
        ],
      },
    ],
  },
  {
    id: "nail-care",
    label: "Nail care & beauty",
    intro:
      "From a classic manicure to nail art and extensions — precision is the point.",
    icon: "Sparkles",
    services: [
      {
        id: "manicure",
        name: "Manicure",
        summary:
          "Hand and nail care that leaves hands genuinely well-kept, not just painted.",
        description:
          "Nails are cleaned and shaped and cuticles carefully tended to before a hand-exfoliation step that softens rough skin. A moisturising hand massage follows, and the service finishes with nails shaped and polished exactly how you like them.",
        highlights: [
          "Shaping, cuticle care and exfoliation",
          "Hand massage with moisturiser",
          "Finished to your preferred shape and polish",
        ],
      },
      {
        id: "professional-nail-care",
        name: "Professional nail care",
        summary:
          "Extensions, gel, acrylic, nail art and restoration for longer-lasting results.",
        description:
          "For clients who want more than a standard manicure, this covers nail extensions built to your preferred length and shape, gel polish for a durable high-shine finish, and acrylic sets for strength and structure. Nail art is applied with a steady hand, from a subtle accent to a fully designed set, and nails that need strengthening after damage are treated with care rather than simply covered up.",
        highlights: [
          "Extensions, gel and acrylic options",
          "Custom nail art",
          "Strengthening and restorative care",
        ],
      },
    ],
  },
  {
    id: "hair-grooming",
    label: "Hair & personal grooming",
    intro: "Grooming for everyone, worked to each client's natural texture.",
    icon: "Scissors",
    services: [
      {
        id: "unisex-salon",
        name: "Unisex salon services",
        summary: "Hair grooming, styling and trimming for every client.",
        description:
          "Whether it's a precise trim, a fresh style for an occasion, or routine clipping and upkeep, our stylists work with your hair's natural texture rather than against it. A consultation is part of every visit, so the result matches what you actually asked for.",
        highlights: [
          "Open to every client",
          "Styling, trimming and clipping",
          "A consultation before every service",
        ],
      },
    ],
  },
  {
    id: "lashes-makeup",
    label: "Lashes & makeup",
    intro: "Looks built around your face, not a one-size template.",
    icon: "Wand2",
    services: [
      {
        id: "eyelash-services",
        name: "Eyelash services",
        summary: "Extensions and lash enhancements in a range of styles.",
        description:
          "Lash extensions are applied individually for a natural-looking build, or fuller for a more dramatic finish — the choice is yours, and we'll talk through what suits your eye shape and lifestyle before starting. Maintenance visits keep a set looking fresh between full applications.",
        highlights: [
          "Natural to dramatic style options",
          "Applied to suit your eye shape",
          "Maintenance visits available",
        ],
      },
      {
        id: "professional-makeup",
        name: "Professional makeup",
        summary: "Natural, bridal, event, glam and photoshoot makeup.",
        description:
          "Every makeup appointment starts with skin preparation, so the finished look lasts the day rather than fading by evening. From a natural everyday look to full bridal or glam makeup for an event, products and techniques are chosen to suit your skin, the occasion and, where relevant, how the look will photograph.",
        highlights: [
          "Skin prep before every application",
          "Bridal, event, glam and photoshoot looks",
          "Products chosen for your skin and occasion",
        ],
      },
    ],
  },
  {
    id: "gele-headgear",
    label: "Gele & headgear styling",
    intro: "Traditional and contemporary gele, tied with precision.",
    icon: "Crown",
    services: [
      {
        id: "gele-tying",
        name: "Professional gele tying",
        summary:
          "Traditional, bridal, occasion and contemporary gele styling.",
        description:
          "Gele tying is treated as its own craft — structure, fabric choice and finish all affect how a style holds through a long event. Choose a traditional silhouette, a bridal style built to complement a specific outfit, or a more contemporary, statement-making shape.",
        highlights: [
          "Traditional, bridal and contemporary styles",
          "Built to hold through a full event",
          "Styled around your outfit and occasion",
        ],
      },
    ],
  },
  {
    id: "skincare",
    label: "Skincare & beauty care",
    intro: "Guidance and treatment for skin that's actually yours.",
    icon: "Droplets",
    services: [
      {
        id: "professional-skincare",
        name: "Professional skincare",
        summary: "Consultations, cleansing and personalised skincare routines.",
        description:
          "A skincare visit begins with a short consultation about your skin type and concerns, followed by a proper cleanse, gentle exfoliation and a moisturising treatment suited to what your skin needs that day. You'll leave with straightforward, personalised recommendations for keeping results going at home.",
        highlights: [
          "A consultation before every treatment",
          "Cleansing, exfoliation and moisturising",
          "Take-home routine recommendations",
        ],
      },
      {
        id: "dermatology-consultation",
        name: "Dermatology & skin consultation",
        summary:
          "Professional skin consultation and guidance, with qualified input where needed.",
        description:
          "For concerns that go beyond routine skincare, this service offers a professional consultation and honest guidance on next steps. Where a concern calls for it, clients are referred to or supported by qualified dermatology professionals — this is skincare guidance, not a substitute for medical treatment, and no cosmetic service here is presented as a cure.",
        highlights: [
          "Consultation-led, not one-size-fits-all",
          "Qualified input where a concern needs it",
          "Honest guidance, no overstated claims",
        ],
      },
      {
        id: "lip-care",
        name: "Lip care",
        summary: "Moisturising treatments and routines for healthy-looking lips.",
        description:
          "Lip care treatments focus on gentle exfoliation and deep moisturising to address dryness and flaking, paired with simple recommendations for keeping lips soft between visits.",
        highlights: [
          "Gentle exfoliation",
          "Deep moisturising treatment",
          "Simple at-home maintenance tips",
        ],
      },
    ],
  },
];
