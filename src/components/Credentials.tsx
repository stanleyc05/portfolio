"use client";

import { motion } from "framer-motion";
import type { SiteContent } from "@/data/content";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { AnimatedMetric } from "./AnimatedMetric";
import { ScrollAct } from "./ScrollAct";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface CredentialsProps {
  content: SiteContent["credentials"];
}

export function Credentials({ content }: CredentialsProps) {
  return (
    <ScrollAct
      id="credentials"
      className="bg-gradient-to-b from-zinc-100/55 via-zinc-100/55 to-transparent py-20 dark:from-zinc-900/40 dark:via-zinc-900/40 dark:to-transparent md:py-32"
    >
      <div className="page-container">
        <SectionHeader
          index={content.index}
          label={content.label}
          actionLabel={content.actionLabel}
          actionHref="#contact"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="max-w-4xl"
        >
          <h2 className="font-display text-[clamp(2rem,3.3vw,3.35rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-zinc-900 dark:text-zinc-50">
            {content.heading}
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg lg:text-[19px]">
            {content.subheading}
          </p>
        </motion.div>

        {/* Verified Credential Score Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {content.scores.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200/70 bg-white p-7 transition-colors duration-300 hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-950/80 dark:hover:border-zinc-700 sm:p-9 lg:p-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {item.label}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
                    {item.badge}
                  </span>
                </div>

                <div className="my-7 font-display text-[clamp(3.25rem,4.8vw,5rem)] font-semibold leading-none tracking-[-0.045em] text-zinc-900 dark:text-zinc-50">
                  <AnimatedMetric value={item.score} />
                </div>

                <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                  {item.detail}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Mentor Background & Teaching Methodology Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
          className="mt-6"
        >
          <SpotlightCard
            hoverLift={false}
            className="rounded-3xl border border-zinc-200/70 bg-white p-8 dark:border-zinc-800/80 dark:bg-zinc-950/80 sm:p-11 lg:p-14"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {content.about.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug tracking-[-0.025em] text-zinc-900 dark:text-zinc-50 sm:text-3xl lg:text-[34px]">
                  {content.about.heading}
                </h3>
                <div className="mt-6 space-y-4 text-base leading-[1.65] text-zinc-600 dark:text-zinc-400 sm:text-[17px]">
                  {content.about.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-5">
                <dl className="divide-y divide-zinc-200/80 rounded-2xl bg-zinc-50 px-6 py-3 dark:divide-zinc-800 dark:bg-zinc-900/70">
                  {content.about.highlights.map((item) => (
                    <div key={item.label} className="py-4">
                      <dt className="text-[13px] font-medium text-zinc-400 dark:text-zinc-500">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-[15px] font-semibold text-zinc-900 dark:text-zinc-100 sm:text-base">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </ScrollAct>
  );
}
