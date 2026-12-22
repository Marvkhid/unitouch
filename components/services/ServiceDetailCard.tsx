import { ChevronDown } from "lucide-react";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Button } from "@/components/ui/Button";
import type { Service } from "@/data/services";

export function ServiceDetailCard({ service }: { service: Service }) {
  return (
    <details className="group border-b border-ink/10 py-7 first:pt-0 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-xl text-ink sm:text-2xl">
            {service.name}
          </h3>
          <p className="mt-1.5 max-w-xl text-sm text-ink-soft sm:text-base">
            {service.summary}
          </p>
        </div>
        <ChevronDown
          size={20}
          className="shrink-0 text-ink-soft transition-transform duration-300 group-open:rotate-180"
        />
      </summary>

      <div className="mt-6 grid gap-8 sm:grid-cols-[1fr_0.7fr]">
        <div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
            {service.description}
          </p>
          <ul className="mt-5 space-y-2 text-sm text-ink-soft">
            {service.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose-gold-dark" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Button href="/contact" variant="secondary">
              Book now
            </Button>
          </div>
        </div>
        <PhotoFrame
          alt={service.name}
          aspect="aspect-[4/3]"
          tone="champagne"
          rounded="rounded-tile"
        />
      </div>
    </details>
  );
}
