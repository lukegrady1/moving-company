"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type FaqItem = { q: string; a: string };

export function FAQ({
  items,
  eyebrow = "FAQ",
  heading = "The questions we hear most.",
}: {
  items: FaqItem[];
  eyebrow?: string;
  heading?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="container-tight py-24 md:py-32" aria-labelledby="faq-heading">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h2 id="faq-heading" className="text-h1 font-serif font-semibold text-balance">
            {heading}
          </h2>
        </div>

        <div className="border-t border-rule">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-rule">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-signal"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                >
                  <span className="font-serif text-xl md:text-2xl font-semibold text-balance">
                    {item.q}
                  </span>
                  <Plus
                    className={cn(
                      "h-5 w-5 mt-2 flex-shrink-0 text-ink-muted transition-transform duration-300",
                      isOpen && "rotate-45 text-signal"
                    )}
                    aria-hidden
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="pb-6 pr-12 text-ink-muted text-pretty">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
