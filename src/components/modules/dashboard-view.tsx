"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  DollarSign,
  Factory,
  HeadphonesIcon,
  Landmark,
  PackageCheck,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useErp } from "@/lib/store/erp-store";
import { MONTHLY_REVENUE_SERIES, REVENUE_BY_MODULE_MIX } from "@/lib/mock";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ERP_NAV_ITEMS } from "@/components/layout/nav-config";
import { formatCurrency, formatDate } from "@/lib/utils";

export function DashboardView() {
  const { db } = useErp();

  const totalRevenue = db.accounts
    .filter((a) => a.rootType === "Income")
    .reduce((sum, a) => sum + a.balance, 0);
  const totalReceivable = db.salesInvoices
    .filter((i) => i.docstatus === "Submitted")
    .reduce((sum, i) => sum + i.outstandingAmount, 0);
  const openOrdersValue = db.salesOrders
    .filter((o) => o.status !== "Completed" && o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.grandTotal, 0);
  const stockValue = db.warehouses.reduce((sum, w) => sum + w.stockValue, 0);

  const overdueInvoices = db.salesInvoices.filter((i) => i.status === "Overdue");
  const lowStockItems = db.items.filter(
    (i) => i.status === "Low Stock" || i.status === "Out of Stock"
  );
  const activeWorkOrders = db.workOrders.filter((w) => w.status === "In Process");
  const openTickets = db.supportIssues.filter(
    (t) => t.status === "Open" || t.status === "Replied" || t.status === "On Hold"
  );
  const pendingLeaves = db.leaveApplications.filter((l) => l.status === "Open");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Dashboard"
        description={`${db.company.name} • FY ${db.company.fiscalYearStart.slice(0, 4)} Real-Time Snapshot`}
        badge={
          <Badge tone={db.frappeConfig.useMock ? "amber" : "green"} dot>
            {db.frappeConfig.useMock ? "Prototype Data" : "Live Sync"}
          </Badge>
        }
        actions={
          <>
            <Link href="/accounting">
              <Button variant="outline" size="sm">
                <Landmark className="h-3.5 w-3.5" />
                Invoices
              </Button>
            </Link>
            <Link href="/selling">
              <Button size="sm">
                <TrendingUp className="h-3.5 w-3.5" />
                New Sales Order
              </Button>
            </Link>
          </>
        }
      />

      {/* Top KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Annual Revenue (YTD)"
          value={formatCurrency(totalRevenue)}
          delta="14.2%"
          deltaPositive
          sublabel="Product sales + service SLAs"
          icon={<DollarSign className="h-4 w-4" />}
        />
        <StatCard
          label="Accounts Receivable"
          value={formatCurrency(totalReceivable)}
          delta={`${overdueInvoices.length} overdue`}
          deltaPositive={overdueInvoices.length === 0}
          sublabel="Open submitted sales invoices"
          icon={<Landmark className="h-4 w-4" />}
        />
        <StatCard
          label="Open Sales Orders"
          value={formatCurrency(openOrdersValue)}
          delta="8.6%"
          deltaPositive
          sublabel="Pending delivery or billing"
          icon={<ShoppingCart className="h-4 w-4" />}
        />
        <StatCard
          label="Total Stock Value"
          value={formatCurrency(stockValue)}
          delta={`${lowStockItems.length} low`}
          deltaPositive={lowStockItems.length === 0}
          sublabel={`Across ${db.warehouses.length} warehouses`}
          icon={<PackageCheck className="h-4 w-4" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Revenue vs Expenses</CardTitle>
              <CardDescription>Monthly financial performance for FY 2026 (USD)</CardDescription>
            </div>
            <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#a833c7]" />
                Revenue
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-400" />
                Expenses
              </span>
            </div>
          </CardHeader>
          <CardContent className="h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={MONTHLY_REVENUE_SERIES}
                margin={{ top: 8, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a833c7" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#ee3a7d" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "var(--muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#a833c7"
                  strokeWidth={2}
                  fill="url(#revFill)"
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke="#94a3b8"
                  strokeWidth={1.75}
                  fill="url(#expFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Mix by Line</CardTitle>
            <CardDescription>Share of billed product &amp; service lines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[195px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={REVENUE_BY_MODULE_MIX}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {REVENUE_BY_MODULE_MIX.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: number) => `${val}%`}
                    contentStyle={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              {REVENUE_BY_MODULE_MIX.map((item) => (
                <div key={item.name} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[var(--muted)] truncate">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </span>
                  <span className="font-semibold tabular-nums">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Middle Operational Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Recent Invoices */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Sales Invoices</CardTitle>
              <CardDescription>Latest customer billing documents</CardDescription>
            </div>
            <Link
              href="/accounting"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)] hover:underline"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]/50 text-[var(--muted)]">
                  <th className="px-5 py-2.5 text-left font-semibold">Invoice</th>
                  <th className="px-4 py-2.5 text-left font-semibold">Customer</th>
                  <th className="px-4 py-2.5 text-left font-semibold">Due Date</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Amount</th>
                  <th className="px-5 py-2.5 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {db.salesInvoices.slice(0, 5).map((inv) => (
                  <tr key={inv.id} className="hover:bg-[var(--surface-muted)]/40">
                    <td className="px-5 py-3 font-mono font-medium text-[var(--primary)]">
                      {inv.id}
                    </td>
                    <td className="px-4 py-3 font-medium">{inv.customer}</td>
                    <td className="px-4 py-3 text-[var(--muted)]">{formatDate(inv.dueDate)}</td>
                    <td className="px-4 py-3 text-right tabular-nums font-medium">
                      {formatCurrency(inv.grandTotal)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Badge dot>{inv.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Action Queue */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Attention</CardTitle>
            <CardDescription>Cross-module operational alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5 p-4">
            <Link
              href="/accounting"
              className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3 hover:bg-[var(--surface-muted)]/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-4 w-4 text-rose-500" />
                <div className="text-xs">
                  <p className="font-medium">Overdue Invoices</p>
                  <p className="text-[var(--muted)]">Requires payment follow-up</p>
                </div>
              </div>
              <Badge tone="red">{overdueInvoices.length}</Badge>
            </Link>
            <Link
              href="/stock"
              className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3 hover:bg-[var(--surface-muted)]/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <PackageCheck className="h-4 w-4 text-amber-500" />
                <div className="text-xs">
                  <p className="font-medium">Reorder Threshold Alerts</p>
                  <p className="text-[var(--muted)]">Low or out-of-stock SKUs</p>
                </div>
              </div>
              <Badge tone="amber">{lowStockItems.length}</Badge>
            </Link>
            <Link
              href="/manufacturing"
              className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3 hover:bg-[var(--surface-muted)]/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Factory className="h-4 w-4 text-[#a833c7]" />
                <div className="text-xs">
                  <p className="font-medium">Active Work Orders</p>
                  <p className="text-[var(--muted)]">Currently running on floor</p>
                </div>
              </div>
              <Badge tone="blue">{activeWorkOrders.length}</Badge>
            </Link>
            <Link
              href="/hr"
              className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3 hover:bg-[var(--surface-muted)]/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-indigo-500" />
                <div className="text-xs">
                  <p className="font-medium">Leave Approvals</p>
                  <p className="text-[var(--muted)]">Awaiting manager review</p>
                </div>
              </div>
              <Badge tone="purple">{pendingLeaves.length}</Badge>
            </Link>
            <Link
              href="/support"
              className="flex items-center justify-between rounded-lg border border-[var(--border)] p-3 hover:bg-[var(--surface-muted)]/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <HeadphonesIcon className="h-4 w-4 text-emerald-500" />
                <div className="text-xs">
                  <p className="font-medium">Open Support Issues</p>
                  <p className="text-[var(--muted)]">Active SLA tracking</p>
                </div>
              </div>
              <Badge tone="green">{openTickets.length}</Badge>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* All Modules & Submenus Quick Launcher */}
      <Card>
        <CardHeader>
          <CardTitle>NETICKS Modules &amp; Submenus</CardTitle>
          <CardDescription>Every Business. One System. — click any module or jump straight to a submenu page</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {ERP_NAV_ITEMS.filter((i) => i.href !== "/dashboard").map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.href}
                  className="flex flex-col gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 transition-all hover:border-[var(--primary)]/50 hover:shadow-sm"
                >
                  <Link href={item.href} className="group flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-muted)] text-[var(--primary)] group-hover:bg-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)]">
                        {item.label}
                      </p>
                      <p className="text-[10px] text-[var(--muted)]">
                        {item.children.length} pages
                      </p>
                    </div>
                  </Link>
                  <div className="flex flex-wrap gap-1 pt-1 border-t border-[var(--border)]">
                    {item.children.slice(0, 4).map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted)] hover:bg-[var(--accent)] hover:text-[var(--primary)] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                    {item.children.length > 4 && (
                      <Link
                        href={item.href}
                        className="rounded px-1.5 py-0.5 text-[10px] font-medium text-[var(--primary)] hover:underline"
                      >
                        +{item.children.length - 4} more
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--muted)]">
            <Clock className="h-3.5 w-3.5" />
            Tip: Press <kbd className="rounded border border-[var(--border)] px-1 py-0.5 font-mono">Ctrl K</kbd> anywhere to search all menus &amp; submenu pages.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
