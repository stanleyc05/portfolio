"use client";

import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "line";

interface PillButtonProps {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  showExpandingArrow?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200",
  secondary:
    "bg-zinc-100 text-zinc-900 hover:bg-zinc-200/80 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
  line: "bg-[#06C755] text-white hover:bg-[#05b34c]",
};

export function PillButton({
  children,
  variant = "primary",
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  onClick,
  className = "",
  showExpandingArrow = true,
}: PillButtonProps) {
  const baseClasses = `group inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${variantClasses[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {showExpandingArrow && (
        <span className="inline-flex w-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:ml-2 group-hover:w-4 group-hover:opacity-100">
          <ArrowRight className="h-4 w-4 shrink-0" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={baseClasses}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={baseClasses}>
      {inner}
    </button>
  );
}
