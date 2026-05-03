import { Check } from "lucide-react";

export function IncludedChecklist({
  philosophy,
  items,
}: {
  philosophy: string;
  items: string[];
}) {
  return (
    <section className="container-tight py-20 md:py-28" aria-labelledby="included-heading">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow mb-4">What's included</p>
          <h2 id="included-heading" className="font-serif font-semibold text-balance" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
            Every detail, accounted for.
          </h2>
          <p className="mt-6 text-ink-muted text-pretty max-w-md">{philosophy}</p>
        </div>
        <ul className="space-y-3 border-t border-rule pt-6">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-4 py-2 border-b border-rule last:border-b-0">
              <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-moss/10">
                <Check className="h-4 w-4 text-moss stroke-[2]" aria-hidden />
              </span>
              <span className="text-[17px] text-ink leading-snug pt-0.5">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
