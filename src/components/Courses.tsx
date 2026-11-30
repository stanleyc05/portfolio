"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import type { CourseTrackId, SiteContent } from "@/data/content";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { PillButton } from "./PillButton";
import { ScrollAct } from "./ScrollAct";
import { SectionHeader } from "./SectionHeader";
import { scrollToId } from "./SmoothScroll";
import { SpotlightCard } from "./SpotlightCard";

interface CoursesProps {
  content: SiteContent["courses"];
  onSelectTrackForContact: (trackId: CourseTrackId) => void;
}

export function Courses({ content, onSelectTrackForContact }: CoursesProps) {
  const [activeId, setActiveId] = useState<CourseTrackId>("business");
  const activeTrack =
    content.tracks.find((track) => track.id === activeId) ?? content.tracks[0];

  const handleInquire = (trackId: CourseTrackId) => {
    onSelectTrackForContact(trackId);
    scrollToId("contact");
  };

  return (
    <ScrollAct id="courses" className="bg-zinc-50 py-20 dark:bg-zinc-950 md:py-32">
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
          <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg lg:text-[19px]">
            {content.subheading}
          </p>
        </motion.div>

        {/* Interactive 4-Track Pill Tabs */}
        <div
          role="tablist"
          aria-label={content.label}
          className="mt-10 inline-flex max-w-full flex-wrap gap-1.5 rounded-2xl bg-zinc-100 p-2 dark:border dark:border-zinc-800/80 dark:bg-zinc-900 sm:rounded-full"
        >
          {content.tracks.map((track) => {
            const isActive = track.id === activeId;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`course-panel-${track.id}`}
                id={`course-tab-${track.id}`}
                onClick={() => setActiveId(track.id)}
                className={`relative z-10 rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors ${
                  isActive
                    ? "text-zinc-900 dark:text-zinc-50"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-course-tab"
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-xs dark:bg-zinc-800"
                  />
                )}
                {track.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Ultra-Concise Track Panel with blur + stagger reveal */}
        <div className="mt-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack.id}
              role="tabpanel"
              id={`course-panel-${activeTrack.id}`}
              aria-labelledby={`course-tab-${activeTrack.id}`}
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            >
              <SpotlightCard
                hoverLift={false}
                className="rounded-3xl bg-zinc-100 p-8 dark:border dark:border-zinc-800/80 dark:bg-zinc-900 sm:p-11 lg:p-14"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-950 dark:text-zinc-300">
                        {content.idealForLabel}
                      </span>
                      <p className="mt-3.5 text-[15px] leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-base">
                        {activeTrack.idealFor}
                      </p>
                      <h3 className="mt-5 font-display text-2xl font-semibold leading-snug tracking-[-0.025em] text-zinc-900 dark:text-zinc-50 sm:text-3xl lg:text-[34px]">
                        {activeTrack.headline}
                      </h3>
                    </div>

                    <div className="mt-8">
                      <PillButton
                        variant="primary"
                        onClick={() => handleInquire(activeTrack.id)}
                        className="px-7 py-3.5 text-[15px]"
                      >
                        {activeTrack.ctaLabel}
                      </PillButton>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="rounded-2xl bg-white/90 p-7 dark:bg-zinc-950/70 sm:p-9">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {content.focusLabel}
                      </p>
                      <ul className="mt-6 space-y-5">
                        {activeTrack.points.map((point, idx) => (
                          <motion.li
                            key={point}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: 0.08 + idx * 0.05,
                              ease: EASE_EDITORIAL,
                            }}
                            className="flex items-start gap-3.5"
                          >
                            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-[17px]">
                              {point}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </ScrollAct>
  );
}
