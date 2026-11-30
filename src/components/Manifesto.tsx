"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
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

  const opacity = useTransform(progress, [start, end], [0.14, 1]);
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

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 85%"],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 0.92], [0, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.76, 0.96], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.76, 0.96], [10, 0]);

  const isChinese = content.tokens.some((t) => /[\u4e00-\u9fff]/.test(t));

  if (reducedMotion) {
    return (
      <section
        id="manifesto"
        className="relative bg-gradient-to-b from-zinc-50 via-zinc-100/80 to-zinc-100/80 py-24 dark:from-zinc-950 dark:via-zinc-900/50 dark:to-zinc-900/50"
      >
        <div className="page-container">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            {content.label}
          </p>
          <p className="mt-6 max-w-[26ch] font-display text-[clamp(2.1rem,4.5vw,4.35rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-zinc-900 dark:text-zinc-50">
            {content.tokens.join(isChinese ? "" : " ")}
          </p>
          <p className="mt-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {content.caption}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="manifesto"
      className="relative h-[170vh] bg-gradient-to-b from-zinc-50 via-zinc-100/80 to-zinc-100/80 dark:from-zinc-950 dark:via-zinc-900/50 dark:to-zinc-900/50 md:h-[190vh]"
    >
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="page-container">
          <div className="mb-8 flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              {content.label}
            </span>
            <div className="h-px w-20 overflow-hidden bg-zinc-300/70 dark:bg-zinc-800">
              <motion.div
                style={{ scaleX: barScaleX }}
                className="h-full w-full origin-left bg-zinc-900 dark:bg-zinc-100"
              />
            </div>
          </div>

          <p
            className={`max-w-[26ch] font-display text-[clamp(2rem,4.3vw,4.25rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-zinc-900 dark:text-zinc-50 ${
              isChinese ? "flex flex-wrap gap-x-1" : "flex flex-wrap gap-x-[0.26em] gap-y-1"
            }`}
          >
            {content.tokens.map((token, idx) => (
              <ManifestoToken
                key={`${idx}-${token}`}
                text={token}
                index={idx}
                total={content.tokens.length}
                progress={scrollYProgress}
              />
            ))}
          </p>

          <motion.p
            style={{ opacity: captionOpacity, y: captionY }}
            className="mt-8 text-sm font-medium tracking-tight text-zinc-500 dark:text-zinc-400 sm:text-base"
          >
            {content.caption}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
