"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
  Inbox,
} from "lucide-react";
import { Button } from "./button";
import { Input } from "./input";
import { Select } from "./select";
import { cn, exportToCsv } from "@/lib/utils";

export interface ColumnDef<T> {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
  csvValue?: (row: T) => string | number;
  className?: string;
}

interface DataTableProps<T extends { id: string }> {
  data: T[];
  columns: ColumnDef<T>[];
  searchKeys?: (keyof T)[];
  searchPlaceholder?: string;
  statusKey?: keyof T;
  statusOptions?: string[];
  exportFilename?: string;
  onRowClick?: (row: T) => void;
  actions?: (row: T) => React.ReactNode;
  toolbarExtra?: React.ReactNode;
  pageSize?: number;
  emptyMessage?: string;
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  searchKeys,
  searchPlaceholder = "Search records...",
  statusKey,
  statusOptions,
  exportFilename = "erp-export",
  onRowClick,
  actions,
  toolbarExtra,
  pageSize = 8,
  emptyMessage = "No matching records found.",
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);

  const computedStatuses = useMemo(() => {
    if (statusOptions) return statusOptions;
    if (!statusKey) return [];
    const set = new Set<string>();
    data.forEach((row) => {
      const val = row[statusKey];
      if (val !== undefined && val !== null) set.add(String(val));
    });
    return Array.from(set).sort();
  }, [data, statusKey, statusOptions]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.filter((row) => {
      if (statusKey && statusFilter !== "ALL") {
        if (String(row[statusKey]) !== statusFilter) return false;
      }
      if (!q) return true;
      const keys = searchKeys ?? (Object.keys(row) as (keyof T)[]);
      return keys.some((k) => {
        const val = row[k];
        return val !== undefined && val !== null && String(val).toLowerCase().includes(q);
      });
    });
  }, [data, search, searchKeys, statusFilter, statusKey]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortKey];
      const bv = (b as Record<string, unknown>)[sortKey];
      if (av === bv) return 0;
      if (av === undefined || av === null) return 1;
      if (bv === undefined || bv === null) return -1;
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv), undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const handleExport = () => {
    const rowsForCsv = sorted.map((row) => {
      const obj: Record<string, unknown> = {};
      columns.forEach((col) => {
        obj[col.key] = col.csvValue
          ? col.csvValue(row)
          : (row as Record<string, unknown>)[col.key];
      });
      return obj;
    });
    exportToCsv(
      exportFilename,
      rowsForCsv,
      columns.map((c) => ({ key: c.key, label: c.label }))
    );
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col gap-2.5 border-b border-[var(--border)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between no-print">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-[var(--muted)]" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="pl-8 h-8.5 text-xs"
            />
          </div>
          {statusKey && computedStatuses.length > 0 && (
            <Select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="h-8.5 w-auto min-w-[140px] text-xs"
            >
              <option value="ALL">All Statuses</option>
              {computedStatuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          )}
          {toolbarExtra}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--muted)] tabular-nums">
            {sorted.length} {sorted.length === 1 ? "record" : "records"}
          </span>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-2.5 font-semibold text-[var(--muted)] whitespace-nowrap select-none",
                    col.align === "right" && "text-right",
                    col.align === "center" && "text-center",
                    col.className
                  )}
                >
                  {col.sortable !== false ? (
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className={cn(
                        "inline-flex items-center gap-1 hover:text-[var(--foreground)] cursor-pointer",
                        col.align === "right" && "flex-row-reverse"
                      )}
                    >
                      <span>{col.label}</span>
                      <ArrowUpDown className="h-3 w-3 opacity-60" />
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
              {actions && (
                <th className="px-4 py-2.5 text-right font-semibold text-[var(--muted)] no-print">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {pageRows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="px-4 py-12 text-center text-sm text-[var(--muted)]"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Inbox className="h-7 w-7 opacity-40" />
                    <span>{emptyMessage}</span>
                  </div>
                </td>
              </tr>
            ) : (
              pageRows.map((row) => (
                <tr
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    "transition-colors hover:bg-[var(--surface-muted)]/45",
                    onRowClick && "cursor-pointer"
                  )}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        "px-4 py-3 text-[var(--foreground)] whitespace-nowrap",
                        col.align === "right" && "text-right tabular-nums",
                        col.align === "center" && "text-center",
                        col.className
                      )}
                    >
                      {col.render
                        ? col.render(row)
                        : String((row as Record<string, unknown>)[col.key] ?? "—")}
                    </td>
                  ))}
                  {actions && (
                    <td
                      className="px-4 py-3 text-right whitespace-nowrap no-print"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1">{actions(row)}</div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 text-xs text-[var(--muted)] no-print">
          <span>
            Page <strong className="text-[var(--foreground)]">{safePage}</strong> of{" "}
            <strong className="text-[var(--foreground)]">{totalPages}</strong>
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
