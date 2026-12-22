import Link from "next/link";
import { serviceCategories } from "@/data/services";

export function ServiceJumpNav() {
  return (
    <div className="sticky top-20 z-30 mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
      <div className="glass-nav flex gap-2 overflow-x-auto rounded-pill px-3 py-2">
        {serviceCategories.map((category) => (
          <Link
            key={category.id}
            href={`#${category.id}`}
            className="shrink-0 rounded-pill px-4 py-1.5 text-sm text-ink-soft transition-colors hover:bg-white/60 hover:text-ink"
          >
            {category.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
