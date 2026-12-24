"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useToast, type ToastVariant } from "@/lib/store/toast-store";
import { cn } from "@/lib/utils";

const variantStyles: Record<ToastVariant, string> = {
  success: "border-emerald-200 dark:border-emerald-800/80",
  error: "border-rose-200 dark:border-rose-800/80",
  warning: "border-amber-200 dark:border-amber-800/80",
  info: "border-fuchsia-200 dark:border-fuchsia-800/80",
};

function ToastIcon({ variant }: { variant: ToastVariant }) {
  if (variant === "success")
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />;
  if (variant === "error")
    return <AlertCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />;
  if (variant === "warning")
    return <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />;
  return <Info className="h-4 w-4 shrink-0 text-[#a833c7] dark:text-fuchsia-400" />;
}

export function Toaster() {
  const { toasts, dismiss } = useToast();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)] no-print">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "flex items-start gap-2.5 rounded-lg border bg-[var(--surface)] px-3.5 py-3 shadow-lg",
            variantStyles[t.variant]
          )}
        >
          <ToastIcon variant={t.variant} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[var(--foreground)]">{t.title}</p>
            {t.description && (
              <p className="mt-0.5 text-xs text-[var(--muted)]">{t.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismiss(t.id)}
            className="text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
