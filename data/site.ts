// All values below are editable placeholders. Nothing here is a real,
// verified business detail — replace each one before launch.

export const site = {
  name: "UNITOUCH",
  tagline: "Beauty, wellness & self-care, redefined",
  description:
    "UNITOUCH is a beauty, spa, wellness and personal care destination offering professional treatments, grooming and premium beauty essentials under one roof.",

  // TODO: replace with the real registered address
  address: {
    line1: "[Street address — to be supplied]",
    line2: "[City, State]",
    country: "Nigeria",
  },

  // TODO: replace with the real business line
  phone: "+234 000 000 0000",
  // TODO: replace with the real WhatsApp business number, digits only, country code first
  whatsapp: "2340000000000",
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

  // TODO: replace with a verified embeddable Google Maps link once the address is confirmed
  mapsEmbedUrl: "",
} as const;

export type SiteConfig = typeof site;
