import Link from "next/link";
import { Instagram, Facebook, Music2, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { serviceCategories } from "@/data/services";
import { productCategories } from "@/data/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Our services" },
  { href: "/shop", label: "Shop" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-burgundy px-6 pb-10 pt-20 text-ivory sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.1fr]">
        <div>
          <p className="font-display text-2xl italic">{site.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/75">
            {site.description}
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href={site.social.instagram}
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:bg-ivory/10"
            >
              <Instagram size={16} />
            </Link>
            <Link
              href={site.social.tiktok}
              aria-label="TikTok"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:bg-ivory/10"
            >
              <Music2 size={16} />
            </Link>
            <Link
              href={site.social.facebook}
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:bg-ivory/10"
            >
              <Facebook size={16} />
            </Link>
            <Link
              href={buildWhatsAppLink("Hi UNITOUCH, I have a question.")}
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:bg-ivory/10"
            >
              <MessageCircle size={16} />
            </Link>
          </div>
        </div>

        <div>
          <p className="font-display italic text-ivory/90">Explore</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display italic text-ivory/90">Services</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            {serviceCategories.map((category) => (
              <li key={category.id}>
                <Link href="/services" className="hover:text-ivory">
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display italic text-ivory/90">Shop</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            {productCategories.map((category) => (
              <li key={category.id}>
                <Link href="/shop" className="hover:text-ivory">
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display italic text-ivory/90">Stay in touch</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/75">
            <li>{site.phone}</li>
            <li>{site.email}</li>
            <li>
              {site.address.line1}, {site.address.line2}
            </li>
          </ul>
          <div className="mt-5">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl border-t border-ivory/15 pt-6 text-xs text-ivory/60">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
