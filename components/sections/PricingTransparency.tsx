import Link from "next/link";

export function PricingTransparency({
  headline,
  body,
  bullets,
}: {
  headline: string;
  body: string;
  bullets: string[];
}) {
  return (
    <section className="container-tight py-20 md:py-28" aria-labelledby="pricing-heading">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-4">What it costs</p>
          <h2 id="pricing-heading" className="font-serif font-semibold text-balance mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
            {headline}
          </h2>
          <p className="text-ink-muted text-pretty max-w-md mb-8">{body}</p>
          <Link href="/quote" className="btn-primary">
            See what your move costs →
          </Link>
        </div>

        <div className="border-l-0 lg:border-l border-rule lg:pl-14 pt-2">
          <p className="eyebrow mb-5 text-moss">Always included</p>
          <ul className="space-y-3.5">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[17px] leading-snug">
                <span className="mt-2.5 h-1 w-1 rounded-full bg-signal flex-shrink-0" aria-hidden />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
