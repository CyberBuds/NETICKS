"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronRight,
  KeyRound,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sun,
} from "lucide-react";
import { findNavMatch } from "./nav-config";
import { BRAND } from "@/lib/brand";
import { useAuth } from "@/lib/store/auth-store";
import { useErp } from "@/lib/store/erp-store";
import { useToast } from "@/lib/store/toast-store";
import { Badge } from "@/components/ui/badge";
import { getInitials } from "@/lib/utils";

export function Topbar({
  sidebarCollapsed,
  onToggleSidebar,
  onOpenMobileMenu,
  onOpenCommandPalette,
}: {
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
  onOpenCommandPalette: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { db } = useErp();
  const { toast } = useToast();

  const [dark, setDark] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("erp_theme", next ? "dark" : "light");
    } catch {
      // Ignore
    }
  };

  const { module: activeModule, child: activeChild } = findNavMatch(pathname);

  const overdueInvoices = db.salesInvoices.filter((i) => i.status === "Overdue").length;
  const lowStockItems = db.items.filter(
    (i) => i.status === "Low Stock" || i.status === "Out of Stock"
  ).length;
  const urgentTickets = db.supportIssues.filter(
    (t) => t.priority === "Urgent" && t.status !== "Closed" && t.status !== "Resolved"
  ).length;
  const pendingLeaves = db.leaveApplications.filter((l) => l.status === "Open").length;
  const alertCount = overdueInvoices + lowStockItems + urgentTickets + pendingLeaves;

  const handleSignOut = async () => {
    await logout();
    toast({ title: "Signed out", description: "Redirecting to login screen.", variant: "info" });
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)]/95 px-4 backdrop-blur-sm no-print">
      {/* Left: mobile menu + desktop collapse toggle + 3-level breadcrumb */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-muted)] lg:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={`${sidebarCollapsed ? "Expand" : "Collapse"} sidebar (Ctrl+B)`}
          className="hidden lg:inline-flex rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="h-4.5 w-4.5" />
          ) : (
            <PanelLeftClose className="h-4.5 w-4.5" />
          )}
        </button>
        <div className="flex items-center gap-1.5 text-sm min-w-0">
          <Link
            href="/dashboard"
            className="hidden sm:inline text-[var(--muted)] hover:text-[var(--foreground)] whitespace-nowrap"
          >
            {BRAND.shortName}
          </Link>
          {activeModule && (
            <>
              <ChevronRight className="hidden sm:inline h-3.5 w-3.5 text-[var(--muted)] shrink-0" />
              <Link
                href={activeModule.href}
                className={
                  activeChild
                    ? "hidden md:inline text-[var(--muted)] hover:text-[var(--foreground)] whitespace-nowrap"
                    : "truncate font-semibold text-[var(--foreground)]"
                }
              >
                {activeModule.label}
              </Link>
            </>
          )}
          {activeChild && (
            <>
              <ChevronRight className="hidden md:inline h-3.5 w-3.5 text-[var(--muted)] shrink-0" />
              <span className="truncate font-semibold text-[var(--foreground)]">
                {activeChild.label}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Center: Quick command search */}
      <button
        type="button"
        onClick={onOpenCommandPalette}
        className="hidden md:flex h-8.5 w-full max-w-sm items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]/60 px-3 text-xs text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)] cursor-pointer"
      >
        <span className="flex items-center gap-2 truncate">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{BRAND.commandHint}</span>
        </span>
        <kbd className="shrink-0 rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-medium">
          Ctrl K
        </kbd>
      </button>

      {/* Right controls */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-muted)] md:hidden cursor-pointer"
          title="Search"
        >
          <Search className="h-4.5 w-4.5" />
        </button>

        <Link href="/dashboard" className="hidden sm:inline-flex">
          <Badge tone="blue" dot>
            Live Demo
          </Badge>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] cursor-pointer"
        >
          {dark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((o) => !o)}
            className="relative rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] cursor-pointer"
            title="Notifications"
          >
            <Bell className="h-4.5 w-4.5" />
            {alertCount > 0 && (
              <span className="absolute right-1 top-1 flex h-2 w-2 rounded-full bg-rose-500" />
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
              <div className="flex items-center justify-between px-2 py-1.5 border-b border-[var(--border)]">
                <span className="text-xs font-semibold text-[var(--foreground)]">
                  Action Required
                </span>
                <Badge tone="amber">{alertCount} items</Badge>
              </div>
              <div className="mt-1 space-y-1 text-xs">
                <Link
                  href="/accounting/sales-invoices"
                  onClick={() => setNotifOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-[var(--surface-muted)]"
                >
                  <span>Overdue Sales Invoices</span>
                  <Badge tone={overdueInvoices > 0 ? "red" : "green"}>{overdueInvoices}</Badge>
                </Link>
                <Link
                  href="/stock/items"
                  onClick={() => setNotifOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-[var(--surface-muted)]"
                >
                  <span>Low / Out-of-Stock Items</span>
                  <Badge tone={lowStockItems > 0 ? "amber" : "green"}>{lowStockItems}</Badge>
                </Link>
                <Link
                  href="/hr/leaves"
                  onClick={() => setNotifOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-[var(--surface-muted)]"
                >
                  <span>Pending Leave Requests</span>
                  <Badge tone="blue">{pendingLeaves}</Badge>
                </Link>
                <Link
                  href="/support/issues"
                  onClick={() => setNotifOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-[var(--surface-muted)]"
                >
                  <span>Urgent Support Tickets</span>
                  <Badge tone={urgentTickets > 0 ? "red" : "green"}>{urgentTickets}</Badge>
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={userRef}>
          <button
            type="button"
            onClick={() => setUserOpen((o) => !o)}
            className="flex items-center gap-2 rounded-lg p-1 pr-2 hover:bg-[var(--surface-muted)] cursor-pointer"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white shadow-xs"
              style={{ background: "var(--primary-gradient)" }}
            >
              {getInitials(user.fullName)}
            </span>
            <span className="hidden xl:block text-left leading-tight whitespace-nowrap">
              <span className="block text-xs font-medium text-[var(--foreground)]">
                {user.fullName}
              </span>
              <span className="block text-[10px] text-[var(--muted)]">{user.role}</span>
            </span>
          </button>
          {userOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl text-xs">
              <div className="border-b border-[var(--border)] px-2.5 py-2 mb-1">
                <p className="font-semibold text-[var(--foreground)]">{user.fullName}</p>
                <p className="truncate text-[var(--muted)]">{user.email}</p>
              </div>
              <Link
                href="/setup/integrations"
                onClick={() => setUserOpen(false)}
                className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
              >
                <Settings className="h-3.5 w-3.5 text-[var(--muted)]" />
                Workspace &amp; API Settings
              </Link>
              <Link
                href="/login"
                onClick={() => setUserOpen(false)}
                className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
              >
                <KeyRound className="h-3.5 w-3.5 text-[var(--muted)]" />
                Switch Auth Method
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
