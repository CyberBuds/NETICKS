"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { ERP_NAV_ITEMS, NAV_GROUPS, findNavMatch } from "./nav-config";
import { NeticksMark, NeticksWordmark } from "@/components/shared/neticks-logo";
import { BRAND } from "@/lib/brand";
import { useErp } from "@/lib/store/erp-store";
import { cn } from "@/lib/utils";

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const pathname = usePathname();
  const { db } = useErp();
  const { module: activeModule } = findNavMatch(pathname);

  const [expandedId, setExpandedId] = useState<string | null>(
    activeModule?.id ?? null
  );

  useEffect(() => {
    if (activeModule?.id) {
      setExpandedId(activeModule.id);
    }
  }, [activeModule?.id]);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderContent = (isMobile = false) => {
    const isCollapsed = collapsed && !isMobile;

    return (
      <div className="relative flex h-full flex-col bg-[var(--surface)] border-r border-[var(--border)]">
        {/* Desktop Floating Edge Toggle Button */}
        {!isMobile && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute -right-3 top-[18px] z-40 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--muted)] shadow-sm transition-all duration-150 hover:scale-105 hover:border-[var(--primary)] hover:text-[var(--primary)] cursor-pointer"
          >
            {isCollapsed ? (
              <ChevronRight className="h-3.5 w-3.5" />
            ) : (
              <ChevronLeft className="h-3.5 w-3.5" />
            )}
          </button>
        )}

        {/* Brand Header */}
        <div
          className={cn(
            "flex h-14 items-center border-b border-[var(--border)] shrink-0 transition-all duration-200",
            isCollapsed ? "justify-center px-2" : "justify-between px-4"
          )}
        >
          <Link
            href="/dashboard"
            prefetch
            className="flex items-center gap-2.5 min-w-0 overflow-hidden"
            onClick={onCloseMobile}
            title={isCollapsed ? `${BRAND.productName} — Dashboard` : undefined}
          >
            <NeticksMark size="md" />
            {!isCollapsed && (
              <NeticksWordmark compact className="whitespace-nowrap" />
            )}
          </Link>

          {isMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-md p-1.5 text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <nav
          className={cn(
            "flex-1 overflow-y-auto overflow-x-hidden py-4 space-y-5",
            isCollapsed ? "px-2" : "px-3"
          )}
        >
          {NAV_GROUPS.map((group) => {
            const items = ERP_NAV_ITEMS.filter((i) => i.group === group);
            return (
              <div key={group}>
                {!isCollapsed ? (
                  <p className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-widest text-[var(--muted)]/80 whitespace-nowrap overflow-hidden">
                    {group}
                  </p>
                ) : (
                  <div className="mx-auto mb-2 h-px w-6 bg-[var(--border)]" />
                )}

                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const Icon = item.icon;
                    const isParentActive =
                      pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                    const isOpen = !isCollapsed && expandedId === item.id;

                    return (
                      <li key={item.id}>
                        <div
                          className={cn(
                            "group flex items-center rounded-lg transition-colors duration-150",
                            isParentActive
                              ? "bg-[var(--accent)] text-[var(--primary)]"
                              : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
                          )}
                        >
                          <Link
                            href={item.href}
                            prefetch
                            onClick={() => {
                              if (!isCollapsed) setExpandedId(item.id);
                              onCloseMobile();
                            }}
                            title={isCollapsed ? item.label : undefined}
                            className={cn(
                              "flex flex-1 items-center gap-2.5 py-2 text-[13px] font-medium min-w-0 overflow-hidden",
                              isCollapsed ? "justify-center px-0" : "px-2.5"
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105",
                                isParentActive
                                  ? "text-[var(--primary)]"
                                  : "text-[var(--muted)] group-hover:text-[var(--foreground)]"
                              )}
                            />
                            {!isCollapsed && (
                              <span className="truncate whitespace-nowrap">
                                {item.label}
                              </span>
                            )}
                          </Link>

                          {!isCollapsed && item.children.length > 0 && (
                            <button
                              type="button"
                              onClick={() => toggleExpand(item.id)}
                              aria-label={`Toggle ${item.label} submenu`}
                              aria-expanded={isOpen}
                              className="mr-1 rounded-md p-1 opacity-60 transition-all hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                            >
                              <ChevronDown
                                className={cn(
                                  "h-3.5 w-3.5 transition-transform duration-200",
                                  isOpen ? "rotate-0" : "-rotate-90"
                                )}
                              />
                            </button>
                          )}
                        </div>

                        {/* Smooth CSS Grid Accordion Submenu */}
                        {!isCollapsed && (
                          <div
                            className={cn(
                              "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                              isOpen
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0 pointer-events-none"
                            )}
                          >
                            <div className="overflow-hidden">
                              <ul className="mt-1 ml-5 border-l border-[var(--border)] pl-3 space-y-0.5 py-0.5">
                                <li>
                                  <Link
                                    href={item.href}
                                    prefetch
                                    onClick={onCloseMobile}
                                    className={cn(
                                      "block truncate rounded-md px-2 py-1.5 text-[12px] transition-colors duration-150",
                                      pathname === item.href
                                        ? "font-semibold text-[var(--primary)] bg-[var(--accent)]/60"
                                        : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-muted)]/70"
                                    )}
                                  >
                                    Dashboard
                                  </Link>
                                </li>
                                {item.children
                                  .filter((c) => c.href !== item.href)
                                  .map((child) => {
                                    const isChildActive =
                                      pathname === child.href;
                                    return (
                                      <li key={child.href}>
                                        <Link
                                          href={child.href}
                                          prefetch
                                          onClick={onCloseMobile}
                                          className={cn(
                                            "block truncate rounded-md px-2 py-1.5 text-[12px] transition-colors duration-150",
                                            isChildActive
                                              ? "font-semibold text-[var(--primary)] bg-[var(--accent)]/60"
                                              : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-muted)]/70"
                                          )}
                                        >
                                          {child.label}
                                        </Link>
                                      </li>
                                    );
                                  })}
                              </ul>
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Footer strip */}
        {!isCollapsed ? (
          <div className="border-t border-[var(--border)] px-3.5 py-3 shrink-0 space-y-2 overflow-hidden">
            <div className="flex items-center justify-between rounded-lg bg-[var(--surface-muted)]/80 px-3 py-2 text-[11px] whitespace-nowrap">
              <span className="flex items-center gap-2 font-medium text-[var(--foreground)]">
                <span
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    db.frappeConfig.useMock ? "bg-amber-500" : "bg-emerald-500"
                  )}
                />
                {db.frappeConfig.useMock ? "Sandbox Mode" : "Live Cloud"}
              </span>
              <Link
                href="/setup/integrations"
                prefetch
                className="font-medium text-[var(--primary)] hover:underline"
              >
                Settings
              </Link>
            </div>
            <div className="flex items-center justify-between px-1 text-[10px] text-[var(--muted)] whitespace-nowrap">
              <span>{BRAND.attribution}</span>
              <a
                href={BRAND.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--primary)] hover:underline"
              >
                {BRAND.website}
              </a>
            </div>
          </div>
        ) : (
          <div className="border-t border-[var(--border)] py-3 flex justify-center shrink-0">
            <Link
              href="/setup/integrations"
              prefetch
              title={db.frappeConfig.useMock ? "Sandbox Mode — Settings" : "Live Cloud — Settings"}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-muted)]/80 hover:bg-[var(--accent)] transition-colors"
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  db.frappeConfig.useMock ? "bg-amber-500" : "bg-emerald-500"
                )}
              />
            </Link>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:block shrink-0 transition-[width] duration-200 ease-out no-print",
          collapsed ? "w-[68px]" : "w-64"
        )}
      >
        <div className="sticky top-0 h-screen">{renderContent(false)}</div>
      </aside>

      {/* Mobile slide-over drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 flex lg:hidden transition-opacity duration-200 no-print",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
          onClick={onCloseMobile}
        />
        <div
          className={cn(
            "relative z-10 h-full w-72 max-w-[85vw] transition-transform duration-200 ease-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {renderContent(true)}
        </div>
      </div>
    </>
  );
}
