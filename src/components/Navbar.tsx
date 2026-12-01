"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { Locale, SiteContent } from "@/data/content";
import type { Theme } from "@/hooks/useTheme";
import { EASE_EDITORIAL } from "@/lib/motion";
import { PillButton } from "./PillButton";

interface NavbarProps {
  content: SiteContent["nav"];
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  theme: Theme;
  onToggleTheme: () => void;
  activeSection?: string;
}

export function Navbar({
  content,
  locale,
  onChangeLocale,
  theme,
  onToggleTheme,
  activeSection = "",
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reducedMotion = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest <= 120 || mobileOpen) {
      setHidden(false);
      return;
    }
    if (latest > previous && latest - previous > 4) {
      setHidden(true);
    } else if (previous - latest > 4) {
      setHidden(false);
    }
  });

  const navItems = [
    { id: "credentials", href: "#credentials", label: content.links.credentials },
    { id: "courses", href: "#courses", label: content.links.courses },
    { id: "process", href: "#process", label: content.links.process },
    { id: "faq", href: "#faq", label: content.links.faq },
    { id: "contact", href: "#contact", label: content.links.contact },
  ];

  return (
    <motion.header
      animate={{ y: hidden && !reducedMotion ? "-100%" : "0%" }}
      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
      className="sticky top-0 z-50 w-full"
    >
      {/* Hairline scroll-progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-zinc-900/80 dark:bg-zinc-100/80"
      />

      {/* Soft gradient-masked frosted backdrop (causal.so cue) */}
      <div
        aria-hidden="true"
        className="nav-masked-blur pointer-events-none absolute inset-x-0 top-0 h-28"
      />

      <div className="page-container relative flex h-20 items-center justify-between">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap font-display text-base font-semibold tracking-tight text-zinc-900 transition-opacity hover:opacity-80 dark:text-zinc-50 sm:gap-2 sm:text-[19px]"
        >
          <span>{content.brand}</span>
          <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
            {content.brandSub}
          </span>
        </a>

        {/* Desktop Center Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[15px] font-medium transition-colors ${
                  isActive
                    ? "text-zinc-900 dark:text-zinc-50"
                    : "link-sweep text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-zinc-900 dark:bg-zinc-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Bilingual Segmented Pill Toggle */}
          <div
            role="group"
            aria-label="Language"
            className="relative flex items-center rounded-full bg-zinc-100 p-0.5 text-xs font-medium dark:bg-zinc-900 sm:text-[13px]"
          >
            {(["zh-TW", "en"] as const).map((langOption) => {
              const active = locale === langOption;
              return (
                <button
                  key={langOption}
                  type="button"
                  onClick={() => onChangeLocale(langOption)}
                  className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1 transition-colors sm:px-3 ${
                    active
                      ? "text-zinc-900 dark:text-zinc-50"
                      : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-lang-pill"
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-xs dark:bg-zinc-800"
                    />
                  )}
                  {langOption === "zh-TW" ? "繁中" : "EN"}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={content.themeToggleLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200/80 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Desktop Compact CTA */}
          <div className="hidden sm:block">
            <PillButton href="#contact" className="px-5 py-2.5 text-[13px]" showExpandingArrow={false}>
              {content.cta}
            </PillButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? content.menuCloseLabel : content.menuOpenLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="mx-4 mt-1 rounded-2xl border border-zinc-200/80 bg-white/95 p-4 shadow-lg backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
              <PillButton
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                {content.cta}
              </PillButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
