import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "neutral"
  | "blue"
  | "green"
  | "amber"
  | "red"
  | "purple"
  | "slate";

const toneClasses: Record<BadgeTone, string> = {
  neutral:
    "bg-[var(--surface-muted)] text-[var(--foreground)] border-[var(--border)]",
  slate:
    "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700",
  blue:
    "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-950/60 dark:text-fuchsia-300 dark:border-fuchsia-800",
  green:
    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  amber:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
  red:
    "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
  purple:
    "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800",
};

const dotClasses: Record<BadgeTone, string> = {
  neutral: "bg-slate-400",
  slate: "bg-slate-500",
  blue: "bg-[#a833c7]",
  green: "bg-emerald-500",
  amber: "bg-amber-500",
  red: "bg-rose-500",
  purple: "bg-violet-500",
};

export function getStatusTone(status: string): BadgeTone {
  const s = status.toLowerCase();
  if (
    [
      "paid",
      "completed",
      "submitted",
      "active",
      "approved",
      "present",
      "ordered",
      "converted",
      "fulfilled",
      "resolved",
      "closed",
      "on track",
      "under warranty",
      "connected",
      "enabled",
    ].includes(s)
  ) {
    return "green";
  }
  if (
    [
      "overdue",
      "cancelled",
      "rejected",
      "out of stock",
      "breached",
      "urgent",
      "blocked",
      "disabled",
      "absent",
      "expired",
      "lost",
      "stopped",
      "scrapped",
      "error",
      "do not contact",
    ].includes(s)
  ) {
    return "red";
  }
  if (
    [
      "unpaid",
      "pending",
      "pending review",
      "low stock",
      "at risk",
      "half day",
      "on hold",
      "in maintenance",
      "high",
      "open",
      "to bill",
      "to deliver",
      "to deliver and bill",
      "to receive and bill",
      "partially depreciated",
    ].includes(s)
  ) {
    return "amber";
  }
  if (
    [
      "working",
      "in process",
      "in progress",
      "work in progress",
      "work from home",
      "replied",
      "opportunity",
      "planned",
      "not started",
      "issued",
      "billed",
      "extended",
      "on leave",
    ].includes(s)
  ) {
    return "blue";
  }
  if (["draft", "lead", "low", "medium", "mock"].includes(s)) {
    return "slate";
  }
  return "neutral";
}

export function Badge({
  children,
  tone,
  dot = false,
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}) {
  const resolved = tone ?? (typeof children === "string" ? getStatusTone(children) : "neutral");
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        toneClasses[resolved],
        className
      )}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dotClasses[resolved])} />}
      {children}
    </span>
  );
}
