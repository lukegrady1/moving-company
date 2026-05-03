import Link from "next/link";
import { Home, Briefcase, Route, Sparkles, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data/services";

const icons = {
  home: Home,
  briefcase: Briefcase,
  route: Route,
};

export function ServicesGrid() {
  return (
    <section className="container-tight py-24 md:py-32" aria-labelledby="services-heading">
      <div className="max-w-2xl mb-14">
        <p className="eyebrow mb-4">What we do</p>
        <h2 id="services-heading" className="text-h1 font-serif font-semibold text-balance">
          Four ways to move,
          <br />
          <span className="italic font-normal">all of them careful.</span>
        </h2>
      </div>

      <div className="grid gap-px bg-rule border border-rule sm:grid-cols-2">
        {SERVICES.map((s) => {
          const Icon = icons[s.icon as keyof typeof icons];
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative bg-canvas p-8 md:p-10 transition-colors hover:bg-paper"
            >
              <div className="flex items-start justify-between mb-6">
                <Icon
                  className="h-7 w-7 text-ink-muted stroke-[1.5] group-hover:text-signal transition-colors"
                  aria-hidden
                />
                <ArrowUpRight className="h-5 w-5 text-ink-muted opacity-0 -translate-x-1 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-signal" />
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-3">
                {s.name}
              </h3>
              <p className="text-ink-muted mb-6 max-w-md text-pretty">
                {s.blurb}
              </p>
              <span className="btn-link text-sm">Learn more →</span>
            </Link>
          );
        })}

        {/* 4th tile — Specialty / All services overview */}
        <Link
          href="/services"
          className="group relative bg-moss/95 text-canvas p-8 md:p-10 transition-colors hover:bg-moss"
        >
          <div className="flex items-start justify-between mb-6">
            <Sparkles
              className="h-7 w-7 text-canvas/85 stroke-[1.5] transition-colors"
              aria-hidden
            />
            <ArrowUpRight className="h-5 w-5 text-canvas/70 opacity-0 -translate-x-1 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
          </div>
          <h3 className="font-serif text-canvas text-2xl md:text-3xl font-semibold mb-3">
            Specialty work
          </h3>
          <p className="text-canvas/80 mb-6 max-w-md text-pretty">
            Pianos, safes, fine art, senior relocation, packing-only — the harder, careful stuff.
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-canvas group-hover:gap-2 transition-all">
            See all services →
          </span>
        </Link>
      </div>
    </section>
  );
}
