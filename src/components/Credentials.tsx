"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Award, X, ZoomIn } from "lucide-react";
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
  const [zoomedCert, setZoomedCert] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!zoomedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomedCert]);

  const aboutRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);
  const reducedMotion = useReducedMotion();

  const dragX = useMotionValue(0);
  const smoothDragX = useSpring(dragX, {
    stiffness: 320,
    damping: 32,
  });
  const dragRotateY = useTransform(smoothDragX, [-160, 0, 160], [-10, 0, 10]);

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

        {/* Part A: 3D Rotating Pillar Card Showcase (horizontal drag + click) */}
        <div className="mt-12 [perspective:1200px] md:mt-16">
          <motion.div
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label={content.label}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                handlePrev();
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                handleNext();
              }
            }}
            onPanStart={() => {
              didDragRef.current = true;
            }}
            onPan={(_, info) => {
              if (reducedMotion) return;
              const clamped = Math.max(-140, Math.min(140, info.offset.x));
              dragX.set(clamped);
            }}
            onPanEnd={(_, info) => {
              dragX.set(0);
              if (info.offset.x < -42 || info.velocity.x < -280) {
                handleNext();
              } else if (info.offset.x > 42 || info.velocity.x > 280) {
                handlePrev();
              }
              window.setTimeout(() => {
                didDragRef.current = false;
              }, 60);
            }}
            onPointerCancel={() => {
              dragX.set(0);
              didDragRef.current = false;
            }}
            style={
              reducedMotion
                ? { touchAction: "pan-y" }
                : {
                    touchAction: "pan-y",
                    transformStyle: "preserve-3d",
                    x: smoothDragX,
                    rotateY: dragRotateY,
                  }
            }
            className="relative mx-auto flex h-[470px] w-full cursor-grab select-none items-center justify-center outline-none active:cursor-grabbing sm:h-[520px]"
          >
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
                    if (!isFront && !didDragRef.current) setActiveIndex(idx);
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
                    isFront ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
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

                    {/* Certificate Preview Frame */}
                    <div
                      className={`relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl ${
                        item.certificateImage
                          ? "border border-zinc-200/80 bg-white dark:border-zinc-700/80"
                          : "border border-dashed border-zinc-300 bg-zinc-50/80 dark:border-zinc-700 dark:bg-zinc-900/60"
                      }`}
                    >
                      {item.certificateImage ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            if (!isFront || didDragRef.current) return;
                            e.stopPropagation();
                            setZoomedCert({
                              src: item.certificateImage!,
                              alt: `${item.label} certificate`,
                            });
                          }}
                          className={`group relative block h-full w-full p-2 ${
                            isFront ? "cursor-zoom-in" : "cursor-pointer"
                          }`}
                          aria-label={`${item.label} ${item.score}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.certificateImage}
                            alt={`${item.label} certificate`}
                            draggable={false}
                            className="h-full w-full object-contain"
                          />
                          {isFront && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900/75 text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                            >
                              <ZoomIn className="h-4 w-4" />
                            </span>
                          )}
                        </button>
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
          </motion.div>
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

              <div className="flex flex-col justify-center gap-5 lg:col-span-5">
                {content.about.photoPath && (
                  <figure className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/70">
                    <div className="aspect-[16/11] w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={content.about.photoPath}
                        alt={content.about.photoAlt || content.about.eyebrow}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    {content.about.photoCaption && (
                      <figcaption className="px-4 py-2.5 text-xs font-medium text-zinc-400">
                        {content.about.photoCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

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

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {zoomedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={zoomedCert.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-xs sm:p-6"
          >
            <button
              type="button"
              onClick={() => setZoomedCert(null)}
              aria-label="Close certificate preview"
              className="fixed top-5 right-5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              src={zoomedCert.src}
              alt={zoomedCert.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[92vw] rounded-2xl bg-white object-contain p-2 shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </ScrollAct>
  );
}
