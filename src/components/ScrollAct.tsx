"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

interface ScrollActProps {
  id?: string;
  children: ReactNode;
  className?: string;
  ariaLabelledBy?: string;
  disableTransform?: boolean;
}

export function ScrollAct({
  id,
  children,
  className = "",
  ariaLabelledBy,
  disableTransform = false,
}: ScrollActProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 38%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });

  const opacity = useTransform(smoothProgress, [0, 1], [0.72, 1]);
  const y = useTransform(smoothProgress, [0, 1], [28, 0]);

  if (prefersReducedMotion) {
    return (
      <section
        id={id}
        aria-labelledby={ariaLabelledBy}
        className={`relative scroll-mt-4 ${className}`}
      >
        {children}
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative scroll-mt-4 ${className}`}
    >
      <motion.div
        style={disableTransform ? { opacity } : { opacity, y }}
        className={disableTransform ? undefined : "will-change-[opacity,transform]"}
      >
        {children}
      </motion.div>
    </section>
  );
}
