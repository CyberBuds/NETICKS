import React from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Official standalone 3D flowing ribbon "N" mark (`public/images/neticks-mark.png`)
 */
export function NeticksMark({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const heightClasses = {
    sm: "h-7",
    md: "h-8",
    lg: "h-12",
  };

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/neticks-mark.png"
      alt={`${BRAND.productName} logo mark`}
      width={1024}
      height={682}
      draggable={false}
      className={cn(
        "w-auto shrink-0 select-none object-contain",
        heightClasses[size],
        className
      )}
    />
  );
}

/**
 * Official full horizontal NETICKS wordmark logo (`public/images/neticks-logo-full.png`).
 * Best suited for light backgrounds (e.g. printable documents, light headers).
 */
export function NeticksFullLogo({
  className,
}: {
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/neticks-logo-full.png"
      alt={`${BRAND.productName} — ${BRAND.subtitle}`}
      width={1024}
      height={341}
      draggable={false}
      className={cn("h-9 w-auto shrink-0 select-none object-contain", className)}
    />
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
