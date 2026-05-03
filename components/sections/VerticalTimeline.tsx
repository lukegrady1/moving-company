"use client";

import { motion } from "framer-motion";

export function VerticalTimeline({
  steps,
}: {
  steps: { title: string; body: string }[];
}) {
  return (
    <section className="bg-paper py-20 md:py-28 border-y border-rule" aria-labelledby="how-it-works-heading">
      <div className="container-tight">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-4">How it works</p>
          <h2 id="how-it-works-heading" className="font-serif font-semibold text-balance" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
            From first call <span className="italic">to last walkthrough.</span>
          </h2>
        </div>

        <div className="relative max-w-3xl">
          <div className="absolute left-[18px] top-2 bottom-2 w-px bg-signal/30" aria-hidden />
          <ol className="space-y-10">
            {steps.map((s, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative pl-14"
              >
                <div className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-signal text-white font-serif font-semibold text-sm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-2">{s.title}</h3>
                <p className="text-ink-muted text-pretty max-w-2xl">{s.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
