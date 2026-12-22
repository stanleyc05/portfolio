"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PromptOption {
  id: string;
  badge: string;
}

interface PromptEffortSliderProps {
  prompts: readonly PromptOption[];
  activeIndex: number;
  onChange: (index: number) => void;
  disabled?: boolean;
  ariaLabel: string;
}

const SPRING_THUMB = {
  type: "spring" as const,
  stiffness: 480,
  damping: 36,
  mass: 0.7,
};

export function PromptEffortSlider({
  prompts,
  activeIndex,
  onChange,
  disabled = false,
  ariaLabel,
}: PromptEffortSliderProps) {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragRatio, setDragRatio] = useState<number | null>(null);

  const count = prompts.length;
  const maxIndex = Math.max(1, count - 1);
  const clampedActive = Math.min(Math.max(activeIndex, 0), count - 1);
  const activeRatio = count > 1 ? clampedActive / maxIndex : 0;
  const visualRatio = isDragging && dragRatio !== null ? dragRatio : activeRatio;

  const getRatioFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  }, []);

  const commitRatio = useCallback(
    (ratio: number) => {
      if (count <= 1) return;
      const nextIndex = Math.min(
        count - 1,
        Math.max(0, Math.round(ratio * maxIndex))
      );
      if (nextIndex !== clampedActive) {
        onChange(nextIndex);
      }
    },
    [count, maxIndex, clampedActive, onChange]
  );

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || count <= 1) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const ratio = getRatioFromClientX(event.clientX);
    setIsDragging(true);
    setDragRatio(ratio);
    commitRatio(ratio);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || disabled) return;
    const ratio = getRatioFromClientX(event.clientX);
    setDragRatio(ratio);
    commitRatio(ratio);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const ratio = getRatioFromClientX(event.clientX);
    commitRatio(ratio);
    setIsDragging(false);
    setDragRatio(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || count <= 1) return;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      onChange(Math.min(count - 1, clampedActive + 1));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      onChange(Math.max(0, clampedActive - 1));
    } else if (event.key === "Home") {
      event.preventDefault();
      onChange(0);
    } else if (event.key === "End") {
      event.preventDefault();
      onChange(count - 1);
    }
  };

  if (count <= 1) return null;

  const percent = `${visualRatio * 100}%`;

  return (
    <div
      className={`w-full select-none sm:w-[270px] ${
        disabled ? "opacity-50" : ""
      }`}
    >
      {/* Interactive Drag Track */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={maxIndex}
        aria-valuenow={clampedActive}
        aria-valuetext={prompts[clampedActive]?.badge ?? ""}
        aria-disabled={disabled}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        className={`group relative flex h-8 touch-none items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-zinc-500/70 dark:focus-visible:ring-offset-zinc-900 ${
          disabled ? "cursor-not-allowed" : isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Background rail */}
        <div className="relative h-2 w-full rounded-full bg-zinc-200/90 dark:bg-zinc-800/95">
          {/* Animated active fill */}
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-zinc-900 dark:bg-zinc-100"
            animate={{ width: percent }}
            transition={
              isDragging || reducedMotion
                ? { duration: 0 }
                : SPRING_THUMB
            }
          />

          {/* Detent dots */}
          {prompts.map((prompt, index) => {
            const stopRatio = index / maxIndex;
            const passed = visualRatio + 0.001 >= stopRatio;
            return (
              <span
                key={prompt.id}
                aria-hidden="true"
                style={{ left: `${stopRatio * 100}%` }}
                className={`pointer-events-none absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-150 ${
                  passed
                    ? "bg-white/75 dark:bg-zinc-900/70"
                    : "bg-zinc-400/70 dark:bg-zinc-600"
                }`}
              />
            );
          })}

          {/* Spring-animated draggable thumb */}
          <motion.div
            aria-hidden="true"
            animate={{
              left: percent,
              scale: isDragging ? 1.18 : 1,
            }}
            transition={
              isDragging || reducedMotion
                ? { left: { duration: 0 }, scale: { duration: 0.14 } }
                : SPRING_THUMB
            }
            className={`absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-zinc-900 bg-white shadow-sm transition-shadow dark:border-zinc-100 dark:bg-zinc-950 ${
              isDragging
                ? "shadow-[0_0_0_6px_rgba(24,24,27,0.12)] dark:shadow-[0_0_0_6px_rgba(244,244,245,0.16)]"
                : "group-hover:shadow-[0_0_0_5px_rgba(24,24,27,0.08)] dark:group-hover:shadow-[0_0_0_5px_rgba(244,244,245,0.12)]"
            }`}
          />
        </div>
      </div>

      {/* Clickable step labels */}
      <div className="mt-1 flex items-center justify-between px-0.5">
        {prompts.map((prompt, index) => {
          const isActive = index === clampedActive;
          return (
            <button
              key={prompt.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange(index)}
              className={`max-w-[70px] truncate text-[10px] font-medium transition-colors duration-150 disabled:cursor-not-allowed ${
                isActive
                  ? "text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300"
              }`}
              title={prompt.badge}
            >
              {prompt.badge}
            </button>
          );
        })}
      </div>
    </div>
  );
}
