"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  hoverLift = true,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      whileHover={hoverLift && !reducedMotion ? { y: -3 } : undefined}
      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
      className={`spotlight-card ${className}`}
    >
      {children}
    </motion.div>
  );
}
