type Props = {
  kicker?: string;
  title: string;
  description?: string;
};

export function PageIntro({ kicker, title, description }: Props) {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-16 pt-40 text-center sm:px-10 sm:pt-48">
      {kicker && (
        <p className="mb-3 font-display italic text-rose-gold-dark">
          {kicker}
        </p>
      )}
      <h1 className="text-balance font-display text-4xl font-normal text-ink sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
          {description}
        </p>
      )}
    </section>
  );
}
