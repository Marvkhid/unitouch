import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
  onClick?: () => void;
};

/** UNITOUCH monogram + wordmark. "light" = for dark backgrounds, "dark" = for light backgrounds. */
export function Logo({ variant = "dark", compact = false, className = "", onClick }: LogoProps) {
  const wordColor = variant === "light" ? "text-cream" : "text-plum";
  const tagColor = variant === "light" ? "text-gold-soft/85" : "text-rose-deep/80";

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="UNITOUCH — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-[11px] shadow-[0_8px_22px_-10px_rgba(43,10,27,0.7)] transition-transform duration-300 group-hover:-rotate-3">
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
          <rect width="96" height="96" rx="24" fill="#5e1234" />
          <circle cx="24" cy="18" r="34" fill="#e0217a" opacity="0.5" />
          <path
            d="M29 26 V53 C29 65.5 37.2 72.5 45 72.5 C52.8 72.5 61 65.5 61 53 V26"
            fill="none"
            stroke="#fff6ef"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M76 13 C77 19.2 79.4 21.6 85.6 22.6 C79.4 23.6 77 26 76 32.2 C75 26 72.6 23.6 66.4 22.6 C72.6 21.6 75 19.2 76 13 Z"
            fill="#efbb62"
          />
        </svg>
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-accent text-[1.55rem] tracking-[0.22em] ${wordColor}`}
          >
            UNITOUCH
          </span>
          <span className={`kicker mt-1 !text-[0.52rem] !tracking-[0.3em] ${tagColor}`}>
            Beauty is an experience
          </span>
        </span>
      )}
    </Link>
  );
}
