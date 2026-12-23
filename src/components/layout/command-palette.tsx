"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { ERP_NAV_ITEMS } from "./nav-config";
import { useErp } from "@/lib/store/erp-store";
import { cn } from "@/lib/utils";

interface SearchHit {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  category: string;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { db } = useErp();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
    }
  }, [open]);

  const items = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    const hits: SearchHit[] = [];

    // All parent modules AND all submenu pages
    ERP_NAV_ITEMS.forEach((nav) => {
      hits.push({
        id: `nav-${nav.href}`,
        label: nav.label,
        sublabel: nav.description,
        href: nav.href,
        category: "Module",
      });
      nav.children.forEach((child) => {
        if (child.href === nav.href) return;
        hits.push({
          id: `child-${child.href}`,
          label: `${nav.label} › ${child.label}`,
          sublabel: child.description,
          href: child.href,
          category: nav.label,
        });
      });
    });

    if (q.length >= 2) {
      db.salesInvoices.forEach((i) =>
        hits.push({
          id: i.id,
          label: `${i.id} — ${i.customer}`,
          sublabel: `Sales Invoice • ${i.status}`,
          href: "/accounting/sales-invoices",
          category: "Invoice",
        })
      );
      db.customers.forEach((c) =>
        hits.push({
          id: c.id,
          label: c.name,
          sublabel: `Customer • ${c.territory}`,
          href: "/selling/customers",
          category: "Customer",
        })
      );
      db.items.forEach((it) =>
        hits.push({
          id: it.id,
          label: `${it.itemCode} — ${it.itemName}`,
          sublabel: `Item • ${it.qtyInHand} ${it.uom} on hand`,
          href: "/stock/items",
          category: "Stock",
        })
      );
      db.employees.forEach((emp) =>
        hits.push({
          id: emp.id,
          label: emp.fullName,
          sublabel: `${emp.designation} • ${emp.department}`,
          href: "/hr/employees",
          category: "Employee",
        })
      );
      db.workOrders.forEach((wo) =>
        hits.push({
          id: wo.id,
          label: `${wo.id} — ${wo.productionItem}`,
          sublabel: `Work Order • ${wo.status}`,
          href: "/manufacturing/work-orders",
          category: "Manufacturing",
        })
      );
      db.supportIssues.forEach((iss) =>
        hits.push({
          id: iss.id,
          label: `${iss.id} — ${iss.subject}`,
          sublabel: `Ticket • ${iss.customer}`,
          href: "/support/issues",
          category: "Support",
        })
      );
    }

    if (!q) return hits.slice(0, 12);
    return hits
      .filter(
        (h) =>
          h.label.toLowerCase().includes(q) ||
          h.sublabel.toLowerCase().includes(q) ||
          h.category.toLowerCase().includes(q)
      )
      .slice(0, 15);
  }, [db, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const navigate = (hit: SearchHit) => {
    router.push(hit.href);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(items.length - 1, i + 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    }
    if (e.key === "Enter" && items[activeIdx]) {
      navigate(items[activeIdx]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 no-print">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-xl rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl overflow-hidden"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--muted)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any menu, submenu page, invoice, customer, or item..."
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
            ESC
          </kbd>
        </div>
        <ul className="max-h-96 overflow-y-auto p-2">
          {items.length === 0 ? (
            <li className="px-3 py-8 text-center text-xs text-[var(--muted)]">
              No results matching &ldquo;{query}&rdquo;
            </li>
          ) : (
            items.map((hit, idx) => (
              <li key={hit.id}>
                <button
                  type="button"
                  onClick={() => navigate(hit)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer",
                    idx === activeIdx
                      ? "bg-[var(--accent)] text-[var(--primary)]"
                      : "text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{hit.label}</p>
                    <p className="truncate text-[11px] text-[var(--muted)]">
                      {hit.sublabel}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted)]">
                      {hit.category}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                  </div>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
