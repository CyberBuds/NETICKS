"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  PackageCheck,
  Printer,
  ShieldCheck,
  Truck,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useErp } from "@/lib/store/erp-store";
import { MONTHLY_REVENUE_SERIES } from "@/lib/mock";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { ProjectsView } from "@/components/modules/projects-view";
import { SetupView } from "@/components/modules/setup-view";
import { ModuleReportView } from "@/components/modules/module-reports";

export function DashboardAnalyticsView() {
  const ytdRev = MONTHLY_REVENUE_SERIES.reduce((s, m) => s + m.revenue, 0);
  const ytdExp = MONTHLY_REVENUE_SERIES.reduce((s, m) => s + m.expenses, 0);
  const ytdProfit = ytdRev - ytdExp;
  const marginPct = ((ytdProfit / ytdRev) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Analytics"
        description="Monthly profitability, operating margins & FY 2026 forecast"
        badge={<Badge tone="blue">Executive BI</Badge>}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="FY Revenue" value={formatCurrency(ytdRev)} delta="14.2%" deltaPositive icon={<TrendingUp className="h-4 w-4" />} />
        <StatCard label="FY Operating Costs" value={formatCurrency(ytdExp)} delta="4.1%" deltaPositive={false} />
        <StatCard label="Net Operating Profit" value={formatCurrency(ytdProfit)} delta="22.8%" deltaPositive icon={<BarChart3 className="h-4 w-4" />} />
        <StatCard label="Gross Margin" value={`${marginPct}%`} delta="2.4 pts" deltaPositive />
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Net Profit</CardTitle>
            <CardDescription>Revenue minus operating expenses (USD)</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_REVENUE_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ background: "var(--surface)", borderColor: "var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="profit" name="Net Profit" fill="#a833c7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Revenue Growth Trajectory</CardTitle>
            <CardDescription>Top-line monthly billing trend vs cost curve</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_REVENUE_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ background: "var(--surface)", borderColor: "var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#0ea5e9" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#94a3b8" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function DashboardActivityView() {
  const { db, extended } = useErp();
  const audit = (extended.auditLog ?? []) as Array<Record<string, string>>;
  const overdue = db.salesInvoices.filter((i) => i.status === "Overdue");
  const lowStock = db.items.filter((i) => i.status === "Low Stock" || i.status === "Out of Stock");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Alerts & Activity Feed"
        description="Operational exceptions, pending approvals & recent system events"
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Priority Operational Alerts</CardTitle>
            <CardDescription>Items requiring immediate action</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {overdue.map((inv) => (
              <Link key={inv.id} href="/accounting/sales-invoices" className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3 hover:bg-[var(--surface-muted)]/50">
                <div className="flex items-center gap-2.5 text-xs">
                  <AlertTriangle className="h-4 w-4 text-rose-500" />
                  <div>
                    <p className="font-semibold">{inv.id} — {inv.customer}</p>
                    <p className="text-[var(--muted)]">Overdue receivable • {formatCurrency(inv.outstandingAmount)}</p>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--muted)]" />
              </Link>
            ))}
            {lowStock.map((item) => (
              <Link key={item.id} href="/stock/items" className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3 hover:bg-[var(--surface-muted)]/50">
                <div className="flex items-center gap-2.5 text-xs">
                  <PackageCheck className="h-4 w-4 text-amber-500" />
                  <div>
                    <p className="font-semibold">{item.itemCode} — {item.itemName}</p>
                    <p className="text-[var(--muted)]">{item.qtyInHand} {item.uom} left (reorder at {item.reorderLevel})</p>
                  </div>
                </div>
                <Badge dot>{item.status}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent Security & Workflow Activity</CardTitle>
            <CardDescription>Live events from the Audit Log</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {audit.map((ev) => (
              <div key={ev.id} className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3 text-xs">
                <div className="flex items-center gap-2.5">
                  {ev.status === "Success" ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <ShieldCheck className="h-4 w-4 text-rose-500" />
                  )}
                  <div>
                    <p className="font-medium">{ev.action} • <span className="font-mono text-[var(--primary)]">{ev.reference}</span></p>
                    <p className="text-[var(--muted)]">{ev.user} • {ev.timestamp}</p>
                  </div>
                </div>
                <Badge dot>{ev.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function AccountingReportsView() {
  const { db } = useErp();
  const byType = (root: string) => db.accounts.filter((a) => a.rootType === root && !a.isGroup);
  const sum = (root: string) => byType(root).reduce((s, a) => s + a.balance, 0);

  const income = sum("Income");
  const expense = sum("Expense");
  const netProfit = income - expense;
  const assets = sum("Asset");
  const liabilities = sum("Liability");
  const equity = sum("Equity");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Reports"
        description="Profit & Loss Statement, Balance Sheet Summary & Cash Position"
        badge={<Badge tone="green">FY 2026</Badge>}
        actions={
          <Button size="sm" onClick={() => window.print()}>
            <Printer className="h-3.5 w-3.5" />
            Print Report
          </Button>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Income" value={formatCurrency(income)} deltaPositive />
        <StatCard label="Total Expenses" value={formatCurrency(expense)} />
        <StatCard label="Net Profit / (Loss)" value={formatCurrency(netProfit)} delta={`${((netProfit / Math.max(1, income)) * 100).toFixed(1)}% margin`} deltaPositive={netProfit >= 0} />
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profit &amp; Loss Statement</CardTitle>
            <CardDescription>Income vs Expense ledger totals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <p className="font-semibold uppercase tracking-wider text-[var(--muted)]">Income</p>
            {byType("Income").map((a) => (
              <div key={a.id} className="flex justify-between py-1 border-b border-[var(--border)]">
                <span>{a.name}</span>
                <span className="font-mono font-medium">{formatCurrency(a.balance)}</span>
              </div>
            ))}
            <p className="pt-2 font-semibold uppercase tracking-wider text-[var(--muted)]">Expenses</p>
            {byType("Expense").map((a) => (
              <div key={a.id} className="flex justify-between py-1 border-b border-[var(--border)]">
                <span>{a.name}</span>
                <span className="font-mono font-medium">{formatCurrency(a.balance)}</span>
              </div>
            ))}
            <div className="flex justify-between pt-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              <span>Net Profit</span>
              <span className="tabular-nums">{formatCurrency(netProfit)}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Balance Sheet Summary</CardTitle>
            <CardDescription>Assets vs Liabilities &amp; Shareholders&apos; Equity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <p className="font-semibold uppercase tracking-wider text-[var(--muted)]">Assets</p>
            {byType("Asset").map((a) => (
              <div key={a.id} className="flex justify-between py-1 border-b border-[var(--border)]">
                <span>{a.name}</span>
                <span className="font-mono font-medium">{formatCurrency(a.balance)}</span>
              </div>
            ))}
            <div className="flex justify-between font-semibold">
              <span>Total Assets</span>
              <span>{formatCurrency(assets)}</span>
            </div>
            <p className="pt-2 font-semibold uppercase tracking-wider text-[var(--muted)]">Liabilities &amp; Equity</p>
            {[...byType("Liability"), ...byType("Equity")].map((a) => (
              <div key={a.id} className="flex justify-between py-1 border-b border-[var(--border)]">
                <span>{a.name}</span>
                <span className="font-mono font-medium">{formatCurrency(a.balance)}</span>
              </div>
            ))}
            <div className="flex justify-between pt-2 text-sm font-semibold">
              <span>Total Liabilities + Equity</span>
              <span className="tabular-nums">{formatCurrency(liabilities + equity)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function StockWarehousesView() {
  const { db } = useErp();
  return (
    <div className="space-y-6">
      <PageHeader
        title="Warehouses"
        description="Storage locations, utilization capacity & stock valuation per site"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {db.warehouses.map((wh) => (
          <Card key={wh.id}>
            <CardContent className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">{wh.name}</p>
                  <p className="text-xs text-[var(--muted)]">{wh.city} • {wh.warehouseType}</p>
                </div>
                <Badge tone="blue">{wh.itemCount} SKUs</Badge>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[var(--muted)]">Capacity Used</span>
                  <span className="font-semibold tabular-nums">{wh.capacityPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--surface-muted)] overflow-hidden">
                  <div className={`h-full rounded-full ${wh.capacityPct > 80 ? "bg-amber-500" : "bg-gradient-to-r from-[#ee3a7d] via-[#a833c7] to-[#6b21a8]"}`} style={{ width: `${wh.capacityPct}%` }} />
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] text-xs">
                <span className="text-[var(--muted)] flex items-center gap-1"><Truck className="h-3.5 w-3.5" /> Stock Valuation</span>
                <span className="font-semibold tabular-nums">{formatCurrency(wh.stockValue)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function SpecializedSubpage({ module, slug }: { module: string; slug: string }) {
  if (module === "dashboard" && slug === "analytics") return <DashboardAnalyticsView />;
  if (module === "dashboard" && slug === "activity") return <DashboardActivityView />;
  if (module === "accounting" && slug === "reports") return <AccountingReportsView />;
  if (slug === "reports") return <ModuleReportView module={module} />;
  if (module === "stock" && slug === "warehouses") return <StockWarehousesView />;
  if (module === "projects" && slug === "tasks") return <ProjectsView />;
  if (module === "setup" && slug === "company") return <SetupView initialTab="company" />;
  if (module === "setup" && slug === "integrations") return <SetupView initialTab="frappe_api" />;
  return null;
}
