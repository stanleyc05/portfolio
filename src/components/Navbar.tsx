"use client";

import { useId, useRef, useState } from "react";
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

interface NavbarProps {
  content: SiteContent["nav"];
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  theme: Theme;
  onToggleTheme: () => void;
  activeSection?: string;
}

/** Taiwan (ROC) flag — 20x14 rounded badge */
function TaiwanFlagIcon() {
  return (
    <svg
      viewBox="0 0 20 14"
      aria-hidden="true"
      className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-black/15 dark:ring-white/20"
    >
      {/* Crimson field */}
      <rect width="20" height="14" fill="#FE0000" />
      {/* Navy blue canton */}
      <rect width="10" height="7" fill="#000095" />
      {/* White 12-ray sun */}
      <g transform="translate(5 3.5)">
        <polygon
          fill="#FFFFFF"
          points="0,-2.6 0.45,-1.15 1.3,-2.25 0.95,-0.8 2.25,-1.3 1.15,-0.45 2.6,0 1.15,0.45 2.25,1.3 0.95,0.8 1.3,2.25 0.45,1.15 0,2.6 -0.45,1.15 -1.3,2.25 -0.95,0.8 -2.25,1.3 -1.15,0.45 -2.6,0 -1.15,-0.45 -2.25,-1.3 -0.95,-0.8 -1.3,-2.25 -0.45,-1.15"
        />
        <circle r="1.1" fill="#000095" />
        <circle r="0.88" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

/** Combined UK + US diagonally split flag — 20x14 rounded badge */
function UkUsSplitFlagIcon() {
  const uid = useId().replace(/:/g, "");
  const usClipId = `us-half-${uid}`;
  const ukClipId = `uk-half-${uid}`;

  return (
    <svg
      viewBox="0 0 20 14"
      aria-hidden="true"
      className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-black/15 dark:ring-white/20"
    >
      <defs>
        {/* Top-left triangle: US flag */}
        <clipPath id={usClipId}>
          <polygon points="0,0 20,0 0,14" />
        </clipPath>
        {/* Bottom-right triangle: UK Union Jack */}
        <clipPath id={ukClipId}>
          <polygon points="20,0 20,14 0,14" />
        </clipPath>
      </defs>

      {/* US Stars & Stripes in top-left diagonal half */}
      <g clipPath={`url(#${usClipId})`}>
        <rect width="20" height="14" fill="#FFFFFF" />
        <rect y="0" width="20" height="2" fill="#B22234" />
        <rect y="4" width="20" height="2" fill="#B22234" />
        <rect y="8" width="20" height="2" fill="#B22234" />
        <rect y="12" width="20" height="2" fill="#B22234" />
        <rect width="10" height="8" fill="#3C3B6E" />
        <circle cx="2.5" cy="2" r="0.55" fill="#FFFFFF" />
        <circle cx="5.2" cy="2" r="0.55" fill="#FFFFFF" />
        <circle cx="7.9" cy="2" r="0.55" fill="#FFFFFF" />
        <circle cx="3.85" cy="4" r="0.55" fill="#FFFFFF" />
        <circle cx="6.55" cy="4" r="0.55" fill="#FFFFFF" />
        <circle cx="2.5" cy="6" r="0.55" fill="#FFFFFF" />
        <circle cx="5.2" cy="6" r="0.55" fill="#FFFFFF" />
      </g>

      {/* UK Union Jack in bottom-right diagonal half */}
      <g clipPath={`url(#${ukClipId})`}>
        <rect width="20" height="14" fill="#012169" />
        <path d="M0,0 L20,14 M20,0 L0,14" stroke="#FFFFFF" strokeWidth="2.8" />
        <path d="M0,0 L20,14 M20,0 L0,14" stroke="#C8102E" strokeWidth="1.4" />
        <path d="M10,0 V14 M0,7 H20" stroke="#FFFFFF" strokeWidth="4.2" />
        <path d="M10,0 V14 M0,7 H20" stroke="#C8102E" strokeWidth="2.4" />
      </g>

      {/* Crisp diagonal seam */}
      <line x1="20" y1="0" x2="0" y2="14" stroke="#FFFFFF" strokeWidth="0.9" />
    </svg>
  );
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
  const suppressHideUntilRef = useRef(0);
  const reducedMotion = useReducedMotion();

  const keepHeaderOpen = () => {
    suppressHideUntilRef.current = Date.now() + 1800;
    setHidden(false);
  };

  const { scrollY, scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest <= 120 || mobileOpen || Date.now() < suppressHideUntilRef.current) {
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
    { id: "speaking-check", href: "#speaking-check", label: content.links.speakingEval },
    { id: "contact", href: "#contact", label: content.links.contact },
  ];

  const isDark = theme === "dark";

  return (
    <motion.header
      animate={{ y: hidden && !reducedMotion ? "-100%" : "0%" }}
      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
      onPointerDownCapture={keepHeaderOpen}
      onClickCapture={keepHeaderOpen}
      className="sticky top-0 z-50 w-full border-b border-zinc-200/75 bg-zinc-50/85 backdrop-blur-md dark:border-zinc-800/75 dark:bg-zinc-950/85"
    >
      {/* Hairline scroll-progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-zinc-900/80 dark:bg-zinc-100/80"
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

        {/* Desktop Links — pill dot/underline active indicator */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-zinc-950 dark:text-zinc-50"
                    : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-zinc-900 dark:bg-zinc-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Single Language Toggle Button with Flag */}
          <button
            type="button"
            onClick={() => onChangeLocale(locale === "zh-TW" ? "en" : "zh-TW")}
            aria-label={
              locale === "zh-TW"
                ? "Switch language to English"
                : "切換語言至繁體中文"
            }
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 px-1.5 text-xs font-medium text-zinc-700 transition-opacity hover:opacity-75 dark:text-zinc-200 sm:h-9 sm:gap-2 sm:px-2 sm:text-[13px]"
          >
            {locale === "zh-TW" ? (
              <>
                <TaiwanFlagIcon />
                <span>繁中</span>
              </>
            ) : (
              <>
                <UkUsSplitFlagIcon />
                <span>EN</span>
              </>
            )}
          </button>

          {/* Theme Toggle — Sun in light mode, softly white-glowing Moon in dark mode */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={content.themeToggleLabel}
            aria-pressed={isDark}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white sm:h-9 sm:w-9"
          >
            {isDark ? (
              <Moon className="h-4 w-4 text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.55)]" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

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
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
