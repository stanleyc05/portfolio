"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SITE_CONFIG, type SiteContent } from "@/data/content";
import { useTaipeiTime } from "@/hooks/useTaipeiTime";

interface FooterProps {
  content: SiteContent["footer"];
  navLinks: SiteContent["nav"]["links"];
}

export function Footer({ content, navLinks }: FooterProps) {
  const taipeiTime = useTaipeiTime();
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const watermarkY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.85], [0.35, 1]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-zinc-200/80 bg-gradient-to-b from-zinc-100/70 to-transparent dark:border-zinc-800/80 dark:from-zinc-900/60 dark:to-transparent"
    >
      <div className="page-container pt-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-xl">
              {SITE_CONFIG.englishName}{" "}
              <span className="text-sm font-medium text-zinc-400 dark:text-zinc-500">
                {SITE_CONFIG.chineseName}
              </span>
            </p>
            {content.tagline && (
              <p className="mt-2 text-[15px] text-zinc-500 dark:text-zinc-400">
                {content.tagline}
              </p>
            )}
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-zinc-500 dark:text-zinc-400"
          >
            <a
              href="#credentials"
              className="link-sweep transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {navLinks.credentials}
            </a>
            <a
              href="#courses"
              className="link-sweep transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {navLinks.courses}
            </a>
            <a
              href="#process"
              className="link-sweep transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {navLinks.process}
            </a>
            <a
              href="#faq"
              className="link-sweep transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {navLinks.faq}
            </a>
            <a
              href="#speaking-check"
              className="link-sweep transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {navLinks.speakingEval}
            </a>
            <a
              href="#contact"
              className="link-sweep transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {navLinks.contact}
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 py-6 text-[13px] text-zinc-400 dark:border-zinc-800/80 dark:text-zinc-500">
          <p>
            © {year} {SITE_CONFIG.englishName}. {content.rights}
          </p>
          <p className="tabular-nums">
            {content.taipeiLabel} · {taipeiTime} GMT+8
          </p>
        </div>
      </div>

      {/* Oversized Low-Contrast Cropped Wordmark with scroll-linked rise */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 text-center"
      >
        <motion.p
          style={reducedMotion ? undefined : { y: watermarkY, opacity: watermarkOpacity }}
          className="translate-y-[22%] font-display text-[clamp(4.5rem,14.5vw,16rem)] font-semibold leading-[0.82] tracking-[-0.045em] text-zinc-200/85 dark:text-zinc-800/70"
        >
          {content.watermark}
        </motion.p>
      </div>
    </footer>
  );
}
