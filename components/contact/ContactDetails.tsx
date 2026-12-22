import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, Music2 } from "lucide-react";
import { site } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ContactDetails() {
  return (
    <div className="space-y-8">
      <div className="space-y-5">
        <div className="flex gap-3">
          <MapPin size={20} className="mt-0.5 shrink-0 text-rose-gold-dark" />
          <p className="text-sm text-ink-soft">
            {site.address.line1}
            <br />
            {site.address.line2}, {site.address.country}
          </p>
        </div>
        <div className="flex gap-3">
          <Phone size={20} className="mt-0.5 shrink-0 text-rose-gold-dark" />
          <Link href={`tel:${site.phone}`} className="text-sm text-ink-soft hover:text-ink">
            {site.phone}
          </Link>
        </div>
        <div className="flex gap-3">
          <MessageCircle size={20} className="mt-0.5 shrink-0 text-rose-gold-dark" />
          <Link
            href={buildWhatsAppLink("Hi UNITOUCH, I have a question.")}
            className="text-sm text-ink-soft hover:text-ink"
          >
            Chat with us on WhatsApp
          </Link>
        </div>
        <div className="flex gap-3">
          <Mail size={20} className="mt-0.5 shrink-0 text-rose-gold-dark" />
          <Link href={`mailto:${site.email}`} className="text-sm text-ink-soft hover:text-ink">
            {site.email}
          </Link>
        </div>
        <div className="flex gap-3">
          <Clock size={20} className="mt-0.5 shrink-0 text-rose-gold-dark" />
          <ul className="text-sm text-ink-soft">
            {site.hours.map((entry) => (
              <li key={entry.days}>
                {entry.days}: {entry.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          href={site.social.instagram}
          aria-label="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-colors hover:border-rose-gold-dark hover:text-rose-gold-dark"
        >
          <Instagram size={17} />
        </Link>
        <Link
          href={site.social.tiktok}
          aria-label="TikTok"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-colors hover:border-rose-gold-dark hover:text-rose-gold-dark"
        >
          <Music2 size={17} />
        </Link>
        <Link
          href={site.social.facebook}
          aria-label="Facebook"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-colors hover:border-rose-gold-dark hover:text-rose-gold-dark"
        >
          <Facebook size={17} />
        </Link>
      </div>

      <div className="aspect-[4/3] overflow-hidden rounded-panel border border-dashed border-ink/15 bg-champagne/30">
        {site.mapsEmbedUrl ? (
          <iframe
            src={site.mapsEmbedUrl}
            className="h-full w-full"
            loading="lazy"
            title="UNITOUCH location"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-ink-soft">
            Map will appear here once the business address is confirmed.
          </div>
        )}
      </div>
    </div>
  );
}
