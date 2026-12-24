// All values below are editable placeholders. Nothing here is a real,
// verified business detail — replace each one before launch.

export const site = {
  name: "UNITOUCH",
  tagline: "Beauty is an experience. Make it yours.",
  description:
    "UNITOUCH is a beauty, spa, wellness and personal-care destination in Ikeja, Lagos. Book spa treatments, nails, lashes, makeup, gele and skincare, or shop curated beauty and grooming essentials.",

  // TODO: replace with the real registered street address
  address: {
    line1: "[Street address — to be supplied]",
    line2: "Ikeja, Lagos",
    country: "Nigeria",
  },

  // TODO: replace with the real business line
  phone: "+234 800 000 0000",
  phoneHref: "tel:+2348000000000",
  // TODO: replace with the real WhatsApp business number, digits only, country code first
  whatsapp: "2348000000000",
  // TODO: replace with the real business inbox
  email: "hello@unitouch.example",

  // TODO: confirm real opening hours
  hours: [
    { days: "Monday — Saturday", time: "9:00 AM — 7:00 PM" },
    { days: "Sunday", time: "12:00 PM — 5:00 PM" },
  ],

  // TODO: replace with real profile links
  social: {
    instagram: "https://instagram.com/unitouch",
    tiktok: "https://tiktok.com/@unitouch",
    facebook: "https://facebook.com/unitouch",
  },

  // TODO: replace with a verified embeddable Google Maps link once the street address is confirmed
  mapsEmbedUrl: "",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Ikeja%2C%20Lagos%2C%20Nigeria",
} as const;

export type SiteConfig = typeof site;
