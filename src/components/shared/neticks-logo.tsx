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
    sm: "h-7 w-7",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  const gradId = `neticks-grad-${size}`;

  return (
    <span
      aria-label="NETICKS logo mark"
      className={cn(
        "inline-flex shrink-0 items-center justify-center select-none",
        sizeClasses[size],
        className
      )}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={gradId} x1="6" y1="54" x2="58" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff417d" />
            <stop offset="50%" stopColor="#c039e6" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
        </defs>
        {/* Flowing ribbon N mark */}
        <path
          d="M11 50L19 16C20.2 11.2 26.8 10.6 29 15L35 28L41.5 14C43.2 10.2 48.8 10.6 50 14.8L54 28L46.5 50C45.2 53.8 39.8 54.1 38 50.5L29 32.5L22.5 50C21.2 53.5 16.2 54.2 13 52C11.6 51.1 10.7 51.2 11 50Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M19.5 15.5C21.5 10.5 27.5 10.8 29.8 15.6L42.8 42.2C44 44.6 47.4 44.3 48.2 41.8L54.2 18.8"
          stroke={`url(#${gradId})`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.92"
        />
        <path
          d="M10.5 49.5L18.2 20.5"
          stroke="#ff4b86"
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <path
          d="M46.5 46L54.5 16.5"
          stroke="#7c3aed"
          strokeWidth="10.5"
          strokeLinecap="round"
        />
      </svg>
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
          "truncate font-extrabold tracking-[0.09em]",
          compact ? "text-[14px]" : "text-lg",
          dark ? "text-white" : "text-[var(--foreground)]"
        )}
      >
        {BRAND.productName}
      </p>
      <p
        className={cn(
          "truncate text-[10px] font-medium",
          dark ? "text-slate-300" : "text-[var(--muted)]"
        )}
      >
        {compact ? BRAND.attribution : BRAND.tagline}
      </p>
    </div>
  );
}
