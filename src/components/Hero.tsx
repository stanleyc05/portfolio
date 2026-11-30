"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Video } from "lucide-react";
import { SITE_CONFIG, type SiteContent } from "@/data/content";
import { useTaipeiTime } from "@/hooks/useTaipeiTime";
import type { Theme } from "@/hooks/useTheme";
import { EASE_EDITORIAL } from "@/lib/motion";
import { AmbientField } from "./AmbientField";
import { PillButton } from "./PillButton";
import { scrollToId } from "./SmoothScroll";
import { SpotlightCard } from "./SpotlightCard";

interface HeroProps {
  content: SiteContent["hero"];
  theme: Theme;
}

export function Hero({ content, theme }: HeroProps) {
  const taipeiTime = useTaipeiTime();
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[calc(100svh-5rem)] flex-col justify-between pb-10 pt-10 md:pb-14 md:pt-16"
    >
      {/* Full-bleed interactive particle canvas fading smoothly into Manifesto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_68%,transparent_100%)]"
      >
        <AmbientField theme={theme} />
      </div>

      <div className="page-container relative z-10 my-auto grid grid-cols-1 items-center gap-12 py-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Left: Typography-First Editorial Hero */}
        <motion.div
          style={reducedMotion ? undefined : { opacity: leftOpacity, y: leftY }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="mb-7 inline-flex items-center gap-2 rounded-full bg-zinc-100/90 px-4 py-2 text-xs font-medium text-zinc-600 backdrop-blur-xs dark:bg-zinc-900/90 dark:text-zinc-300 sm:text-[13px]"
          >
            <Video className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
            <span>{content.eyebrow}</span>
          </motion.div>

          {/* Masked Headline Reveal (glebich.com cue) */}
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-zinc-900 dark:text-zinc-50">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                className="block"
              >
                {content.headlineLine1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
                className="block text-zinc-500 dark:text-zinc-400"
              >
                {content.headlineLine2}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }}
            className="mt-7 max-w-[60ch] text-base leading-[1.6] text-zinc-600 dark:text-zinc-400 sm:text-lg lg:text-[19px]"
          >
            {content.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26, ease: EASE_EDITORIAL }}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <PillButton
              href="#contact"
              onClick={() => scrollToId("contact")}
              variant="primary"
              className="px-7 py-3.5 text-[15px]"
            >
              {content.primaryCta}
            </PillButton>
            <PillButton
              href={SITE_CONFIG.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="line"
              className="px-7 py-3.5 text-[15px]"
            >
              {content.secondaryCta}
            </PillButton>
          </motion.div>
        </motion.div>

        {/* Right: Trial & Teaching Snapshot Card with differential 2.5D parallax */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL }}
          style={reducedMotion ? undefined : { y: cardY, scale: cardScale }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="rounded-3xl bg-zinc-100/90 p-7 backdrop-blur-xs dark:border dark:border-zinc-800/80 dark:bg-zinc-900/90 sm:p-9 lg:p-10">
            {/* Live Status + Taipei GMT+8 Clock Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-6">
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06C755] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#06C755]" />
                </span>
                {content.snapshot.statusLabel}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-zinc-600 tabular-nums dark:bg-zinc-950 dark:text-zinc-300">
                <span>{content.snapshot.taipeiLabel}</span>
                <span className="text-zinc-300 dark:text-zinc-700">·</span>
                <span className="text-zinc-900 dark:text-zinc-100">{taipeiTime}</span>
                <span className="text-xs text-zinc-400">GMT+8</span>
              </span>
            </div>

            <div className="border-t border-zinc-200/90 pt-6 dark:border-zinc-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                {content.snapshot.title}
              </p>

              <dl className="mt-4 divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
                {content.snapshot.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-0.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <dt className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                      {row.label}
                    </dt>
                    <dd className="text-[15px] font-medium text-zinc-900 tabular-nums dark:text-zinc-100 sm:text-right sm:text-base">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 rounded-2xl bg-white/80 px-4 py-3.5 text-[13px] leading-relaxed text-zinc-500 dark:bg-zinc-950/60 dark:text-zinc-400">
                {content.snapshot.footerNote}
              </p>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Subtle bottom chapter scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4, ease: EASE_EDITORIAL }}
        className="page-container relative z-10 flex justify-center pt-4 md:justify-start"
      >
        <a
          href="#manifesto"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("manifesto");
          }}
          className="group inline-flex items-center gap-2 text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
        >
          <span className="link-sweep">{content.scrollCue}</span>
          <motion.span
            animate={reducedMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
