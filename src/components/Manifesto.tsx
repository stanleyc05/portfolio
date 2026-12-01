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
import type { SiteContent } from "@/data/content";

interface ManifestoProps {
  content: SiteContent["manifesto"];
}

interface TokenProps {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ManifestoToken({ text, index, total, progress }: TokenProps) {
  const start = (index / total) * 0.78;
  const end = Math.min(1, ((index + 1) / total) * 0.78 + 0.14);

  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const y = useTransform(progress, [start, end], [8, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block will-change-[opacity,transform]"
    >
      {text}
    </motion.span>
  );
}

export function Manifesto({ content }: ManifestoProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress: zoomRaw } = useScroll({
    target: containerRef,
    offset: ["start end", "start 12%"],
  });

  const smoothZoom = useSpring(zoomRaw, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });

  const portalScale = useTransform(smoothZoom, [0, 1], [0.68, 1]);
  const portalRadius = useTransform(smoothZoom, [0, 1], ["2.75rem", "2rem"]);

  const { scrollYProgress: wordProgress } = useScroll({
    target: containerRef,
    offset: ["start 35%", "end 85%"],
  });

  const barScaleX = useTransform(wordProgress, [0, 0.92], [0, 1]);
  const captionOpacity = useTransform(wordProgress, [0.74, 0.95], [0, 1]);
  const captionY = useTransform(wordProgress, [0.74, 0.95], [10, 0]);

  const isChinese = content.tokens.some((t) => /[\u4e00-\u9fff]/.test(t));

  if (reducedMotion) {
    return (
      <section id="manifesto" className="relative py-16 md:py-24">
        <div className="page-container">
          <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 p-8 text-zinc-50 shadow-2xl shadow-zinc-950/15 dark:border dark:border-zinc-800/90 dark:bg-zinc-900 sm:p-14 lg:p-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_65%)]"
            />
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {content.label}
              </p>
              <p className="mt-7 max-w-[26ch] font-display text-[clamp(2rem,4.2vw,4.15rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-zinc-50">
                {content.tokens.join(isChinese ? "" : " ")}
              </p>
              <p className="mt-8 text-sm font-medium text-zinc-400 sm:text-base">
                {content.caption}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="manifesto"
      className="relative h-[155vh] py-12 md:h-[175vh] md:py-20"
    >
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="page-container">
          <motion.div
            style={{ scale: portalScale, borderRadius: portalRadius }}
            className="relative overflow-hidden bg-zinc-950 p-8 text-zinc-50 shadow-2xl shadow-zinc-950/15 will-change-transform dark:border dark:border-zinc-800/90 dark:bg-zinc-900 sm:p-14 lg:p-20"
          >
            {/* Subtle radial highlight inside the Philosophy portal box */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_65%)]"
            />

            <div className="relative z-10">
              <div className="mb-8 flex items-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  {content.label}
                </span>
                <div className="h-px w-24 overflow-hidden bg-zinc-800">
                  <motion.div
                    style={{ scaleX: barScaleX }}
                    className="h-full w-full origin-left bg-zinc-100"
                  />
                </div>
              </div>

              <p
                className={`max-w-[26ch] font-display text-[clamp(1.9rem,4.1vw,4.1rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-zinc-50 ${
                  isChinese
                    ? "flex flex-wrap gap-x-1"
                    : "flex flex-wrap gap-x-[0.26em] gap-y-1"
                }`}
              >
                {content.tokens.map((token, idx) => (
                  <ManifestoToken
                    key={`${idx}-${token}`}
                    text={token}
                    index={idx}
                    total={content.tokens.length}
                    progress={wordProgress}
                  />
                ))}
              </p>

              <motion.p
                style={{ opacity: captionOpacity, y: captionY }}
                className="mt-8 text-sm font-medium tracking-tight text-zinc-400 sm:text-base"
              >
                {content.caption}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
