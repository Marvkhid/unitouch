import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Faq } from "@/components/ui/Faq";
import { shopFaqs } from "@/data/faq";
import { BookingCta } from "@/components/home/BookingCta";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop UNITOUCH beauty essentials: hair and grooming tools, skincare, lip care and cosmetics, and nail and beauty equipment. Add to bag and order on WhatsApp.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        kicker="The UNITOUCH shop"
        title={
          <>
            Beauty essentials, <em className="text-gradient-rose">chosen with care.</em>
          </>
        }
        description="Hair and grooming tools, skincare, lip colour and nail equipment — a tight, useful range we would happily use ourselves. Add items to your bag, then send your order on WhatsApp."
        image="/images/hero-shop.jpg"
        imageAlt="Beauty products arranged on blush silk and plum velvet with gold accents"
        imageClassName="object-[62%_50%]"
      />

      <section className="relative bg-cream py-16 sm:py-20">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-fuchsia" />
              26 products across 4 categories
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Prices in Nigerian naira (₦), illustrative
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              No online payment — we confirm on WhatsApp
            </span>
          </div>

          <Suspense
            fallback={
              <div className="rounded-panel border border-plum/8 bg-white/60 p-10 text-center text-sm text-ink-soft">
                Loading products…
              </div>
            }
          >
            <ShopGrid />
          </Suspense>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-panel bg-gradient-to-r from-plum to-burgundy p-6 text-cream sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-2xl sm:text-[1.9rem]">Not sure what suits your skin or hair?</p>
              <p className="mt-1.5 text-sm text-cream/70">
                Send us a message. We will point you to the right product, or tell you if you do not need one.
              </p>
            </div>
            <a
              href={buildWhatsAppLink("Hi UNITOUCH, I'd like some help choosing a product.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-pill bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#1fb457]"
            >
              <MessageCircle size={17} />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-cream-deep/60 py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            kicker="Shop questions"
            title={
              <>
                Orders, delivery and <em className="text-rose-deep">returns.</em>
              </>
            }
            description="Short answers to the things people ask before they order."
          />
          <Faq items={shopFaqs} />
        </div>
      </section>

      <BookingCta />
    </>
  );
}
