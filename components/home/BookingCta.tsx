import { Drizzle } from "@/components/effects/Drizzle";
import { Button } from "@/components/ui/Button";

export function BookingCta() {
  return (
    <section className="relative overflow-hidden bg-burgundy px-6 py-28 text-ivory sm:px-10 lg:px-16">
      <Drizzle density={30} />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="text-balance font-display text-3xl font-normal sm:text-4xl md:text-5xl">
          Your next beauty experience starts here.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ivory/75">
          Book an appointment or get in touch with our team — we&apos;ll help
          you find the right treatment for how you want to feel.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/contact" className="bg-ivory text-burgundy hover:bg-ivory/90">
            Book an appointment
          </Button>
          <Button
            href="/contact"
            variant="secondary"
            className="border-ivory/30 text-ivory hover:bg-ivory/10"
          >
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}
