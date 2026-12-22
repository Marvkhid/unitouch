type Props = {
  kicker?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  className = "",
}: Props) {
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""} ${className}`}
    >
      {kicker && (
        <p className="mb-3 font-display italic text-rose-gold-dark text-base">
          {kicker}
        </p>
      )}
      <h2 className="text-balance text-3xl font-normal text-ink sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
