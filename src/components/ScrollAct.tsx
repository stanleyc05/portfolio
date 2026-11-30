"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

interface ScrollActProps {
  id?: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "portal";
  ariaLabelledBy?: string;
  disableTransform?: boolean;
}

export function ScrollAct({
  id,
  children,
  className = "",
  variant = "default",
  ariaLabelledBy,
  disableTransform = false,
}: ScrollActProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: enterProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 22%"],
  });

  const { scrollYProgress: exitProgress } = useScroll({
    target: ref,
    offset: ["end 32%", "end -8%"],
  });

  const smoothEnter = useSpring(enterProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.35,
  });

  const smoothExit = useSpring(exitProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.35,
  });

  const startScale = variant === "portal" ? 0.91 : 0.96;
  const startOpacity = variant === "portal" ? 0.45 : 0.35;
  const startY = variant === "portal" ? 56 : 44;
  const endScale = variant === "portal" ? 0.975 : 0.985;
  const endOpacity = variant === "portal" ? 0.8 : 0.78;

  const scale = useTransform([smoothEnter, smoothExit], ([enter, exit]: number[]) => {
    const enterVal = startScale + (1 - startScale) * enter;
    const exitDelta = (1 - endScale) * exit;
    return enterVal - exitDelta;
  });

  const opacity = useTransform([smoothEnter, smoothExit], ([enter, exit]: number[]) => {
    const enterVal = startOpacity + (1 - startOpacity) * enter;
    const exitDelta = (1 - endOpacity) * exit;
    return Math.max(0.25, Math.min(1, enterVal - exitDelta));
  });

  const y = useTransform(smoothEnter, [0, 1], [startY, 0]);

  if (prefersReducedMotion) {
    return (
      <section id={id} aria-labelledby={ariaLabelledBy} className={`relative scroll-mt-8 ${className}`}>
        {children}
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative scroll-mt-8 ${className}`}
    >
      <motion.div
        style={disableTransform ? { opacity } : { scale, opacity, y }}
        className={disableTransform ? undefined : "will-change-transform"}
      >
        {children}
      </motion.div>
    </section>
  );
}
