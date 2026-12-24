import { Reveal } from "@/components/ui/Reveal";

type Props = {
  kicker?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: Props) {
  const isCenter = align === "center";
  return (
    <Reveal
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {kicker && (
        <p className={`kicker ${tone === "dark" ? "text-gold-soft" : "text-rose-deep"}`}>
          <span className="mr-2 inline-block h-px w-6 translate-y-[-3px] bg-current opacity-60" />
          {kicker}
        </p>
      )}
      <h2
        className={`mt-4 text-balance text-[2.1rem] leading-[1.06] sm:text-5xl lg:text-[3.4rem] ${
          tone === "dark" ? "text-cream" : "text-plum"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[0.98rem] leading-relaxed sm:text-base ${
            tone === "dark" ? "text-cream/70" : "text-ink-soft"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
