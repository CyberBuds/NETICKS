"use client";

import React from "react";
import {
  AlertTriangle,
  Boxes,
  Building2,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Cog,
  DollarSign,
  Factory,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  HeadphonesIcon,
  KanbanSquare,
  Landmark,
  Package,
  PackageCheck,
  Receipt,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Target,
  TrendingDown,
  Truck,
  Users,
  Wallet,
  Warehouse,
  Wrench,
} from "lucide-react";
import { useErp } from "@/lib/store/erp-store";
import { MONTHLY_REVENUE_SERIES } from "@/lib/mock";
import { ModuleDashboardTemplate } from "@/components/shared/module-dashboard";
import { formatCurrency, formatDate } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  1. ACCOUNTING DASHBOARD                                                   */
/* -------------------------------------------------------------------------- */
export function AccountingDashboard() {
  const { db, extended } = useErp();

  const cashBalance = db.accounts
    .filter((a) => a.accountNumber === "1110")
    .reduce((s, a) => s + a.balance, 0);
  const arTotal = db.salesInvoices
    .filter((i) => i.docstatus === "Submitted")
    .reduce((s, i) => s + i.outstandingAmount, 0);
  const apTotal = db.purchaseInvoices
    .filter((i) => i.docstatus === "Submitted")
    .reduce((s, i) => s + i.outstandingAmount, 0);
  const income = db.accounts
    .filter((a) => a.rootType === "Income")
    .reduce((s, a) => s + a.balance, 0);
  const expenses = db.accounts
    .filter((a) => a.rootType === "Expense")
    .reduce((s, a) => s + a.balance, 0);

  const rootBreakdown = ["Asset", "Liability", "Equity", "Income", "Expense"].map((rt) => ({
    name: rt,
    value: db.accounts.filter((a) => a.rootType === rt && !a.isGroup).reduce((s, a) => s + a.balance, 0),
  }));

  const cashFlowSeries = MONTHLY_REVENUE_SERIES.slice(-6).map((m) => ({
    name: m.month,
    inflow: m.revenue,
    outflow: m.expenses,
  }));

  return (
    <ModuleDashboardTemplate
      moduleId="accounting"
      title="Accounting"
      description="General ledger health, cash flow, receivables, payables & financial reports"
      primaryAction={{ label: "Sales Invoices", href: "/accounting/sales-invoices" }}
      kpis={[
        { label: "Cash & Bank", value: formatCurrency(cashBalance), delta: "6.4%", deltaPositive: true, sublabel: "Operating accounts", icon: <Wallet className="h-4 w-4" /> },
        { label: "Receivables (AR)", value: formatCurrency(arTotal), sublabel: `${db.salesInvoices.filter((i) => i.status === "Overdue").length} overdue invoices`, icon: <Receipt className="h-4 w-4" /> },
        { label: "Payables (AP)", value: formatCurrency(apTotal), sublabel: "Open supplier bills", icon: <FileText className="h-4 w-4" /> },
        { label: "Net Profit (YTD)", value: formatCurrency(income - expenses), delta: "14.2%", deltaPositive: income >= expenses, sublabel: "Income minus expenses", icon: <Landmark className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Cash Inflow vs Outflow (H2)",
          description: "Last 6 months billed revenue vs operating spend",
          type: "bar",
          data: cashFlowSeries,
          primaryKey: "inflow",
          primaryLabel: "Inflow",
          primaryColor: "#a833c7",
          secondaryKey: "outflow",
          secondaryLabel: "Outflow",
          secondaryColor: "#cbd5e1",
          format: "currency",
        },
        {
          title: "Account Balances by Root Type",
          description: "Distribution across Assets, Liabilities, Equity, Income & Expense",
          type: "donut",
          data: rootBreakdown,
          format: "currency",
        },
      ]}
      submenuCounts={{
        "chart-of-accounts": db.accounts.length,
        "sales-invoices": db.salesInvoices.length,
        "purchase-invoices": db.purchaseInvoices.length,
        "journal-entries": db.journalEntries.length,
        "payment-entries": db.paymentEntries.length,
        "general-ledger": (extended.generalLedger ?? []).length,
        taxes: (extended.taxTemplates ?? []).length,
        "cost-centers": (extended.costCenters ?? []).length,
        reports: 3,
      }}
      recentTitle="Recent Invoices"
      recentSubtitle="Latest customer billing"
      recentHref="/accounting/sales-invoices"
      recentRows={db.salesInvoices.slice(0, 5).map((inv) => ({
        id: inv.id,
        primary: inv.customer,
        secondary: inv.id,
        meta: formatDate(inv.dueDate),
        value: formatCurrency(inv.grandTotal),
        status: inv.status,
        href: "/accounting/sales-invoices",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  2. SELLING & CRM DASHBOARD                                                */
/* -------------------------------------------------------------------------- */
export function SellingDashboard() {
  const { db, extended } = useErp();
  const opportunities = (extended.opportunities ?? []) as Array<Record<string, unknown>>;

  const pipeline = opportunities
    .filter((o) => o.status === "Open")
    .reduce((s, o) => s + Number(o.expectedValue ?? 0), 0);
  const openQuotes = db.quotations
    .filter((q) => q.status === "Open")
    .reduce((s, q) => s + q.grandTotal, 0);
  const ordersVal = db.salesOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.grandTotal, 0);

  const stageMap = new Map<string, number>();
  opportunities.forEach((o) => {
    const st = String(o.stage ?? "Other");
    stageMap.set(st, (stageMap.get(st) ?? 0) + Number(o.expectedValue ?? 0));
  });
  const pipelineByStage = Array.from(stageMap.entries()).map(([name, value]) => ({ name, value }));

  const sourceMap = new Map<string, number>();
  db.leads.forEach((l) => {
    sourceMap.set(l.source, (sourceMap.get(l.source) ?? 0) + 1);
  });
  const leadsBySource = Array.from(sourceMap.entries()).map(([name, value]) => ({ name, value }));

  return (
    <ModuleDashboardTemplate
      moduleId="selling"
      title="Selling & CRM"
      description="CRM pipeline velocity, conversion rates, quotations & sales order fulfillment"
      primaryAction={{ label: "Sales Orders", href: "/selling/sales-orders" }}
      kpis={[
        { label: "Active Pipeline", value: formatCurrency(pipeline), delta: "18.5%", deltaPositive: true, sublabel: `${opportunities.length} opportunities`, icon: <Target className="h-4 w-4" /> },
        { label: "Open Quotations", value: formatCurrency(openQuotes), sublabel: `${db.quotations.filter((q) => q.status === "Open").length} awaiting reply`, icon: <FileSpreadsheet className="h-4 w-4" /> },
        { label: "Sales Orders", value: formatCurrency(ordersVal), delta: "11.2%", deltaPositive: true, sublabel: "Active & completed", icon: <ShoppingCart className="h-4 w-4" /> },
        { label: "Active Customers", value: db.customers.length, sublabel: "NA, EMEA & APAC", icon: <Building2 className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Opportunity Pipeline by Stage",
          description: "Weighted deal value across active sales stages",
          type: "bar",
          data: pipelineByStage,
          primaryColor: "#0ea5e9",
          format: "currency",
        },
        {
          title: "Leads by Acquisition Source",
          description: "Channel distribution of inbound CRM leads",
          type: "donut",
          data: leadsBySource,
          format: "number",
        },
      ]}
      submenuCounts={{
        leads: db.leads.length,
        opportunities: opportunities.length,
        customers: db.customers.length,
        quotations: db.quotations.length,
        "sales-orders": db.salesOrders.length,
        "pricing-rules": (extended.pricingRules ?? []).length,
        territories: (extended.territories ?? []).length,
      }}
      recentTitle="Recent Sales Orders"
      recentSubtitle="Order fulfillment queue"
      recentHref="/selling/sales-orders"
      recentRows={db.salesOrders.slice(0, 5).map((o) => ({
        id: o.id,
        primary: o.customer,
        secondary: o.id,
        meta: `${o.percentDelivered}% delivered`,
        value: formatCurrency(o.grandTotal),
        status: o.status,
        href: "/selling/sales-orders",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  3. BUYING DASHBOARD                                                       */
/* -------------------------------------------------------------------------- */
export function BuyingDashboard() {
  const { db, extended } = useErp();

  const poVal = db.purchaseOrders.reduce((s, p) => s + p.grandTotal, 0);
  const rfqs = (extended.rfqs ?? []).length;
  const pendingMR = db.materialRequests.filter((m) => m.status === "Pending" || m.status === "Draft").length;

  const spendBySupplier = db.purchaseOrders.map((p) => ({
    name: p.supplier.split(" ").slice(0, 2).join(" "),
    value: p.grandTotal,
  }));

  const statusMap = new Map<string, number>();
  db.purchaseOrders.forEach((p) => statusMap.set(p.status, (statusMap.get(p.status) ?? 0) + 1));
  const poStatusData = Array.from(statusMap.entries()).map(([name, value]) => ({ name, value }));

  return (
    <ModuleDashboardTemplate
      moduleId="buying"
      title="Buying"
      description="Procurement spend, supplier bidding, purchase orders & goods receipts"
      primaryAction={{ label: "Purchase Orders", href: "/buying/purchase-orders" }}
      kpis={[
        { label: "Total PO Spend", value: formatCurrency(poVal), delta: "4.8%", deltaPositive: true, sublabel: `${db.purchaseOrders.length} active POs`, icon: <ShoppingBag className="h-4 w-4" /> },
        { label: "Active Suppliers", value: db.suppliers.length, sublabel: "Global vendor panel", icon: <Truck className="h-4 w-4" /> },
        { label: "Open RFQs", value: rfqs, sublabel: "Vendor bids in progress", icon: <ClipboardList className="h-4 w-4" /> },
        { label: "Pending Material Req.", value: pendingMR, sublabel: "Awaiting conversion", icon: <PackageCheck className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Spend by Supplier",
          description: "Purchase order value allocated per key vendor",
          type: "horizontal-bar",
          data: spendBySupplier,
          primaryColor: "#a833c7",
          format: "currency",
        },
        {
          title: "Purchase Order Status",
          description: "Breakdown of fulfillment & billing state",
          type: "donut",
          data: poStatusData,
          format: "number",
        },
      ]}
      submenuCounts={{
        suppliers: db.suppliers.length,
        "material-requests": db.materialRequests.length,
        rfq: rfqs,
        "supplier-quotations": (extended.supplierQuotations ?? []).length,
        "purchase-orders": db.purchaseOrders.length,
        "purchase-receipts": db.purchaseReceipts.length,
      }}
      recentTitle="Active Purchase Orders"
      recentSubtitle="Supplier delivery tracker"
      recentHref="/buying/purchase-orders"
      recentRows={db.purchaseOrders.slice(0, 5).map((po) => ({
        id: po.id,
        primary: po.supplier,
        secondary: po.id,
        meta: `${po.percentReceived}% received`,
        value: formatCurrency(po.grandTotal),
        status: po.status,
        href: "/buying/purchase-orders",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  4. STOCK & INVENTORY DASHBOARD                                            */
/* -------------------------------------------------------------------------- */
export function StockDashboard() {
  const { db, extended } = useErp();

  const totalVal = db.warehouses.reduce((s, w) => s + w.stockValue, 0);
  const lowItems = db.items.filter((i) => i.status === "Low Stock" || i.status === "Out of Stock");

  const whChart = db.warehouses.map((w) => ({
    name: w.name.split(" - ")[0].split(" ").slice(0, 2).join(" "),
    value: w.stockValue,
  }));

  const itemGroups = (extended.itemGroups ?? []) as Array<Record<string, unknown>>;
  const groupChart = itemGroups
    .filter((g) => Number(g.totalValue ?? 0) > 0)
    .map((g) => ({ name: String(g.name), value: Number(g.totalValue ?? 0) }));

  return (
    <ModuleDashboardTemplate
      moduleId="stock"
      title="Stock & Inventory"
      description="Inventory valuation, warehouse capacity, reorder alerts & ledger movements"
      primaryAction={{ label: "Items Catalog", href: "/stock/items" }}
      kpis={[
        { label: "Total Valuation", value: formatCurrency(totalVal), delta: "7.3%", deltaPositive: true, sublabel: "All storage hubs", icon: <Package className="h-4 w-4" /> },
        { label: "Catalog SKUs", value: db.items.length, sublabel: `${itemGroups.length} item groups`, icon: <Boxes className="h-4 w-4" /> },
        { label: "Reorder Alerts", value: lowItems.length, delta: lowItems.length > 0 ? "Needs action" : "Healthy", deltaPositive: lowItems.length === 0, sublabel: "Low or out of stock", icon: <AlertTriangle className="h-4 w-4" /> },
        { label: "Warehouses", value: db.warehouses.length, sublabel: "US & EU facilities", icon: <Warehouse className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Stock Valuation by Warehouse",
          description: "Current inventory value held at each facility",
          type: "bar",
          data: whChart,
          primaryColor: "#10b981",
          format: "currency",
        },
        {
          title: "Valuation by Item Group",
          description: "Share of inventory value across categories",
          type: "donut",
          data: groupChart,
          format: "currency",
        },
      ]}
      submenuCounts={{
        items: db.items.length,
        "item-groups": itemGroups.length,
        warehouses: db.warehouses.length,
        "stock-ledger": (extended.stockLedger ?? []).length,
        "stock-entries": db.stockEntries.length,
        "delivery-notes": db.deliveryNotes.length,
        reconciliation: (extended.stockReconciliation ?? []).length,
        batches: (extended.batches ?? []).length,
      }}
      recentTitle="Reorder Alerts"
      recentSubtitle="Items near/below threshold"
      recentHref="/stock/items"
      recentRows={(lowItems.length > 0 ? lowItems : db.items).slice(0, 5).map((it) => ({
        id: it.id,
        primary: it.itemName,
        secondary: it.itemCode,
        meta: `${it.qtyInHand} ${it.uom} on hand`,
        value: formatCurrency(it.valuationRate),
        status: it.status,
        href: "/stock/items",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  5. MANUFACTURING DASHBOARD                                                */
/* -------------------------------------------------------------------------- */
export function ManufacturingDashboard() {
  const { db, extended } = useErp();

  const inProcess = db.workOrders.filter((w) => w.status === "In Process").length;
  const produced = db.workOrders.reduce((s, w) => s + w.qtyProduced, 0);
  const workstations = (extended.workstations ?? []) as Array<Record<string, unknown>>;
  const avgUtil =
    workstations.length > 0
      ? Math.round(
          workstations.reduce((s, w) => s + Number(w.utilizationPct ?? 0), 0) /
            workstations.length
        )
      : 0;

  const wsChart = workstations.map((w) => ({
    name: String(w.name).split(" ").slice(0, 2).join(" "),
    value: Number(w.utilizationPct ?? 0),
  }));

  const bomChart = db.boms.map((b) => ({
    name: b.itemCode,
    material: b.rawMaterialCost,
    operating: b.operatingCost,
  }));

  return (
    <ModuleDashboardTemplate
      moduleId="manufacturing"
      title="Manufacturing"
      description="Shop-floor work orders, workstation utilization, BOM costing & production plans"
      primaryAction={{ label: "Work Orders", href: "/manufacturing/work-orders" }}
      kpis={[
        { label: "Active Work Orders", value: inProcess, sublabel: `${db.workOrders.length} total orders`, icon: <Factory className="h-4 w-4" /> },
        { label: "Units Produced", value: produced, delta: "9.4%", deltaPositive: true, sublabel: "Completed qty", icon: <ClipboardCheck className="h-4 w-4" /> },
        { label: "Active BOMs", value: db.boms.length, sublabel: "Production recipes", icon: <Cog className="h-4 w-4" /> },
        { label: "Avg Utilization", value: `${avgUtil}%`, delta: "3.2%", deltaPositive: true, sublabel: `${workstations.length} workstations`, icon: <Wrench className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Workstation Utilization (%)",
          description: "Capacity usage across active machines & lines",
          type: "bar",
          data: wsChart,
          primaryColor: "#6366f1",
          format: "percent",
        },
        {
          title: "BOM Cost Breakdown",
          description: "Raw material cost vs operating cost per recipe",
          type: "stacked-bar",
          data: bomChart,
          primaryKey: "material",
          primaryLabel: "Material Cost",
          primaryColor: "#a833c7",
          secondaryKey: "operating",
          secondaryLabel: "Operating Cost",
          secondaryColor: "#0ea5e9",
          format: "currency",
        },
      ]}
      submenuCounts={{
        bom: db.boms.length,
        "work-orders": db.workOrders.length,
        "job-cards": db.jobCards.length,
        "production-plans": (extended.productionPlans ?? []).length,
        workstations: workstations.length,
        operations: (extended.operations ?? []).length,
      }}
      recentTitle="Shop-Floor Work Orders"
      recentSubtitle="Production progress"
      recentHref="/manufacturing/work-orders"
      recentRows={db.workOrders.slice(0, 5).map((wo) => ({
        id: wo.id,
        primary: wo.productionItem,
        secondary: wo.id,
        meta: `${wo.qtyProduced}/${wo.qtyToManufacture} units`,
        status: wo.status,
        href: "/manufacturing/work-orders",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  6. ASSETS DASHBOARD                                                       */
/* -------------------------------------------------------------------------- */
export function AssetsDashboard() {
  const { db, extended } = useErp();

  const gross = db.assets.reduce((s, a) => s + a.grossPurchaseAmount, 0);
  const net = db.assets.reduce((s, a) => s + a.currentValue, 0);
  const overdue = db.assetMaintenance.filter((m) => m.status === "Overdue").length;

  const assetValChart = db.assets.map((a) => ({
    name: a.assetName.split(" ").slice(0, 2).join(" "),
    gross: a.grossPurchaseAmount,
    book: a.currentValue,
  }));

  const catMap = new Map<string, number>();
  db.assets.forEach((a) => catMap.set(a.category, (catMap.get(a.category) ?? 0) + a.currentValue));
  const catChart = Array.from(catMap.entries()).map(([name, value]) => ({ name, value }));

  return (
    <ModuleDashboardTemplate
      moduleId="assets"
      title="Assets"
      description="Fixed asset portfolio, depreciation schedule, book value & maintenance"
      primaryAction={{ label: "Asset Register", href: "/assets/register" }}
      kpis={[
        { label: "Gross Asset Value", value: formatCurrency(gross), sublabel: `${db.assets.length} fixed assets`, icon: <Boxes className="h-4 w-4" /> },
        { label: "Current Book Value", value: formatCurrency(net), sublabel: "Net after depreciation", icon: <Wrench className="h-4 w-4" /> },
        { label: "Accum. Depreciation", value: formatCurrency(gross - net), icon: <TrendingDown className="h-4 w-4" /> },
        { label: "Overdue Maintenance", value: overdue, deltaPositive: overdue === 0, sublabel: `${db.assetMaintenance.length} scheduled`, icon: <ShieldAlert className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Gross vs Current Book Value",
          description: "Comparison per registered fixed asset",
          type: "bar",
          data: assetValChart,
          primaryKey: "gross",
          primaryLabel: "Gross Value",
          primaryColor: "#94a3b8",
          secondaryKey: "book",
          secondaryLabel: "Book Value",
          secondaryColor: "#a833c7",
          format: "currency",
        },
        {
          title: "Book Value by Category",
          description: "Asset portfolio concentration",
          type: "donut",
          data: catChart,
          format: "currency",
        },
      ]}
      submenuCounts={{
        register: db.assets.length,
        categories: (extended.assetCategories ?? []).length,
        maintenance: db.assetMaintenance.length,
        depreciation: (extended.depreciationLog ?? []).length,
        movements: (extended.assetMovements ?? []).length,
      }}
      recentTitle="Maintenance Queue"
      recentSubtitle="Upcoming & overdue"
      recentHref="/assets/maintenance"
      recentRows={db.assetMaintenance.slice(0, 5).map((m) => ({
        id: m.id,
        primary: m.assetName,
        secondary: m.maintenanceType,
        meta: formatDate(m.dueDate),
        value: formatCurrency(m.estimatedCost),
        status: m.status,
        href: "/assets/maintenance",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  7. HR & PAYROLL DASHBOARD                                                 */
/* -------------------------------------------------------------------------- */
export function HrDashboard() {
  const { db, extended } = useErp();

  const present = db.attendance.filter((a) => a.status === "Present" || a.status === "Work From Home").length;
  const openLeaves = db.leaveApplications.filter((l) => l.status === "Open").length;
  const netPayroll = db.salarySlips.reduce((s, p) => s + p.netPay, 0);

  const departments = (extended.departments ?? []) as Array<Record<string, unknown>>;
  const deptChart = departments.map((d) => ({
    name: String(d.name).split(" ")[0],
    value: Number(d.headcount ?? 0),
  }));

  const attMap = new Map<string, number>();
  db.attendance.forEach((a) => attMap.set(a.status, (attMap.get(a.status) ?? 0) + 1));
  const attChart = Array.from(attMap.entries()).map(([name, value]) => ({ name, value }));

  return (
    <ModuleDashboardTemplate
      moduleId="hr"
      title="HR & Payroll"
      description="Workforce directory, attendance analytics, leave approvals & payroll runs"
      primaryAction={{ label: "Employees", href: "/hr/employees" }}
      kpis={[
        { label: "Total Headcount", value: db.employees.length, sublabel: `${departments.length} departments`, icon: <Users className="h-4 w-4" /> },
        { label: "Present / Remote", value: present, sublabel: `Of ${db.attendance.length} logged today`, icon: <CalendarCheck className="h-4 w-4" /> },
        { label: "Leave Requests", value: openLeaves, deltaPositive: openLeaves === 0, sublabel: "Pending approval", icon: <CalendarClock className="h-4 w-4" /> },
        { label: "Monthly Payroll", value: formatCurrency(netPayroll), sublabel: `${db.salarySlips.length} salary slips`, icon: <Wallet className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Headcount by Department",
          description: "Staff distribution across company units",
          type: "bar",
          data: deptChart,
          primaryColor: "#a833c7",
          format: "number",
        },
        {
          title: "Today's Attendance Status",
          description: "Presence, remote work & leave snapshot",
          type: "donut",
          data: attChart,
          format: "number",
        },
      ]}
      submenuCounts={{
        employees: db.employees.length,
        departments: departments.length,
        designations: (extended.designations ?? []).length,
        attendance: db.attendance.length,
        leaves: db.leaveApplications.length,
        "salary-structures": (extended.salaryStructures ?? []).length,
        "salary-slips": db.salarySlips.length,
        "expense-claims": (extended.expenseClaims ?? []).length,
      }}
      recentTitle="Leave Applications"
      recentSubtitle="Review & approve queue"
      recentHref="/hr/leaves"
      recentRows={db.leaveApplications.slice(0, 5).map((l) => ({
        id: l.id,
        primary: l.employeeName,
        secondary: l.leaveType,
        meta: `${l.totalDays} day(s)`,
        status: l.status,
        href: "/hr/leaves",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  8. PROJECTS DASHBOARD                                                     */
/* -------------------------------------------------------------------------- */
export function ProjectsDashboard() {
  const { db, extended } = useErp();

  const openProj = db.projects.filter((p) => p.status === "Open").length;
  const totalBudget = db.projects.reduce((s, p) => s + p.budget, 0);
  const hours = db.timesheets.reduce((s, t) => s + t.hours, 0);

  const budgetChart = db.projects.map((p) => ({
    name: p.projectName.split(" ").slice(0, 2).join(" "),
    budget: p.budget,
    spent: p.spent,
  }));

  const lanes = ["Open", "Working", "Pending Review", "Completed"];
  const taskChart = lanes.map((lane) => ({
    name: lane,
    value: db.tasks.filter((t) => t.status === lane).length,
  }));

  return (
    <ModuleDashboardTemplate
      moduleId="projects"
      title="Projects"
      description="Portfolio budgets, delivery progress, Kanban task velocity & timesheets"
      primaryAction={{ label: "Task Kanban Board", href: "/projects/tasks" }}
      kpis={[
        { label: "Active Projects", value: openProj, sublabel: `${db.projects.length} total initiatives`, icon: <FolderKanban className="h-4 w-4" /> },
        { label: "Portfolio Budget", value: formatCurrency(totalBudget), icon: <DollarSign className="h-4 w-4" /> },
        { label: "Open Tasks", value: db.tasks.filter((t) => t.status !== "Completed").length, sublabel: `${db.tasks.length} total tasks`, icon: <KanbanSquare className="h-4 w-4" /> },
        { label: "Logged Hours", value: `${hours.toFixed(1)} hrs`, icon: <Clock className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Project Budget vs Actual Spend",
          description: "Financial burn tracking per initiative",
          type: "bar",
          data: budgetChart,
          primaryKey: "budget",
          primaryLabel: "Budget",
          primaryColor: "#cbd5e1",
          secondaryKey: "spent",
          secondaryLabel: "Spent",
          secondaryColor: "#a833c7",
          format: "currency",
        },
        {
          title: "Tasks by Workflow Stage",
          description: "Kanban lane distribution across projects",
          type: "donut",
          data: taskChart,
          format: "number",
        },
      ]}
      submenuCounts={{
        list: db.projects.length,
        tasks: db.tasks.length,
        timesheets: db.timesheets.length,
        milestones: (extended.milestones ?? []).length,
      }}
      recentTitle="Active Projects"
      recentSubtitle="Completion tracker"
      recentHref="/projects/list"
      recentRows={db.projects.slice(0, 5).map((p) => ({
        id: p.id,
        primary: p.projectName,
        secondary: p.projectManager,
        meta: `${p.progress}% complete`,
        value: formatCurrency(p.budget),
        status: p.status,
        href: "/projects/list",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  9. SUPPORT DASHBOARD                                                      */
/* -------------------------------------------------------------------------- */
export function SupportDashboard() {
  const { db, extended } = useErp();

  const open = db.supportIssues.filter((i) => i.status !== "Closed" && i.status !== "Resolved").length;
  const risk = db.supportIssues.filter((i) => i.slaStatus === "At Risk" || i.slaStatus === "Breached").length;
  const resolved = db.supportIssues.filter((i) => i.status === "Resolved" || i.status === "Closed").length;

  const priorities = ["Urgent", "High", "Medium", "Low"];
  const prioChart = priorities.map((p) => ({
    name: p,
    value: db.supportIssues.filter((i) => i.priority === p).length,
  }));

  const slaMap = new Map<string, number>();
  db.supportIssues.forEach((i) => slaMap.set(i.slaStatus, (slaMap.get(i.slaStatus) ?? 0) + 1));
  const slaChart = Array.from(slaMap.entries()).map(([name, value]) => ({ name, value }));

  return (
    <ModuleDashboardTemplate
      moduleId="support"
      title="Support"
      description="Helpdesk ticket queue, SLA compliance, warranties & onsite field visits"
      primaryAction={{ label: "Issues / Tickets", href: "/support/issues" }}
      kpis={[
        { label: "Open Tickets", value: open, sublabel: `${db.supportIssues.length} total logged`, icon: <HeadphonesIcon className="h-4 w-4" /> },
        { label: "SLA At Risk / Breached", value: risk, deltaPositive: risk === 0, icon: <AlertTriangle className="h-4 w-4" /> },
        { label: "Resolved / Closed", value: resolved, delta: "94% CSAT", deltaPositive: true, icon: <CheckCircle2 className="h-4 w-4" /> },
        { label: "Warranty Claims", value: db.warrantyClaims.length, sublabel: `${db.slas.length} SLA policies`, icon: <ShieldCheck className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Tickets by Priority",
          description: "Severity breakdown across all customer issues",
          type: "bar",
          data: prioChart,
          primaryColor: "#f59e0b",
          format: "number",
        },
        {
          title: "SLA Compliance Status",
          description: "Fulfilled, on-track, at-risk & breached tickets",
          type: "donut",
          data: slaChart,
          format: "number",
        },
      ]}
      submenuCounts={{
        issues: db.supportIssues.length,
        slas: db.slas.length,
        "warranty-claims": db.warrantyClaims.length,
        "maintenance-visits": (extended.maintenanceVisits ?? []).length,
      }}
      recentTitle="Active Support Queue"
      recentSubtitle="Latest customer tickets"
      recentHref="/support/issues"
      recentRows={db.supportIssues.slice(0, 5).map((t) => ({
        id: t.id,
        primary: t.subject,
        secondary: t.customer,
        meta: `${t.priority} • ${t.slaStatus}`,
        status: t.status,
        href: "/support/issues",
      }))}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  10. SETUP & SETTINGS DASHBOARD                                            */
/* -------------------------------------------------------------------------- */
export function SetupDashboard() {
  const { db, extended } = useErp();

  const currencies = (extended.currencies ?? []) as Array<Record<string, unknown>>;
  const audit = (extended.auditLog ?? []) as Array<Record<string, string>>;
  const roles = (extended.rolePermissions ?? []) as Array<Record<string, string>>;

  const enabledCur = currencies.filter((c) => c.status === "Enabled").length;
  const auditStatus = ["Success", "Blocked"].map((st) => ({
    name: st,
    value: audit.filter((a) => a.status === st).length,
    color: st === "Success" ? "#10b981" : "#ef4444",
  }));

  const roleChart = roles.map((r) => ({
    name: r.role.split(" ")[0],
    value: ["read", "write", "create", "submit", "delete"].filter((p) => r[p] === "Yes").length,
  }));

  return (
    <ModuleDashboardTemplate
      moduleId="setup"
      title="Setup & Settings"
      description="System configuration, access control, multi-currency, backend connector & audit"
      primaryAction={{ label: "Backend Connector", href: "/setup/integrations" }}
      kpis={[
        { label: "Workspace Users", value: db.users.length, sublabel: `${roles.length} configured roles`, icon: <Users className="h-4 w-4" /> },
        { label: "Enabled Currencies", value: enabledCur, sublabel: `Default: ${db.company.defaultCurrency}`, icon: <DollarSign className="h-4 w-4" /> },
        { label: "Fiscal Years", value: (extended.fiscalYears ?? []).length, sublabel: `Active: ${db.company.fiscalYearStart.slice(0, 4)}`, icon: <CheckSquare className="h-4 w-4" /> },
        { label: "Audit Events", value: audit.length, sublabel: db.frappeConfig.useMock ? "Sandbox Mode" : "Live Cloud", icon: <ShieldCheck className="h-4 w-4" /> },
      ]}
      charts={[
        {
          title: "Role Permission Scope",
          description: "Number of granted actions (out of 5) per role",
          type: "bar",
          data: roleChart,
          primaryColor: "#a833c7",
          format: "number",
        },
        {
          title: "Security Audit Results",
          description: "Successful vs blocked system actions",
          type: "donut",
          data: auditStatus,
          format: "number",
        },
      ]}
      submenuCounts={{
        company: 1,
        users: db.users.length,
        roles: roles.length,
        integrations: 1,
        "fiscal-years": (extended.fiscalYears ?? []).length,
        currencies: currencies.length,
        "email-accounts": (extended.emailAccounts ?? []).length,
        "audit-log": audit.length,
      }}
      recentTitle="Recent Audit Log"
      recentSubtitle="Security & workflow events"
      recentHref="/setup/audit-log"
      recentRows={audit.slice(0, 5).map((ev) => ({
        id: ev.id,
        primary: ev.action,
        secondary: ev.user,
        meta: ev.timestamp,
        status: ev.status,
        href: "/setup/audit-log",
      }))}
    />
  );
}
