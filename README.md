# UNITOUCH

A six-page Next.js site for UNITOUCH — beauty, spa, wellness and personal
care. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4 and
Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before launch — things that need real input

Nothing in this project invents business information, pricing or
photography. Everything that's still a placeholder is marked so it's easy
to find and replace:

- **`data/site.ts`** — address, phone, WhatsApp number, email, opening
  hours, social links and the Google Maps embed URL. Every field is marked
  `TODO`.
- **`data/products.ts`** — every `price` is `null` and renders as "Price on
  request" until real prices are confirmed.
- **Photography** — there are no stock or AI-generated images anywhere in
  the project. Every image slot uses `components/ui/PhotoFrame.tsx`, which
  renders a labelled placeholder until you pass it a real `src`. Once you
  have licensed photography, drop files into `/public` and pass their path
  as `src` to the relevant `<PhotoFrame>` — it switches to a real
  `next/image` automatically, no other changes needed.
- **Newsletter signup** (footer) — currently confirms locally with no
  email provider wired up. Connect it to whichever provider you use
  (Mailchimp, Resend, etc.) in `components/layout/NewsletterForm.tsx`.
- **Map embed** — `ContactDetails` shows a placeholder until
  `site.mapsEmbedUrl` is set to a real Google Maps embed URL.

## How booking and ordering work right now

There's no backend yet, so both flows hand off to WhatsApp with a
pre-filled message, per the brief:

- **Booking** (`/contact`) — the form builds a message from the selected
  service, date, time and contact details, then opens `wa.me` with it
  pre-filled.
- **Shop** (`/shop`) — adding items builds a local cart (session-only, no
  persistence); "Order via WhatsApp" sends the same kind of pre-filled
  message.

If you want real appointment slots, payments, or order tracking later,
these are the two places to swap in a proper backend.

## Project structure

```
app/            Routes: home, about, services, shop, gallery, contact
components/
  layout/       Navbar, mobile menu, footer
  ui/           Button, SectionHeading, PageIntro, PhotoFrame, Reveal
  effects/      Drizzle (the subtle falling-particle effect)
  home/         Sections used only on the home page
  services/     Service catalogue UI
  shop/         Shop grid, product card, cart/checkout
  gallery/      Gallery grid and tile
  contact/      Booking form, contact details
data/           Services, products, gallery captions, business info
lib/            WhatsApp message/link helpers
```

## Scope notes

- Products link to an in-page anchor (`/shop#product-id`) rather than
  individual product pages — reasonable for a ~16-item catalogue today;
  worth revisiting if the catalogue grows much larger.
- The drizzle effect, the mobile menu, and the hero's entrance are the
  only non-interactive animations in the project, on purpose — everything
  else is static by design so the motion that is there actually reads as
  intentional.
