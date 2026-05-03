"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Star } from "lucide-react";
import { COMPANY } from "@/lib/data/company";

export function HeroHome() {
  return (
    <section
      className="relative -mt-[72px] md:-mt-[84px] grain"
      aria-labelledby="hero-heading"
    >
      <div className="grid min-h-[100svh] lg:grid-cols-[1fr_minmax(0,520px)] xl:grid-cols-[1fr_minmax(0,620px)]">
        {/* Content column */}
        <div className="container-tight relative flex flex-col justify-center pt-[72px] pb-12 md:pt-[84px] lg:pt-[120px] lg:pb-20">
          <p className="eyebrow animate-[fade-up_0.5s_ease-out_both]">
            Family-owned · {COMPANY.city}, {COMPANY.state} · Since {COMPANY.founded}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-hero-mobile lg:text-hero font-serif font-semibold text-balance animate-[fade-up_0.7s_0.15s_ease-out_both]"
          >
            <span className="font-serif">Move with</span>
            <br />
            <span className="font-sans italic font-medium">steady</span>{" "}
            <span className="font-serif italic">hands.</span>
          </h1>

          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="sig-rule mt-7"
          />

          <p className="mt-6 max-w-md text-body text-ink-muted text-balance animate-[fade-up_0.5s_0.7s_ease-out_both]">
            We pack, lift, and place every box like it's our own. Local and
            long-distance moves across {COMPANY.region}.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row animate-[fade-up_0.5s_0.85s_ease-out_both]">
            <Link href="/quote" className="btn-primary">
              Get a Free Quote →
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="btn-secondary"
              aria-label={`Call us at ${COMPANY.phone}`}
            >
              <Phone className="h-4 w-4" />
              Call {COMPANY.phone}
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-12 max-w-md animate-[fade-in_0.6s_1.05s_ease-out_both]">
            <div className="rule mb-4" />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-eyebrow text-ink-muted">
              <span className="flex items-center gap-1.5 text-ink">
                <Star className="h-4 w-4 fill-signal text-signal" />
                <span className="font-semibold">{COMPANY.rating.score}</span>
                <span className="text-ink-muted">({COMPANY.rating.count})</span>
              </span>
              <span aria-hidden>·</span>
              <span>Licensed {COMPANY.credentials.usdot}</span>
              <span aria-hidden>·</span>
              <span>Insured</span>
            </div>
          </div>
        </div>

        {/* Image column */}
        <div className="relative h-[60svh] min-h-[480px] lg:h-auto lg:min-h-[100svh] overflow-hidden grain-light">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
            alt="A mover carrying boxes through a sunlit doorway"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 620px"
            className="object-cover animate-[ken-burns_1.4s_ease-out_both]"
            style={{ filter: "saturate(0.9) contrast(1.02)" }}
          />
          {/* Top scrim — keeps header text legible over photo */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[180px] bg-gradient-to-b from-canvas via-canvas/60 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
