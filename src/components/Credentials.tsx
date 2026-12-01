"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Award, ChevronLeft, ChevronRight } from "lucide-react";
import type { SiteContent } from "@/data/content";
import { EASE_EDITORIAL, REVEAL_VIEWPORT } from "@/lib/motion";
import { ScrollAct } from "./ScrollAct";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

interface CredentialsProps {
  content: SiteContent["credentials"];
}

export function Credentials({ content }: CredentialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const aboutRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress: aboutRaw } = useScroll({
    target: aboutRef,
    offset: ["start 90%", "start 35%"],
  });

  const smoothAbout = useSpring(aboutRaw, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });

  const aboutScale = useTransform(smoothAbout, [0, 1], [0.88, 1]);
  const aboutOpacity = useTransform(smoothAbout, [0, 1], [0.65, 1]);

  const total = content.scores.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <ScrollAct id="credentials" className="py-20 md:py-32">
      <div className="page-container">
        <SectionHeader
          index={content.index}
          label={content.label}
          actionLabel={content.actionLabel}
          actionHref="#contact"
        />

        {/* Uncluttered Header */}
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

        {/* Part A: 3D Rotating Pillar Card Showcase */}
        <div className="mt-12 md:mt-16">
          <div className="relative mx-auto flex h-[470px] w-full items-center justify-center [perspective:1200px] sm:h-[520px]">
            {content.scores.map((item, idx) => {
              const rawRel = (idx - activeIndex + total) % total;
              // 0 -> front, 1 -> right, 2 -> left (-1)
              const rel = rawRel === 2 ? -1 : rawRel;
              const isFront = rel === 0;

              const animateState = {
                x: isFront
                  ? "0%"
                  : rel === 1
                    ? isMobile
                      ? "14%"
                      : "56%"
                    : isMobile
                      ? "-14%"
                      : "-56%",
                z: isFront ? 60 : -140,
                rotateY: isFront
                  ? 0
                  : rel === 1
                    ? isMobile
                      ? -14
                      : -28
                    : isMobile
                      ? 14
                      : 28,
                scale: isFront ? 1 : 0.84,
                opacity: isFront ? 1 : isMobile ? 0.32 : 0.55,
              };

              return (
                <motion.div
                  key={item.id}
                  initial={false}
                  animate={animateState}
                  transition={
                    reducedMotion
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 220, damping: 28 }
                  }
                  style={{
                    zIndex: isFront ? 30 : 20,
                    transformStyle: "preserve-3d",
                  }}
                  onClick={() => {
                    if (!isFront) setActiveIndex(idx);
                  }}
                  onKeyDown={(e) => {
                    if (!isFront && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  role={isFront ? undefined : "button"}
                  tabIndex={isFront ? undefined : 0}
                  aria-label={isFront ? undefined : `${item.label} ${item.score}`}
                  className={`absolute w-full max-w-[540px] ${
                    isFront ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <SpotlightCard
                    hoverLift={isFront}
                    className={`flex min-h-[430px] flex-col justify-between rounded-3xl border bg-white p-7 shadow-xl shadow-zinc-950/5 transition-colors duration-300 dark:bg-zinc-950/90 sm:min-h-[470px] sm:p-9 ${
                      isFront
                        ? "border-zinc-200 dark:border-zinc-700"
                        : "border-zinc-200/70 hover:border-zinc-300 dark:border-zinc-800/80 dark:hover:border-zinc-700"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                          {item.label}
                        </span>
                        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
                          {item.badge}
                        </span>
                      </div>

                      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
                        <span className="font-display text-5xl font-semibold leading-none tracking-[-0.045em] text-zinc-900 tabular-nums dark:text-zinc-50 sm:text-6xl">
                          {item.score}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]">
                        {item.detail}
                      </p>
                    </div>

                    {/* Reserved Certificate Preview Frame */}
                    <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/80 dark:border-zinc-700 dark:bg-zinc-900/60">
                      {item.certificateImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.certificateImage}
                          alt={`${item.label} certificate`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 px-4 text-center">
                          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                            <Award className="h-5 w-5" />
                          </div>
                          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {item.certificatePlaceholder}
                          </p>
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

          {/* Pillar Selector Controls */}
          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="flex max-w-full items-center justify-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous credential"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 sm:h-10 sm:w-10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center gap-1 rounded-full bg-zinc-100 p-1 dark:border dark:border-zinc-800/80 dark:bg-zinc-900 sm:gap-1.5 sm:p-1.5">
                {content.scores.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const shortName = item.id.toUpperCase();
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold tracking-tight transition-colors sm:px-4 sm:text-[13px] ${
                        isActive
                          ? "text-zinc-900 dark:text-zinc-50"
                          : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-pillar-pill"
                          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                          className="absolute inset-0 -z-10 rounded-full bg-white shadow-xs dark:bg-zinc-800"
                        />
                      )}
                      {shortName} · {item.score}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next credential"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 sm:h-10 sm:w-10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
              {content.pillarHint}
            </p>
          </div>
        </div>

        {/* Part B: About Me Portal Card (antigravity.google scroll-zoom cue) */}
        <div ref={aboutRef} className="mt-20 md:mt-28">
          <motion.div
            style={
              reducedMotion
                ? undefined
                : { scale: aboutScale, opacity: aboutOpacity }
            }
            className="relative overflow-hidden rounded-[2.25rem] bg-zinc-950 p-8 text-zinc-50 shadow-2xl shadow-zinc-950/10 will-change-transform dark:border dark:border-zinc-800 dark:bg-zinc-900 sm:p-12 lg:p-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.06),transparent_60%)]"
            />

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  {content.about.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-[-0.025em] text-zinc-50 sm:text-3xl lg:text-[36px]">
                  {content.about.heading}
                </h3>
                <div className="mt-6 space-y-4 text-base leading-[1.7] text-zinc-300 sm:text-[17px]">
                  {content.about.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-5">
                <dl className="divide-y divide-zinc-800/90 rounded-2xl border border-zinc-800/80 bg-zinc-900/70 px-6 py-3 dark:bg-zinc-950/60">
                  {content.about.highlights.map((item) => (
                    <div key={item.label} className="py-4">
                      <dt className="text-[13px] font-medium text-zinc-400">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-[15px] font-semibold text-zinc-50 sm:text-base">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </ScrollAct>
  );
}
