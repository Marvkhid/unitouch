import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "outline-light" | "light" | "dark";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-pill font-sans font-semibold tracking-[0.02em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-fuchsia to-rose-deep text-cream shadow-[0_18px_40px_-18px_rgba(224,33,122,0.9)] hover:shadow-[0_22px_46px_-16px_rgba(224,33,122,0.95)] hover:-translate-y-0.5",
  outline:
    "border border-plum/25 text-plum hover:border-fuchsia hover:text-fuchsia-deep hover:bg-blush/50",
  "outline-light":
    "border border-cream/40 text-cream hover:border-gold-soft hover:bg-cream/10 hover:text-gold-soft",
  light:
    "bg-cream text-plum shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)] hover:bg-white hover:-translate-y-0.5",
  dark: "bg-plum text-cream hover:bg-burgundy hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm sm:px-8 sm:py-4 sm:text-base",
};

type LinkProps = BaseProps & ComponentProps<typeof Link> & { href: string };
type ButtonProps = BaseProps & ComponentProps<"button"> & { href?: undefined };

export function Button(props: LinkProps | ButtonProps) {
  const { children, variant = "primary", size = "md", className = "", ...rest } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (typeof (rest as LinkProps).href === "string") {
    return (
      <Link {...(rest as Omit<LinkProps, "children" | "variant" | "size" | "className">)} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      {...(rest as Omit<ButtonProps, "children" | "variant" | "size" | "className">)}
      className={classes}
    >
      {children}
    </button>
  );
}
