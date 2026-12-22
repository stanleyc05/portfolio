"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { X } from "lucide-react";
import { SITE_CONFIG, type SiteContent } from "@/data/content";
import { useTaipeiTime } from "@/hooks/useTaipeiTime";
import { EASE_EDITORIAL } from "@/lib/motion";

interface FooterProps {
  content: SiteContent["footer"];
  navLinks: SiteContent["nav"]["links"];
}

export function Footer({ content, navLinks }: FooterProps) {
  const taipeiTime = useTaipeiTime();
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (!privacyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPrivacyOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [privacyOpen]);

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
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>
              © {year} {SITE_CONFIG.englishName}. {content.rights}
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="link-sweep cursor-pointer transition-colors hover:text-zinc-700 dark:hover:text-zinc-300"
            >
              {content.privacy.triggerLabel}
            </button>
          </div>
          <p className="tabular-nums">
            {content.taipeiLabel} · {taipeiTime} GMT+8
          </p>
        </div>
      </div>

      {/* Privacy & Data Handling Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-modal-title"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-zinc-200/80 bg-white p-7 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="privacy-modal-title"
                  className="font-display text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-2xl"
                >
                  {content.privacy.title}
                </h2>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label={content.privacy.closeLabel}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {content.privacy.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {section.heading}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 border-t border-zinc-200/80 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                {content.privacy.updatedLabel}{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-medium text-zinc-800 underline underline-offset-2 dark:text-zinc-200"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
