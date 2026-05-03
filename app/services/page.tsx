import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES, SPECIALTY_SERVICES } from "@/lib/data/services";
import { CTABand } from "@/components/sections/CTABand";
import { Music, Shield, Heart, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential, commercial, long-distance, and specialty moving services across New England.",
};

const specialtyIcons = {
  piano: Music,
  shield: Shield,
  heart: Heart,
  package: Package,
};

export default function ServicesHubPage() {
  return (
    <>
      <section className="container-tight pt-12 pb-16 md:pt-20 md:pb-20">
        <p className="eyebrow mb-4">Services</p>
        <h1
          className="font-serif font-semibold text-balance max-w-3xl"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: "1.02", letterSpacing: "-0.025em" }}
        >
          Whatever you're moving,
          <br />
          <span className="italic font-normal">we've moved it.</span>
        </h1>
        <span className="sig-rule mt-6" />
        <p className="mt-6 text-body text-ink-muted max-w-xl text-balance">
          Four core services and a handful of specialty work. The same care goes into the studio walk-up and the executive office.
        </p>
      </section>

      <div className="border-t border-rule">
        {SERVICES.map((s, i) => (
          <section
            key={s.slug}
            className="border-b border-rule py-20 md:py-28"
          >
            <div className="container-tight">
              <div
                className={`grid gap-12 lg:grid-cols-2 lg:gap-20 items-center ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-last" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden grain-light">
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                    style={{ filter: "saturate(0.92) contrast(1.02)" }}
                  />
                </div>

                <div>
                  <p className="eyebrow mb-3">{s.short}</p>
                  <h2
                    className="font-serif font-semibold text-balance mb-5"
                    style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: "1.05", letterSpacing: "-0.02em" }}
                  >
                    {s.name}
                  </h2>
                  <p className="text-ink-muted mb-6 text-pretty">{s.longBlurb}</p>
                  <ul className="mb-8 space-y-2">
                    {s.included.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[15px]">
                        <span className="mt-2 h-1 w-1 rounded-full bg-signal flex-shrink-0" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="btn-secondary">
                    Learn more about {s.name.toLowerCase()} →
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Specialty services */}
      <section className="container-tight py-24 md:py-32">
        <div className="max-w-2xl mb-12">
          <p className="eyebrow mb-4">Specialty services</p>
          <h2 className="text-h1 font-serif font-semibold text-balance">
            The hard stuff, <span className="italic">handled.</span>
          </h2>
        </div>

        <div className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALTY_SERVICES.map((s) => {
            const Icon = specialtyIcons[s.icon];
            return (
              <div key={s.name} className="bg-canvas p-7">
                <Icon className="h-6 w-6 text-signal stroke-[1.5] mb-5" aria-hidden />
                <h3 className="font-serif text-xl font-semibold mb-2">{s.name}</h3>
                <p className="text-sm text-ink-muted text-pretty">{s.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <CTABand />
    </>
  );
}
