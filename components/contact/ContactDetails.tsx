import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { site } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ContactDetails() {
  const cards = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: site.phone,
      hint: "Fastest for bookings and shop orders",
      href: buildWhatsAppLink("Hi UNITOUCH, I'd like to make an enquiry."),
      accent: "bg-[#25D366]",
    },
    {
      icon: Phone,
      label: "Call us",
      value: site.phone,
      hint: "During opening hours",
      href: site.phoneHref,
      accent: "bg-gradient-to-br from-fuchsia to-rose-deep",
    },
    {
      icon: Mail,
      label: "Email",
      value: site.email,
      hint: "For enquiries and group bookings",
      href: `mailto:${site.email}`,
      accent: "bg-gradient-to-br from-rose to-burgundy",
    },
    {
      icon: MapPin,
      label: "Visit",
      value: `${site.address.line1}, ${site.address.line2}, ${site.address.country}`,
      hint: "Open in Google Maps for directions",
      href: site.mapsSearchUrl,
      accent: "bg-gradient-to-br from-gold to-rose",
    },
  ];

  return (
    <div className="space-y-4">
      {cards.map((card) => (
        <a
          key={card.label}
          href={card.href}
          target={card.href.startsWith("http") || card.href.startsWith("mailto") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="group flex items-start gap-4 rounded-panel border border-plum/8 bg-white/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-luxe sm:p-5"
        >
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-cream ${card.accent}`}
          >
            <card.icon size={18} />
          </span>
          <span className="min-w-0">
            <span className="kicker !text-[0.58rem] text-rose-deep">{card.label}</span>
            <span className="mt-1 block break-words font-display text-xl leading-snug text-plum transition-colors group-hover:text-rose-deep">
              {card.value}
            </span>
            <span className="mt-0.5 block text-xs text-ink-soft">{card.hint}</span>
          </span>
        </a>
      ))}

      <div className="rounded-panel border border-plum/8 bg-white/70 p-5 sm:p-6">
        <p className="kicker flex items-center gap-2 text-rose-deep">
          <Clock size={13} />
          Opening hours
        </p>
        <ul className="mt-3 space-y-2 text-sm">
          {site.hours.map((entry) => (
            <li key={entry.days} className="flex items-center justify-between gap-4 text-ink-soft">
              <span className="text-plum">{entry.days}</span>
              <span>{entry.time}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-ink-soft/80">
          Hours are placeholders until the business confirms them. Public holiday hours may differ.
        </p>
      </div>

      <div className="rounded-panel border border-plum/8 bg-white/70 p-5 sm:p-6">
        <p className="kicker text-rose-deep">Follow UNITOUCH</p>
        <div className="mt-3 flex gap-2.5">
          {[
            { href: site.social.instagram, label: "Instagram", icon: <Instagram size={16} /> },
            { href: site.social.tiktok, label: "TikTok", icon: <Music2 size={16} /> },
            { href: site.social.facebook, label: "Facebook", icon: <Facebook size={16} /> },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-plum/15 text-plum transition-all hover:-translate-y-0.5 hover:border-fuchsia hover:text-fuchsia"
            >
              {social.icon}
            </a>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-soft/80">
          Social links are placeholders until the real profiles are supplied.
        </p>
      </div>
    </div>
  );
}
