"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";

interface AnimatedMetricProps {
  value: string;
  className?: string;
}

export function AnimatedMetric({ value, className = "" }: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.45 });
  const reducedMotion = useReducedMotion();

  const isNumeric = /^\d+(\.\d+)?$/.test(value.trim());
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (!isNumeric || reducedMotion || !isInView) {
      setDisplay(value);
      return;
    }

    const trimmed = value.trim();
    const target = parseFloat(trimmed);
    const decimals = trimmed.includes(".") ? trimmed.split(".")[1].length : 0;

    setDisplay(decimals > 0 ? (0).toFixed(decimals) : "0");

    const controls = animate(0, target, {
      duration: 1.15,
      ease: EASE_EDITORIAL,
      onUpdate: (latest) => {
        setDisplay(decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString());
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [isInView, isNumeric, reducedMotion, value]);

  if (!isNumeric) {
    return (
      <span ref={ref} className={`inline-block overflow-hidden align-bottom ${className}`}>
        <motion.span
          initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
          animate={isInView || reducedMotion ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </span>
    );
  }

  return (
    <span ref={ref} className={`inline-block tabular-nums ${className}`}>
      {display}
    </span>
  );
}
