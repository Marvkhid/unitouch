import Image from "next/image";
import { ArrowUpRight, CalendarHeart, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function BookingCta() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-plum shadow-[0_45px_100px_-40px_rgba(43,10,27,0.8)]">
          <Image
            src="/images/svc-bridal.jpg"
            alt="Bride styled for her wedding day"
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="-z-20 object-cover object-[50%_28%]"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(26,5,15,0.95)_0%,rgba(59,13,36,0.85)_45%,rgba(123,17,72,0.35)_100%)]" />
          <div className="pointer-events-none absolute -right-16 top-0 -z-10 h-80 w-80 rounded-full bg-fuchsia/30 blur-[100px]" />

          <div className="relative grid gap-8 px-6 py-14 sm:px-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-16 lg:py-20">
            <div>
              <p className="kicker text-gold-soft">
                <CalendarHeart size={14} className="mr-2 inline-block -translate-y-0.5" />
                Book your visit
              </p>
              <h2 className="mt-5 max-w-xl text-balance text-[2.4rem] leading-[1.02] text-cream sm:text-5xl lg:text-[3.6rem]">
                Your moment of care is <em className="text-gradient-rose">waiting.</em>
              </h2>
              <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-cream/75 sm:text-base">
                Tell us the service, date and time that suit you. We will confirm your slot on WhatsApp
                or by phone before you come in. Bridal parties, gele and group bookings are welcome.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Button href="/contact" variant="light" size="lg" className="w-full justify-center">
                Book an Experience
                <ArrowUpRight size={17} />
              </Button>
              <a
                href={buildWhatsAppLink("Hi UNITOUCH, I'd like to book an experience.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-pill border border-cream/35 px-7 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-soft hover:text-gold-soft sm:text-base"
              >
                <MessageCircle size={17} />
                Book on WhatsApp
              </a>
              <p className="text-center text-xs text-cream/55 lg:text-left">
                No online payment needed. We confirm every booking personally.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
