"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { SiteContent } from "@/data/content";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { ScrollAct } from "./ScrollAct";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface FAQProps {
  content: SiteContent["faq"];
}

export function FAQ({ content }: FAQProps) {
  // Non-exclusive accordion: users can open multiple items to compare answers cleanly
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <ScrollAct
      id="faq"
      ariaLabelledBy="faq-heading"
      disableTransform
      className="bg-zinc-50 py-20 dark:bg-zinc-950 md:py-32"
    >
      <div className="page-container">
        <SectionHeader index={content.index} label={content.label} />

      {/* Asymmetric 2-Column Split FAQ (causal.so cue) */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="lg:col-span-4"
        >
          <div className="lg:sticky lg:top-28">
            <h2
              id="faq-heading"
              className="font-display text-[clamp(2rem,3.1vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-zinc-900 dark:text-zinc-50"
            >
              {content.heading}
            </h2>

            <SpotlightCard
              hoverLift={false}
              className="mt-7 rounded-3xl bg-zinc-100 p-6 dark:border dark:border-zinc-800/80 dark:bg-zinc-900 sm:p-7"
            >
              <p className="text-[15px] font-semibold text-zinc-900 dark:text-zinc-100 sm:text-base">
                {content.trialCalloutTitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
                {content.trialCalloutBody}
              </p>
            </SpotlightCard>
          </div>
        </motion.div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {content.items.map((item, idx) => {
              const isOpen = openIndices.includes(idx);
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.question} className="py-6 sm:py-7">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleIndex(idx)}
                      className="group flex w-full items-start justify-between gap-4 text-left"
                    >
                      <span className="font-display text-lg font-medium leading-snug tracking-[-0.015em] text-zinc-900 transition-colors group-hover:text-zinc-600 dark:text-zinc-100 dark:group-hover:text-zinc-300 sm:text-[21px] lg:text-[22px]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors group-hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:bg-zinc-800"
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? "rotate-45 text-zinc-900 dark:text-zinc-100" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <p className="pr-10 pt-4 text-base leading-[1.65] text-zinc-600 dark:text-zinc-400 sm:text-[17px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </div>
    </ScrollAct>
  );
}
