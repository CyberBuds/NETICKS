import React from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function NeticksMark({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClasses = {
    sm: "h-7 w-7 text-sm rounded-lg",
    md: "h-8 w-8 text-base rounded-lg",
    lg: "h-11 w-11 text-xl rounded-xl",
  };

  return (
    <span
      aria-label="NETICKS logo mark"
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-extrabold tracking-tight text-white shadow-xs select-none",
        "bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700",
        sizeClasses[size],
        className
      )}
    >
      {BRAND.monogram}
    </span>
  );
}

export function NeticksWordmark({
  compact = false,
  dark = false,
  className,
}: {
  compact?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0 leading-tight", className)}>
      <p
        className={cn(
          "truncate font-extrabold tracking-[0.08em]",
          compact ? "text-[13.5px]" : "text-base",
          dark ? "text-white" : "text-[var(--foreground)]"
        )}
      >
        {BRAND.productName}
      </p>
      <p
        className={cn(
          "truncate text-[10px] font-medium",
          dark ? "text-slate-400" : "text-[var(--muted)]"
        )}
      >
        {compact ? BRAND.attribution : BRAND.tagline}
      </p>
    </div>
  );
}
