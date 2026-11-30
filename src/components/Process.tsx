"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { ProcessStep, SiteContent } from "@/data/content";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { ScrollAct } from "./ScrollAct";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface ProcessProps {
  content: SiteContent["process"];
}

const NODE_THRESHOLDS = [0.08, 0.5, 0.92] as const;

function ProcessStepCard({
  step,
  idx,
  railProgress,
  reducedMotion,
}: {
  step: ProcessStep;
  idx: number;
  railProgress: MotionValue<number>;
  reducedMotion: boolean | null;
}) {
  const threshold = NODE_THRESHOLDS[idx] ?? 0.5;
  const nodeScale = useTransform(
    railProgress,
    [Math.max(0, threshold - 0.14), threshold],
    [0.88, 1]
  );
  const nodeOpacity = useTransform(
    railProgress,
    [Math.max(0, threshold - 0.14), threshold],
    [0.5, 1]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE_EDITORIAL }}
      className="relative"
    >
      {/* Node + Number */}
      <div className="flex items-center gap-3">
        <motion.span
          style={reducedMotion ? undefined : { scale: nodeScale, opacity: nodeOpacity }}
          className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-50 ring-1 ring-zinc-300 dark:bg-zinc-950 dark:ring-zinc-700"
        >
          {step.highlight ? (
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06C755] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#06C755]" />
            </span>
          ) : (
            <span className="h-2 w-2 rounded-full bg-zinc-700 dark:bg-zinc-300" />
          )}
        </motion.span>
        <span className="relative z-10 bg-zinc-50 pr-3 font-display text-sm font-semibold text-zinc-400 tabular-nums dark:bg-zinc-950 dark:text-zinc-500">
          {step.number}
        </span>
      </div>

      <SpotlightCard className="mt-6 h-[calc(100%-3.5rem)] rounded-3xl bg-zinc-100 p-7 dark:border dark:border-zinc-800/80 dark:bg-zinc-900 sm:p-9">
        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50 sm:text-2xl">
          {step.title}
        </h3>
        <p className="mt-3.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          {step.description}
        </p>
      </SpotlightCard>
    </motion.div>
  );
}

export function Process({ content }: ProcessProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 80%", "center 45%"],
  });

  const railProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  return (
    <ScrollAct id="process" className="bg-zinc-50 py-20 dark:bg-zinc-950 md:py-32">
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

        {/* Horizontal 01 -> 02 -> 03 Milestone Rail */}
        <div ref={railRef} className="relative mt-12 md:mt-16">
          {/* Desktop 1px horizontal connector rail with scroll-drawn progress */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[15px] hidden h-px overflow-hidden bg-zinc-200 dark:bg-zinc-800 md:block"
          >
            <motion.div
              style={reducedMotion ? undefined : { scaleX: railProgress }}
              className="h-full w-full origin-left bg-zinc-900 dark:bg-zinc-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {content.steps.map((step, idx) => (
              <ProcessStepCard
                key={step.number}
                step={step}
                idx={idx}
                railProgress={railProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </ScrollAct>
  );
}
