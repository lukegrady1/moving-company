import Link from "next/link";
import { COMPANY } from "@/lib/data/company";

export function CTABand({
  heading = "Ready when you are.",
  body = "Tell us about your move. Quote in your inbox same-day.",
  ctaLabel = "Get a Free Quote →",
  ctaHref = "/quote",
}: {
  heading?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="bg-signal text-white grain" aria-labelledby="cta-heading">
      <div className="container-tight py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h2
              id="cta-heading"
              className="font-serif font-semibold text-white text-balance"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: "1.02", letterSpacing: "-0.02em" }}
            >
              {heading}
            </h2>
            <p className="mt-5 text-white/85 text-lg max-w-xl text-balance">{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded bg-white px-7 py-[14px] text-base font-medium text-signal transition-all duration-200 ease-out-soft hover:bg-canvas hover:-translate-y-px min-h-[56px]"
            >
              {ctaLabel}
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded border-[1.5px] border-white/70 px-7 py-[14px] text-base font-medium text-white transition-all duration-200 ease-out-soft hover:bg-white/10 min-h-[56px]"
            >
              {COMPANY.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
