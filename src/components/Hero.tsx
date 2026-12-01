"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE_CONFIG, type SiteContent } from "@/data/content";
import { EASE_EDITORIAL } from "@/lib/motion";
import { PillButton } from "./PillButton";
import { scrollToId } from "./SmoothScroll";

interface HeroProps {
  content: SiteContent["hero"];
}

export function Hero({ content }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const [typedCount, setTypedCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  useEffect(() => {
    if (reducedMotion) {
      setTypedCount(content.title.length);
      setTypingDone(true);
      return;
    }

    setTypedCount(0);
    setTypingDone(false);

    const hasCJK = /[\u4e00-\u9fff]/.test(content.title);
    const charDelay = hasCJK ? 65 : 42;
    let current = 0;
    let timerId = 0;
    let doneTimerId = 0;

    const step = () => {
      current += 1;
      setTypedCount(current);
      if (current < content.title.length) {
        timerId = window.setTimeout(step, charDelay);
      } else {
        doneTimerId = window.setTimeout(() => setTypingDone(true), 140);
      }
    };

    timerId = window.setTimeout(step, 180);

    return () => {
      window.clearTimeout(timerId);
      window.clearTimeout(doneTimerId);
    };
  }, [content.title, reducedMotion]);

  const displayedTitle = reducedMotion
    ? content.title
    : content.title.slice(0, typedCount);
  const showAfterTitle = Boolean(reducedMotion) || typingDone;

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[calc(100svh-5rem)] flex-col items-center justify-between pb-10 pt-8 text-center md:pb-14 md:pt-12"
    >
      <motion.div
        style={reducedMotion ? undefined : { opacity: heroOpacity, y: heroY }}
        className="page-container my-auto flex flex-col items-center py-10"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center">
          {/* Grand Centered Typewriter Title */}
          <h1
            aria-label={content.title}
            className="min-h-[1.15em] font-display text-[clamp(2.8rem,6.2vw,5.6rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-zinc-900 dark:text-zinc-50"
          >
            <span className="sr-only">{content.title}</span>
            <span aria-hidden="true">
              {displayedTitle}
              {!reducedMotion && (
                <motion.span
                  animate={
                    typingDone
                      ? { opacity: 0 }
                      : { opacity: [1, 1, 0, 0] }
                  }
                  transition={
                    typingDone
                      ? { duration: 0.45, delay: 0.35 }
                      : { duration: 0.75, repeat: Infinity, times: [0, 0.49, 0.5, 1] }
                  }
                  className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] rounded-full bg-zinc-900 align-baseline dark:bg-zinc-100"
                />
              )}
            </span>
          </h1>

          {/* Subtitle: revealed after typewriter completes */}
          <motion.p
            initial={false}
            animate={
              showAfterTitle
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.65, delay: showAfterTitle ? 0.05 : 0, ease: EASE_EDITORIAL }}
            className="mt-6 font-display text-[clamp(1.35rem,2.4vw,2rem)] font-medium tracking-[-0.02em] text-zinc-500 dark:text-zinc-400"
          >
            {content.subtitle}
          </motion.p>

          {/* Qualifications Bio Line */}
          <motion.p
            initial={false}
            animate={
              showAfterTitle
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.65, delay: showAfterTitle ? 0.18 : 0, ease: EASE_EDITORIAL }}
            className="mt-5 text-sm font-medium tracking-wide text-zinc-600 tabular-nums dark:text-zinc-400 sm:text-base"
          >
            {content.qualifications}
          </motion.p>

          {/* Dual Pill CTAs */}
          <motion.div
            initial={false}
            animate={
              showAfterTitle
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.65, delay: showAfterTitle ? 0.3 : 0, ease: EASE_EDITORIAL }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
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
        </div>
      </motion.div>

      {/* Subtle bottom chapter scroll cue */}
      <motion.div
        initial={false}
        animate={showAfterTitle ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.6, delay: showAfterTitle ? 0.45 : 0, ease: EASE_EDITORIAL }}
        className="page-container flex justify-center pt-4"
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
