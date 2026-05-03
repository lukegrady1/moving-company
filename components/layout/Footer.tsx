import Link from "next/link";
import { COMPANY } from "@/lib/data/company";
import { SERVICES } from "@/lib/data/services";
import { TOP_CITIES } from "@/lib/data/cities";

export function Footer() {
  return (
    <footer className="bg-ink text-canvas mt-32">
      {/* Closing CTA band */}
      <div className="bg-signal">
        <div className="container-tight flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h3 className="font-serif text-3xl text-white md:text-4xl">
              Ready when you are.
            </h3>
            <p className="mt-2 text-white/85 text-[15px]">
              Tell us about your move. We'll send a written quote in 24 hours.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 rounded bg-white px-7 py-[14px] text-base font-medium text-signal transition-all hover:bg-canvas hover:-translate-y-px min-h-[52px]"
            >
              Get a Free Quote →
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded border-[1.5px] border-white/70 px-7 py-[14px] text-base font-medium text-white transition-all hover:bg-white/10 min-h-[52px]"
            >
              {COMPANY.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="container-tight pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl font-semibold">{COMPANY.name}</p>
            <p className="mt-3 text-sm text-canvas/70 max-w-xs">
              Family-owned movers serving {COMPANY.region} since {COMPANY.founded}.
              Local, long-distance, and commercial moves with care.
            </p>
            <div className="mt-5 space-y-1 text-xs text-canvas/55 uppercase tracking-eyebrow">
              <p>{COMPANY.credentials.usdot}</p>
              <p>{COMPANY.credentials.mc}</p>
              <p>{COMPANY.credentials.license}</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="eyebrow !text-canvas/60 mb-4">Services</p>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-canvas/85 hover:text-signal transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-canvas/60 hover:text-signal transition-colors text-sm"
                >
                  View all →
                </Link>
              </li>
            </ul>
          </div>

          {/* Areas */}
          <div>
            <p className="eyebrow !text-canvas/60 mb-4">Service Areas</p>
            <ul className="space-y-2.5">
              {TOP_CITIES.map((c) => (
                <li key={c}>
                  <span className="text-canvas/85">{c}</span>
                </li>
              ))}
              <li>
                <Link
                  href="/areas"
                  className="text-canvas/60 hover:text-signal transition-colors text-sm"
                >
                  View all areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow !text-canvas/60 mb-4">Contact</p>
            <div className="space-y-3 text-sm">
              <a
                href={COMPANY.phoneHref}
                className="block text-canvas/85 hover:text-signal transition-colors text-base font-medium"
              >
                {COMPANY.phone}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="block text-canvas/85 hover:text-signal transition-colors"
              >
                {COMPANY.email}
              </a>
              <p className="text-canvas/70">
                {COMPANY.address.street}
                <br />
                {COMPANY.address.city}, {COMPANY.address.state}{" "}
                {COMPANY.address.zip}
              </p>
              <div className="text-canvas/70 pt-2 border-t border-canvas/15 mt-3">
                <p>{COMPANY.hours.weekdays}</p>
                <p>{COMPANY.hours.saturday}</p>
                <p>{COMPANY.hours.sunday}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-canvas/15 pt-6 text-xs text-canvas/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-canvas">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-canvas">
              Terms
            </Link>
            <span>{COMPANY.credentials.usdot}</span>
            <span>{COMPANY.credentials.mc}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
