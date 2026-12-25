"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { CommandPalette } from "./command-palette";
import { RouteProgress } from "./route-progress";
import { PageSkeleton } from "@/components/ui/skeleton";
import { useErp } from "@/lib/store/erp-store";
import { useAuth } from "@/lib/store/auth-store";
import { BRAND } from "@/lib/brand";

const SIDEBAR_STORAGE_KEY = "neticks_sidebar_collapsed";

export function ErpShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { hydrated } = useErp();
  const { isAuthenticated, authChecked } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Redirect unauthenticated users to /login (default entry point)
  useEffect(() => {
    if (authChecked && !isAuthenticated) {
      router.replace("/login");
    }
  }, [authChecked, isAuthenticated, router]);

  // Restore saved sidebar preference
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (saved === "true") setCollapsed(true);
    } catch {
      // Ignore
    }
  }, []);

  const toggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggleCollapse();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!authChecked || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--background)] p-6">
        <PageSkeleton />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[var(--background)]">
      <RouteProgress />
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={toggleCollapse}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          sidebarCollapsed={collapsed}
          onToggleSidebar={toggleCollapse}
          onOpenMobileMenu={() => setMobileOpen(true)}
          onOpenCommandPalette={() => setPaletteOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          {!hydrated ? (
            <PageSkeleton />
          ) : (
            <div key={pathname} className="animate-page-in">
              {children}
            </div>
          )}
        </main>
        <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]/60 px-6 py-3 no-print">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 text-[11px] text-[var(--muted)] sm:flex-row">
            <span>
              <strong className="tracking-wider text-[var(--foreground)]">
                {BRAND.productName}
              </strong>
              {" — "}
              {BRAND.tagline}
            </span>
            <div className="flex items-center gap-3">
              <span>{BRAND.attribution}</span>
              <span>•</span>
              <a
                href={BRAND.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[var(--primary)] hover:underline"
              >
                {BRAND.website}
              </a>
            </div>
          </div>
        </footer>
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
