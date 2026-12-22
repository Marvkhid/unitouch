import Image from "next/image";

type Tone = "blush" | "champagne" | "burgundy";

const toneGradients: Record<Tone, string> = {
  blush: "from-blush via-ivory to-champagne",
  champagne: "from-champagne via-ivory to-blush",
  burgundy: "from-burgundy via-[#6b2d3b] to-rose-gold",
};

type Props = {
  alt: string;
  src?: string;
  aspect?: string;
  tone?: Tone;
  rounded?: string;
  className?: string;
  priority?: boolean;
};

export function PhotoFrame({
  alt,
  src,
  aspect = "aspect-[4/5]",
  tone = "blush",
  rounded = "rounded-panel",
  className = "",
  priority = false,
}: Props) {
  if (src) {
    return (
      <div
        className={`relative overflow-hidden ${aspect} ${rounded} ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  const isDark = tone === "burgundy";

  return (
    <div
      className={`relative overflow-hidden ${aspect} ${rounded} bg-gradient-to-br ${toneGradients[tone]} ${className}`}
    >
      <div className="absolute inset-0 border border-white/40" />
      <div
        className={`absolute inset-6 rounded-tile border border-dashed ${
          isDark ? "border-white/30" : "border-ink/15"
        }`}
      />
      <p
        className={`absolute bottom-6 left-6 right-6 font-sans text-xs leading-snug ${
          isDark ? "text-ivory/70" : "text-ink-soft/80"
        }`}
      >
        {alt} — replace with licensed photography
      </p>
    </div>
  );
}
