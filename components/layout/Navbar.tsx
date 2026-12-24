"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useCart } from "@/components/shop/CartProvider";
import { navLinks } from "@/components/ui/IconRef";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`transition-all duration-500 ${
            solid
              ? "glass-nav mx-auto mt-3 flex w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between rounded-pill px-4 py-2.5 sm:w-[calc(100%-3rem)] sm:px-6"
              : "mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12"
          }`}
        >
          <Logo variant={solid ? "dark" : "light"} onClick={() => setMenuOpen(false)} />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative rounded-pill px-3.5 py-2 text-sm font-medium transition-colors ${
                      solid
                        ? active
                          ? "bg-blush text-rose-deep"
                          : "text-ink/80 hover:text-fuchsia"
                        : active
                          ? "bg-cream/15 text-gold-soft"
                          : "text-cream/85 hover:text-cream"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                solid
                  ? "border-plum/15 text-plum hover:border-fuchsia hover:text-fuchsia"
                  : "border-cream/30 text-cream hover:bg-cream/10"
              }`}
            >
              <ShoppingBag size={18} />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-fuchsia px-1 text-[0.65rem] font-bold text-white shadow-[0_4px_10px_rgba(224,33,122,0.6)]">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </button>

            <div className="hidden lg:block">
              <Button href="/contact" size="sm" className="px-5 py-2.5">
                Book an Experience
              </Button>
            </div>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
                solid ? "border-plum/15 text-plum" : "border-cream/30 text-cream"
              }`}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={navLinks}
        currentPath={pathname}
      />
    </>
  );
}
