"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Lightweight, zero-dependency top progress indicator for App Router transitions.
 * Intercepts internal link clicks to provide instant visual feedback while the
 * next route compiles or mounts.
 */
export function RouteProgress() {
  const pathname = usePathname();
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    setNavigating(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || anchor.target === "_blank") {
        return;
      }
      const cleanHref = href.split("?")[0].split("#")[0];
      if (cleanHref !== pathname) {
        setNavigating(true);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  useEffect(() => {
    if (!navigating) return;
    const safety = setTimeout(() => setNavigating(false), 6000);
    return () => clearTimeout(safety);
  }, [navigating]);

  if (!navigating) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2.5px] overflow-hidden bg-[var(--primary)]/15 pointer-events-none no-print"
    >
      <div
        className="h-full w-1/3 animate-route-progress rounded-r-full"
        style={{ background: "var(--primary-gradient)" }}
      />
    </div>
  );
}
