import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { site } from "@/data/site";
import { serviceCategories } from "@/data/services";
import { productCategories } from "@/data/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { Logo } from "@/components/ui/Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About UNITOUCH" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact & booking" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[radial-gradient(110%_80%_at_10%_0%,#4d0f2d_0%,#2b0a1b_48%,#1c0611_100%)] text-cream">
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-fuchsia/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-rose/15 blur-[110px]" />

      <div className="container-x relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.8fr_1fr_0.9fr_1.1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">{site.description}</p>
            <div className="mt-6 flex gap-2.5">
              {[
                { href: site.social.instagram, label: "Instagram", icon: <Instagram size={16} /> },
                { href: site.social.tiktok, label: "TikTok", icon: <Music2 size={16} /> },
                { href: site.social.facebook, label: "Facebook", icon: <Facebook size={16} /> },
                {
                  href: buildWhatsAppLink("Hi UNITOUCH, I have a question."),
                  label: "WhatsApp",
                  icon: <MessageCircle size={16} />,
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all hover:-translate-y-0.5 hover:border-gold-soft hover:text-gold-soft"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="kicker text-gold-soft">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="kicker text-gold-soft">Experiences</p>
            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 text-sm text-cream/70 min-[420px]:grid-cols-2 lg:grid-cols-1">
              {serviceCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/services#${category.id}`}
                    className="transition-colors hover:text-cream"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="kicker text-gold-soft">Shop</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {productCategories.map((category) => (
                <li key={category.id}>
                  <Link href={`/shop?category=${category.id}`} className="transition-colors hover:text-cream">
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3 text-sm text-cream/70">
              <li>
                <a
                  href={site.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 transition-colors hover:text-cream"
                >
                  <MapPin size={15} className="mt-0.5 shrink-0 text-gold-soft" />
                  <span>
                    {site.address.line1}
                    <br />
                    {site.address.line2}, {site.address.country}
                  </span>
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-cream">
                  <Phone size={15} className="shrink-0 text-gold-soft" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-cream"
                >
                  <Mail size={15} className="shrink-0 text-gold-soft" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="kicker text-gold-soft">Stay in touch</p>
            <p className="mt-5 font-display text-2xl leading-snug text-cream">
              A little beauty, now and then.
            </p>
            <NewsletterForm />
            <div className="mt-6 space-y-1.5 text-xs text-cream/55">
              {site.hours.map((entry) => (
                <p key={entry.days}>
                  <span className="text-cream/80">{entry.days}:</span> {entry.time}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/12 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="max-w-xl leading-relaxed">
            Contact details, prices and the street address on this site are placeholders until the real
            business details are supplied.
          </p>
        </div>
      </div>
    </footer>
  );
}
