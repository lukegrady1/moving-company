"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data/testimonials";

export function TestimonialQuote() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];

  const next = () => setI((p) => (p + 1) % TESTIMONIALS.length);
  const prev = () => setI((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="container-tight py-24 md:py-32" aria-labelledby="quote-heading">
      <h2 id="quote-heading" className="sr-only">
        Customer testimonials
      </h2>
      <div className="max-w-4xl mx-auto">
        <div className="font-serif text-signal mb-8 text-5xl leading-none" aria-hidden>
          &ldquo;
        </div>

        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-h2 italic text-balance text-ink leading-[1.25]"
          >
            {t.quote}
          </motion.blockquote>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.figcaption
            key={`cite-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm uppercase tracking-eyebrow text-ink-muted"
          >
            <span className="text-ink font-semibold">{t.name}</span>
            <span aria-hidden>·</span>
            <span>{t.context}</span>
            <span aria-hidden>·</span>
            <span>{t.date}</span>
          </motion.figcaption>
        </AnimatePresence>

        <div className="mt-12 flex items-center gap-3">
          <button
            onClick={prev}
            className="flex h-11 w-11 items-center justify-center rounded border border-rule hover:border-ink hover:bg-ink hover:text-canvas transition-colors"
            aria-label="Previous testimonial"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={next}
            className="flex h-11 w-11 items-center justify-center rounded border border-rule hover:border-ink hover:bg-ink hover:text-canvas transition-colors"
            aria-label="Next testimonial"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <span className="ml-3 text-xs uppercase tracking-eyebrow text-ink-muted">
            {String(i + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
