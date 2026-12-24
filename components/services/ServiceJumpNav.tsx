"use client";

import { useEffect, useState } from "react";
import { serviceCategories } from "@/data/services";
import { CategoryIcon } from "@/components/services/CategoryIcon";

/** Sticky, scrollable pill navigation for the 12 service sections. */
export function ServiceJumpNav() {
  const [active, setActive] = useState("spa-massage");
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const sections = serviceCategories
      .map((category) => document.getElementById(category.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => setStuck(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={`sticky top-2 z-40 transition-all duration-300 ${
        stuck ? "opacity-100" : "opacity-95"
      }`}
    >
      <div className="container-x">
        <nav
          aria-label="Jump to a service"
          className="no-scrollbar flex gap-2 overflow-x-auto rounded-pill border border-plum/8 bg-cream/90 p-2 shadow-[0_18px_45px_-24px_rgba(43,10,27,0.45)] backdrop-blur-xl"
        >
          {serviceCategories.map((category) => {
            const isActive = active === category.id;
            return (
              <a
                key={category.id}
                href={`#${category.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-pill px-3.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-fuchsia to-rose-deep text-cream shadow-[0_10px_22px_-12px_rgba(224,33,122,0.9)]"
                    : "text-plum/80 hover:bg-blush/70 hover:text-fuchsia-deep"
                }`}
              >
                <CategoryIcon name={category.icon} size={13} />
                <span className="hidden sm:inline">
                  {category.number} ·{" "}
                </span>
                {category.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
