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
import { BookOpen, Compass, Video } from "lucide-react";
import type { ProcessStep, SiteContent } from "@/data/content";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { ScrollAct } from "./ScrollAct";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface ProcessProps {
  content: SiteContent["process"];
}

const NODE_THRESHOLDS = [0.06, 0.5, 0.92] as const;
const STEP_ICONS = [Video, Compass, BookOpen] as const;

function ProcessStepCard({
  step,
  idx,
  isLast,
  railProgress,
  reducedMotion,
}: {
  step: ProcessStep;
  idx: number;
  isLast: boolean;
  railProgress: MotionValue<number>;
  reducedMotion: boolean | null;
}) {
  const threshold = NODE_THRESHOLDS[idx] ?? 0.5;
  const startThreshold = Math.max(0, threshold - 0.16);
  const nodeScale = useTransform(railProgress, [startThreshold, threshold], [0.88, 1]);
  const nodeOpacity = useTransform(railProgress, [startThreshold, threshold], [0.55, 1]);
  const Icon = STEP_ICONS[idx] ?? BookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE_EDITORIAL }}
      className="relative flex gap-4 md:block"
    >
      {/* Mobile Left Vertical Rail Gutter */}
      <div className="flex flex-col items-center md:hidden" aria-hidden="true">
        <motion.span
          style={reducedMotion ? undefined : { scale: nodeScale, opacity: nodeOpacity }}
          className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-display text-xs font-semibold tabular-nums ${
            step.highlight
              ? "border-[#06C755]/45 bg-zinc-50 text-zinc-900 shadow-[0_0_16px_rgba(6,199,85,0.22)] dark:bg-zinc-950 dark:text-zinc-50"
              : "border-zinc-300 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
          }`}
        >
          {step.number}
        </motion.span>
        {!isLast && (
          <div className="mt-2 w-px flex-1 bg-gradient-to-b from-zinc-300 via-zinc-200 to-transparent dark:from-zinc-700 dark:via-zinc-800 dark:to-transparent" />
        )}
      </div>

      {/* Desktop Top Milestone Node + Vertical Stem into Card */}
      <div className="hidden md:flex md:flex-col md:items-start">
        <div className="relative z-10 flex items-center gap-3">
          <motion.span
            style={reducedMotion ? undefined : { scale: nodeScale, opacity: nodeOpacity }}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-shadow ${
              step.highlight
                ? "border-[#06C755]/45 bg-zinc-50 shadow-[0_0_18px_rgba(6,199,85,0.22)] dark:bg-zinc-950"
                : "border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950"
            }`}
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
          <span className="bg-zinc-50 pr-3 font-display text-xs font-semibold tracking-widest text-zinc-400 uppercase tabular-nums dark:bg-zinc-950 dark:text-zinc-500">
            {step.number}
          </span>
        </div>

        {/* Hairline vertical stem connecting rail node to card */}
        <div
          aria-hidden="true"
          className="ml-5 h-6 w-px bg-gradient-to-b from-zinc-300 to-zinc-200/40 dark:from-zinc-700 dark:to-zinc-800/40"
        />
      </div>

      {/* Timeline Step Card */}
      <div className="flex-1 pb-2 md:pb-0">
        <SpotlightCard
          className={`group relative h-full overflow-hidden rounded-3xl p-7 transition-colors sm:p-8 ${
            step.highlight
              ? "border border-[#06C755]/25 bg-zinc-100/95 shadow-xs dark:border-[#06C755]/30 dark:bg-zinc-900"
              : "border border-zinc-200/80 bg-zinc-100/80 dark:border-zinc-800/80 dark:bg-zinc-900"
          }`}
        >
          {/* Top hairline highlight bar */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-[2px] ${
              step.highlight
                ? "bg-gradient-to-r from-[#06C755]/80 via-[#06C755]/35 to-transparent"
                : "bg-gradient-to-r from-zinc-400/50 via-zinc-300/20 to-transparent dark:from-zinc-600/50 dark:via-zinc-700/20"
            }`}
          />

          {/* Top Row: Step Icon Badge + Architectural Numeral */}
          <div className="flex items-center justify-between gap-4">
            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border ${
                step.highlight
                  ? "border-[#06C755]/25 bg-[#06C755]/10 text-[#059669] dark:border-[#06C755]/30 dark:bg-[#06C755]/15 dark:text-[#34d399]"
                  : "border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>

            <span className="font-display text-3xl font-semibold tracking-tight text-zinc-300 tabular-nums transition-colors group-hover:text-zinc-400 dark:text-zinc-700 dark:group-hover:text-zinc-600">
              {step.number}
            </span>
          </div>

          <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50 sm:text-[22px]">
            {step.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {step.description}
          </p>
        </SpotlightCard>
      </div>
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
    <ScrollAct id="process" className="py-20 md:py-32">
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
        </motion.div>

        {/* Horizontal (Desktop) / Vertical (Mobile) 01 -> 02 -> 03 Milestone Timeline */}
        <div ref={railRef} className="relative mt-12 md:mt-16">
          {/* Desktop scroll-drawn horizontal progress rail aligned with node center */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[19px] hidden h-[2px] overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800 md:block"
          >
            <motion.div
              style={reducedMotion ? undefined : { scaleX: railProgress }}
              className="h-full w-full origin-left bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 dark:from-zinc-100 dark:via-zinc-300 dark:to-zinc-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-8">
            {content.steps.map((step, idx) => (
              <ProcessStepCard
                key={step.number}
                step={step}
                idx={idx}
                isLast={idx === content.steps.length - 1}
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
