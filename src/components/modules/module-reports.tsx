"use client";

import React from "react";
import { Download, FileBarChart2, Printer } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useErp } from "@/lib/store/erp-store";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { exportToCsv, formatCurrency } from "@/lib/utils";

interface ReportSummaryRow {
  label: string;
  metric: string;
  secondary: string;
  status: string;
}

const COLORS = ["#a833c7", "#ee3a7d", "#6b21a8", "#f59e0b", "#10b981", "#ec4899"];

export function ModuleReportView({ module }: { module: string }) {
  const { db, extended } = useErp();

  const buildConfig = (): {
    title: string;
    description: string;
    kpis: Array<{ label: string; value: string | number; sublabel?: string }>;
    barTitle: string;
    barData: Array<{ name: string; primary: number; secondary?: number }>;
    primaryLabel: string;
    secondaryLabel?: string;
    barFmt: "currency" | "number" | "percent" | "hours";
    pieTitle: string;
    pieData: Array<{ name: string; value: number }>;
    tableTitle: string;
    rows: ReportSummaryRow[];
  } => {
    switch (module) {
      case "selling": {
        const opps = (extended.opportunities ?? []) as Array<Record<string, unknown>>;
        const territories = (extended.territories ?? []) as Array<Record<string, unknown>>;
        const totalLtv = db.customers.reduce((s, c) => s + c.lifetimeValue, 0);
        const pipeline = opps.reduce((s, o) => s + Number(o.expectedValue ?? 0), 0);
        const won = opps.filter((o) => o.status === "Won").length;
        return {
          title: "Sales & CRM Reports",
          description: "Territory attainment, pipeline conversion, customer LTV & revenue analytics",
          kpis: [
            { label: "Total Customer LTV", value: formatCurrency(totalLtv), sublabel: `${db.customers.length} accounts` },
            { label: "Pipeline Value", value: formatCurrency(pipeline), sublabel: `${opps.length} opportunities` },
            { label: "Orders Booked", value: formatCurrency(db.salesOrders.reduce((s, o) => s + o.grandTotal, 0)) },
            { label: "Win Rate", value: `${opps.length ? Math.round((won / opps.length) * 100) : 0}%`, sublabel: "Closed won vs active" },
          ],
          barTitle: "Territory Target vs Achieved",
          barData: territories.map((t) => ({ name: String(t.name).split(" ")[0], primary: Number(t.targetRevenue ?? 0), secondary: Number(t.achieved ?? 0) })),
          primaryLabel: "Target", secondaryLabel: "Achieved", barFmt: "currency",
          pieTitle: "Customer Revenue by Group",
          pieData: ["Enterprise", "Mid-Market", "SMB", "Government"].map((g) => ({
            name: g, value: db.customers.filter((c) => c.customerGroup === g).reduce((s, c) => s + c.lifetimeValue, 0),
          })).filter((d) => d.value > 0),
          tableTitle: "Top Customer Accounts Report",
          rows: db.customers.map((c) => ({ label: c.name, metric: formatCurrency(c.lifetimeValue), secondary: c.territory, status: c.status })),
        };
      }
      case "buying": {
        const totalPo = db.purchaseOrders.reduce((s, p) => s + p.grandTotal, 0);
        const payables = db.suppliers.reduce((s, sup) => s + sup.outstanding, 0);
        const avgRating = db.suppliers.length ? (db.suppliers.reduce((s, sup) => s + sup.rating, 0) / db.suppliers.length).toFixed(1) : "0";
        return {
          title: "Buying & Procurement Reports",
          description: "Vendor spend breakdown, quality scorecard, open payables & PO fulfillment",
          kpis: [
            { label: "Total PO Spend", value: formatCurrency(totalPo) },
            { label: "Vendor Payables", value: formatCurrency(payables) },
            { label: "Avg Supplier Rating", value: `★ ${avgRating}`, sublabel: "Out of 5.0" },
            { label: "Receipts Logged", value: db.purchaseReceipts.length },
          ],
          barTitle: "Spend by Supplier",
          barData: db.purchaseOrders.map((p) => ({ name: p.supplier.split(" ").slice(0, 2).join(" "), primary: p.grandTotal })),
          primaryLabel: "PO Value", barFmt: "currency",
          pieTitle: "Suppliers by Category",
          pieData: ["Raw Material", "Hardware", "Logistics", "Distributor", "Services"].map((g) => ({
            name: g, value: db.suppliers.filter((s) => s.supplierGroup === g).length,
          })).filter((d) => d.value > 0),
          tableTitle: "Supplier Scorecard & Payable Report",
          rows: db.suppliers.map((s) => ({ label: s.name, metric: formatCurrency(s.outstanding), secondary: `★ ${s.rating.toFixed(1)} • ${s.country}`, status: s.status })),
        };
      }
      case "stock": {
        const val = db.warehouses.reduce((s, w) => s + w.stockValue, 0);
        const low = db.items.filter((i) => i.status === "Low Stock" || i.status === "Out of Stock").length;
        const avgCap = db.warehouses.length ? Math.round(db.warehouses.reduce((s, w) => s + w.capacityPct, 0) / db.warehouses.length) : 0;
        return {
          title: "Stock & Inventory Reports",
          description: "Inventory valuation by warehouse, capacity utilization & reorder alert summary",
          kpis: [
            { label: "Total Stock Value", value: formatCurrency(val) },
            { label: "Active SKUs", value: db.items.length },
            { label: "Low / Out of Stock", value: low, sublabel: "Below reorder point" },
            { label: "Avg Utilization", value: `${avgCap}%` },
          ],
          barTitle: "Warehouse Valuation (USD)",
          barData: db.warehouses.map((w) => ({ name: w.name.split(" - ")[0].split(" ").slice(0, 2).join(" "), primary: w.stockValue })),
          primaryLabel: "Stock Value", barFmt: "currency",
          pieTitle: "Inventory Health Status",
          pieData: ["Active", "Low Stock", "Out of Stock"].map((st) => ({
            name: st, value: db.items.filter((i) => i.status === st).length,
          })).filter((d) => d.value > 0),
          tableTitle: "SKU Reorder & Valuation Report",
          rows: db.items.map((it) => ({ label: `${it.itemCode} — ${it.itemName}`, metric: `${it.qtyInHand} ${it.uom}`, secondary: `Reorder: ${it.reorderLevel}`, status: it.status })),
        };
      }
      case "manufacturing": {
        const ws = (extended.workstations ?? []) as Array<Record<string, unknown>>;
        const totalUnits = db.workOrders.reduce((s, w) => s + w.qtyProduced, 0);
        const avgBom = db.boms.length ? db.boms.reduce((s, b) => s + b.totalCost, 0) / db.boms.length : 0;
        return {
          title: "Production & Manufacturing Reports",
          description: "Workstation efficiency, BOM material vs labor costing & work order output",
          kpis: [
            { label: "Units Produced", value: totalUnits },
            { label: "Avg Unit BOM Cost", value: formatCurrency(avgBom) },
            { label: "Active Work Orders", value: db.workOrders.filter((w) => w.status === "In Process").length },
            { label: "Workstations", value: ws.length },
          ],
          barTitle: "BOM Material vs Operating Cost",
          barData: db.boms.map((b) => ({ name: b.itemCode, primary: b.rawMaterialCost, secondary: b.operatingCost })),
          primaryLabel: "Material", secondaryLabel: "Operating", barFmt: "currency",
          pieTitle: "Work Orders by Status",
          pieData: ["Draft", "Not Started", "In Process", "Completed"].map((st) => ({
            name: st, value: db.workOrders.filter((w) => w.status === st).length,
          })).filter((d) => d.value > 0),
          tableTitle: "Production Execution Report",
          rows: db.workOrders.map((w) => ({ label: `${w.id} — ${w.productionItem}`, metric: `${w.qtyProduced}/${w.qtyToManufacture}`, secondary: w.bomNo, status: w.status })),
        };
      }
      case "assets": {
        const gross = db.assets.reduce((s, a) => s + a.grossPurchaseAmount, 0);
        const book = db.assets.reduce((s, a) => s + a.currentValue, 0);
        const mntCost = db.assetMaintenance.reduce((s, m) => s + m.estimatedCost, 0);
        return {
          title: "Asset & Depreciation Reports",
          description: "Portfolio book value, accumulated depreciation & maintenance cost analysis",
          kpis: [
            { label: "Gross Asset Value", value: formatCurrency(gross) },
            { label: "Net Book Value", value: formatCurrency(book) },
            { label: "Accum. Depreciation", value: formatCurrency(gross - book) },
            { label: "Maintenance Budget", value: formatCurrency(mntCost) },
          ],
          barTitle: "Gross vs Net Book Value",
          barData: db.assets.map((a) => ({ name: a.assetName.split(" ").slice(0, 2).join(" "), primary: a.grossPurchaseAmount, secondary: a.currentValue })),
          primaryLabel: "Gross", secondaryLabel: "Book Value", barFmt: "currency",
          pieTitle: "Book Value by Category",
          pieData: ["Machinery", "IT Equipment", "Vehicles", "Furniture"].map((c) => ({
            name: c, value: db.assets.filter((a) => a.category === c).reduce((s, a) => s + a.currentValue, 0),
          })).filter((d) => d.value > 0),
          tableTitle: "Fixed Asset Valuation Summary",
          rows: db.assets.map((a) => ({ label: a.assetName, metric: formatCurrency(a.currentValue), secondary: `${a.depreciationMethod} • ${a.category}`, status: a.status })),
        };
      }
      case "hr": {
        const depts = (extended.departments ?? []) as Array<Record<string, unknown>>;
        const netPayroll = db.salarySlips.reduce((s, p) => s + p.netPay, 0);
        const claims = ((extended.expenseClaims ?? []) as Array<Record<string, unknown>>).reduce((s, c) => s + Number(c.amount ?? 0), 0);
        return {
          title: "HR & Payroll Reports",
          description: "Headcount by department, attendance distribution, payroll run & expense claims",
          kpis: [
            { label: "Total Headcount", value: db.employees.length },
            { label: "Departments", value: depts.length },
            { label: "Monthly Net Payroll", value: formatCurrency(netPayroll) },
            { label: "Expense Claims", value: formatCurrency(claims) },
          ],
          barTitle: "Headcount by Department",
          barData: depts.map((d) => ({ name: String(d.name).split(" ")[0], primary: Number(d.headcount ?? 0) })),
          primaryLabel: "Employees", barFmt: "number",
          pieTitle: "Attendance Breakdown",
          pieData: ["Present", "Work From Home", "Half Day", "On Leave"].map((st) => ({
            name: st, value: db.attendance.filter((a) => a.status === st).length,
          })).filter((d) => d.value > 0),
          tableTitle: "Payroll Disbursement Report",
          rows: db.salarySlips.map((s) => ({ label: s.employeeName, metric: formatCurrency(s.netPay), secondary: `${s.department} • ${s.period}`, status: s.status })),
        };
      }
      case "projects": {
        const budget = db.projects.reduce((s, p) => s + p.budget, 0);
        const spent = db.projects.reduce((s, p) => s + p.spent, 0);
        const hrs = db.timesheets.reduce((s, t) => s + t.hours, 0);
        return {
          title: "Project & Timesheet Reports",
          description: "Budget burn tracking, task completion distribution & billable hour logs",
          kpis: [
            { label: "Total Budget", value: formatCurrency(budget) },
            { label: "Actual Spend", value: formatCurrency(spent) },
            { label: "Burn Rate", value: `${budget ? Math.round((spent / budget) * 100) : 0}%` },
            { label: "Timesheet Hours", value: `${hrs.toFixed(1)} hrs` },
          ],
          barTitle: "Budget vs Actual Spend",
          barData: db.projects.map((p) => ({ name: p.projectName.split(" ").slice(0, 2).join(" "), primary: p.budget, secondary: p.spent })),
          primaryLabel: "Budget", secondaryLabel: "Spent", barFmt: "currency",
          pieTitle: "Tasks by Stage",
          pieData: ["Open", "Working", "Pending Review", "Completed"].map((st) => ({
            name: st, value: db.tasks.filter((t) => t.status === st).length,
          })).filter((d) => d.value > 0),
          tableTitle: "Project Portfolio Status Report",
          rows: db.projects.map((p) => ({ label: p.projectName, metric: `${p.progress}%`, secondary: `${formatCurrency(p.spent)} / ${formatCurrency(p.budget)}`, status: p.status })),
        };
      }
      case "support": {
        const resolved = db.supportIssues.filter((i) => i.status === "Resolved" || i.status === "Closed").length;
        const breached = db.supportIssues.filter((i) => i.slaStatus === "Breached" || i.slaStatus === "At Risk").length;
        return {
          title: "Support & SLA Reports",
          description: "Ticket resolution volume, priority mix, SLA compliance & warranty activity",
          kpis: [
            { label: "Total Tickets", value: db.supportIssues.length },
            { label: "Resolved / Closed", value: resolved },
            { label: "SLA Risk / Breached", value: breached },
            { label: "Active Warranties", value: db.warrantyClaims.length },
          ],
          barTitle: "Tickets by Priority",
          barData: ["Urgent", "High", "Medium", "Low"].map((p) => ({
            name: p, primary: db.supportIssues.filter((i) => i.priority === p).length,
          })),
          primaryLabel: "Tickets", barFmt: "number",
          pieTitle: "SLA Compliance Status",
          pieData: ["Fulfilled", "On Track", "At Risk", "Breached"].map((st) => ({
            name: st, value: db.supportIssues.filter((i) => i.slaStatus === st).length,
          })).filter((d) => d.value > 0),
          tableTitle: "Customer Support SLA Report",
          rows: db.supportIssues.map((i) => ({ label: `${i.id} — ${i.subject}`, metric: i.priority, secondary: `${i.customer} • ${i.slaStatus}`, status: i.status })),
        };
      }
      default: {
        const audit = (extended.auditLog ?? []) as Array<Record<string, string>>;
        const roles = (extended.rolePermissions ?? []) as Array<Record<string, string>>;
        const currencies = (extended.currencies ?? []) as Array<Record<string, string>>;
        return {
          title: "System & Governance Reports",
          description: "Security audit trail, user access coverage & multi-currency readiness",
          kpis: [
            { label: "Total Users", value: db.users.length },
            { label: "Configured Roles", value: roles.length },
            { label: "Active Currencies", value: currencies.filter((c) => c.status === "Enabled").length },
            { label: "Audit Events", value: audit.length },
          ],
          barTitle: "Granted Permissions by Role",
          barData: roles.map((r) => ({
            name: r.role.split(" ")[0],
            primary: ["read", "write", "create", "submit", "delete"].filter((k) => r[k] === "Yes").length,
          })),
          primaryLabel: "Permissions (max 5)", barFmt: "number",
          pieTitle: "Audit Outcomes",
          pieData: ["Success", "Blocked"].map((st) => ({
            name: st, value: audit.filter((a) => a.status === st).length,
          })).filter((d) => d.value > 0),
          tableTitle: "Security & Audit Summary Report",
          rows: audit.map((a) => ({ label: `${a.action} — ${a.reference}`, metric: a.user, secondary: a.timestamp, status: a.status })),
        };
      }
    }
  };

  const cfg = buildConfig();

  const fmt = (v: number) =>
    cfg.barFmt === "currency"
      ? formatCurrency(v)
      : cfg.barFmt === "percent"
      ? `${v}%`
      : cfg.barFmt === "hours"
      ? `${v}h`
      : String(v);

  return (
    <div className="space-y-6">
      <PageHeader
        title={cfg.title}
        description={cfg.description}
        badge={
          <Badge tone="blue" className="gap-1">
            <FileBarChart2 className="h-3 w-3" />
            Executive Report
          </Badge>
        }
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                exportToCsv(
                  `${module}-report`,
                  cfg.rows as unknown as Record<string, unknown>[],
                  [
                    { key: "label", label: "Item" },
                    { key: "metric", label: "Primary Metric" },
                    { key: "secondary", label: "Details" },
                    { key: "status", label: "Status" },
                  ]
                )
              }
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </Button>
            <Button size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5" />
              Print Report
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cfg.kpis.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader className="py-3.5">
            <CardTitle>{cfg.barTitle}</CardTitle>
            <CardDescription>Live aggregation from workspace records</CardDescription>
          </CardHeader>
          <CardContent className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cfg.barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: "var(--muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => (cfg.barFmt === "currency" ? `$${Math.round(v / 1000)}k` : String(v))}
                />
                <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ background: "var(--surface)", borderColor: "var(--border)", borderRadius: 8, fontSize: 12 }} />
                {cfg.secondaryLabel && <Legend wrapperStyle={{ fontSize: 11 }} />}
                <Bar dataKey="primary" name={cfg.primaryLabel} fill="#a833c7" radius={[5, 5, 0, 0]} />
                {cfg.secondaryLabel && (
                  <Bar dataKey="secondary" name={cfg.secondaryLabel} fill="#ee3a7d" radius={[5, 5, 0, 0]} />
                )}
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="py-3.5">
            <CardTitle>{cfg.pieTitle}</CardTitle>
            <CardDescription>Distribution snapshot</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 pt-4">
            <div className="h-[210px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={cfg.pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={78} paddingAngle={3}>
                    {cfg.pieData.map((entry, i) => (
                      <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--surface)", borderColor: "var(--border)", borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 text-xs">
              {cfg.pieData.map((d, i) => (
                <div key={d.name} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[var(--muted)] truncate">
                    <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    {d.name}
                  </span>
                  <span className="font-semibold tabular-nums">{d.value > 999 ? formatCurrency(d.value) : d.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="py-3.5">
          <CardTitle>{cfg.tableTitle}</CardTitle>
          <CardDescription>{cfg.rows.length} rows included • Ready to print or export</CardDescription>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]/50 text-[var(--muted)]">
                <th className="px-5 py-2.5 text-left font-semibold">Record</th>
                <th className="px-4 py-2.5 text-left font-semibold">Details</th>
                <th className="px-4 py-2.5 text-right font-semibold">Metric</th>
                <th className="px-5 py-2.5 text-right font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {cfg.rows.map((r, idx) => (
                <tr key={idx} className="hover:bg-[var(--surface-muted)]/40">
                  <td className="px-5 py-3 font-medium">{r.label}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{r.secondary}</td>
                  <td className="px-4 py-3 text-right font-semibold tabular-nums">{r.metric}</td>
                  <td className="px-5 py-3 text-right"><Badge dot>{r.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
