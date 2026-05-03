"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Quote",
    body: "Tell us about your move. We send a written quote in 24 hours — no high-pressure pitch.",
  },
  {
    n: "02",
    title: "Plan",
    body: "Walkthrough, scheduling, packing materials, COIs to property management — handled.",
  },
  {
    n: "03",
    title: "Move",
    body: "Uniformed crew, our own trucks, blankets and pads on every piece. Move day shouldn't be the loud part.",
  },
  {
    n: "04",
    title: "Settle",
    body: "Furniture placed, beds reassembled, walkthrough together. We don't leave until you're settled.",
  },
];

export function ProcessTimeline() {
  return (
    <section className="bg-paper py-24 md:py-32 border-y border-rule" aria-labelledby="process-heading">
      <div className="container-tight">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">How it works</p>
          <h2 id="process-heading" className="text-h1 font-serif font-semibold text-balance">
            From first call to last box.
          </h2>
        </div>

        <div className="relative">
          {/* Animated connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute left-0 right-0 top-[20px] hidden h-px bg-signal md:block"
            aria-hidden
          />

          <div className="grid gap-10 md:grid-cols-4 md:gap-6">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                <div className="mb-5 flex items-center gap-4">
                  <span className="font-serif text-3xl text-signal font-semibold">
                    {s.n}
                  </span>
                  <span className="hidden md:block h-px flex-1 bg-rule" />
                </div>
                <h3 className="font-serif text-2xl mb-2 font-semibold">
                  {s.title}
                </h3>
                <p className="text-ink-muted text-pretty">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
