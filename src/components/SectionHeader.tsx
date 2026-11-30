"use client";

import { ArrowUpRight } from "lucide-react";

interface SectionHeaderProps {
  index: string;
  label: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeader({
  index,
  label,
  actionLabel,
  actionHref = "#contact",
}: SectionHeaderProps) {
  return (
    <div className="mb-12 flex items-center justify-between border-t border-zinc-200 pt-5 dark:border-zinc-800 md:mb-16">
      <div className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-zinc-500 dark:text-zinc-400">
        <span className="tabular-nums text-zinc-900 dark:text-zinc-100">{index}</span>
        <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
          ·
        </span>
        <span>{label}</span>
      </div>

      {actionLabel && (
        <a
          href={actionHref}
          className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <span className="link-sweep">{actionLabel}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  );
}
