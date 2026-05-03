"use client";

import { motion } from "framer-motion";
import { COMPANY } from "@/lib/data/company";

const STATS = [
  { value: COMPANY.stats.yearsInBusiness.toString(), label: "Years moving" },
  { value: COMPANY.stats.movesCompleted, label: "Moves completed" },
  { value: COMPANY.stats.insuranceCoverage, label: "Insurance coverage" },
];

export function StatBlock() {
  return (
    <section className="container-tight py-24 md:py-32" aria-labelledby="stats-heading">
      <div className="max-w-2xl mb-14">
        <p className="eyebrow mb-4">Why us</p>
        <h2 id="stats-heading" className="text-h1 font-serif font-semibold text-balance">
          The numbers behind <span className="italic">"steady."</span>
        </h2>
      </div>

      <div className="grid gap-12 md:gap-6 md:grid-cols-3 border-t border-rule pt-12">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p
              className="font-serif font-semibold text-signal leading-none"
              style={{ fontSize: "clamp(4rem, 8vw, 7rem)", letterSpacing: "-0.04em" }}
            >
              {s.value}
            </p>
            <p className="mt-4 text-sm uppercase tracking-eyebrow text-ink-muted">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
