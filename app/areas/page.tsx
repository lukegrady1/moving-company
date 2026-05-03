import Link from "next/link";
import type { Metadata } from "next";
import { SERVICE_AREAS } from "@/lib/data/cities";
import { COMPANY } from "@/lib/data/company";
import { CTABand } from "@/components/sections/CTABand";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Service Areas",
  description: `Cities and towns served by ${COMPANY.name} across ${COMPANY.region}.`,
};

export default function AreasPage() {
  return (
    <>
      <section className="container-tight pt-12 pb-12 md:pt-16 md:pb-20">
        <p className="eyebrow mb-4">Service areas</p>
        <h1
          className="font-serif font-semibold text-balance max-w-3xl"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: "1.02", letterSpacing: "-0.025em" }}
        >
          Greater Boston, all of {COMPANY.region}, <span className="italic font-normal">and most places beyond.</span>
        </h1>
        <span className="sig-rule mt-6" />
        <div className="mt-7 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end">
          <p className="text-body text-ink-muted max-w-xl text-balance">
            Most of our work happens within an hour of {COMPANY.city}, but we move to anywhere in the lower 48. Below is a partial list — if you don't see your city, ask. We probably go.
          </p>
          <div className="rounded border border-rule p-5 max-w-md">
            <p className="eyebrow mb-2">Don't see your city?</p>
            <p className="text-sm text-ink-muted mb-3">We serve dozens more towns than we can list. Tell us where you're moving to or from.</p>
            <Link href="/quote" className="btn-link text-sm">
              Get a quote anyway →
            </Link>
          </div>
        </div>
      </section>

      <div className="border-t border-rule">
        {SERVICE_AREAS.map((region) => (
          <section
            key={region.region}
            className="border-b border-rule py-14 md:py-20"
          >
            <div className="container-tight">
              <div className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
                <div>
                  <p className="eyebrow mb-3">Region</p>
                  <h2 className="font-serif font-semibold" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: "1.1", letterSpacing: "-0.015em" }}>
                    {region.region}
                  </h2>
                  <p className="mt-3 text-sm text-ink-muted">
                    {region.cities.length} cities served
                  </p>
                </div>

                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-1 self-center">
                  {region.cities.map((city) => (
                    <li key={city}>
                      <button
                        type="button"
                        disabled
                        className="group flex w-full items-center justify-between gap-2 border-l-2 border-transparent py-3 pl-3 pr-2 text-left transition-all hover:border-signal hover:bg-paper text-ink"
                      >
                        <span className="font-serif text-lg">{city}</span>
                        <ArrowRight className="h-4 w-4 text-ink-muted opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CTABand
        heading="Wherever you're going."
        body="Tell us your origin and destination — we'll tell you if we go there."
      />
    </>
  );
}
