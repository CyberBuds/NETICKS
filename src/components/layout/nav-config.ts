import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  Factory,
  FolderKanban,
  HeadphonesIcon,
  Landmark,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";

export interface NavChild {
  label: string;
  href: string;
  description: string;
  module: string;
  slug: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
  group: "Core" | "Operations" | "People & Service" | "System";
  children: NavChild[];
}

export const ERP_NAV_ITEMS: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Executive KPIs, analytics, and operational alerts",
    group: "Core",
    children: [
      { label: "Executive Overview", href: "/dashboard", description: "KPIs, revenue charts & quick workspace launcher", module: "dashboard", slug: "overview" },
      { label: "Financial Analytics", href: "/dashboard/analytics", description: "Profitability trends, margin breakdown & forecasts", module: "dashboard", slug: "analytics" },
      { label: "Alerts & Activity", href: "/dashboard/activity", description: "Overdue items, low stock & cross-module approvals", module: "dashboard", slug: "activity" },
    ],
  },
  {
    id: "accounting",
    label: "Accounting",
    href: "/accounting",
    icon: Landmark,
    description: "General Ledger, Chart of Accounts, Invoices & Financial Reports",
    group: "Core",
    children: [
      { label: "Chart of Accounts", href: "/accounting/chart-of-accounts", description: "Hierarchical asset, liability, income & expense accounts", module: "accounting", slug: "chart-of-accounts" },
      { label: "Sales Invoices", href: "/accounting/sales-invoices", description: "Customer billing, receivables & payment tracking", module: "accounting", slug: "sales-invoices" },
      { label: "Purchase Invoices", href: "/accounting/purchase-invoices", description: "Supplier bills, payables & due-date control", module: "accounting", slug: "purchase-invoices" },
      { label: "Journal Entries", href: "/accounting/journal-entries", description: "Manual ledger postings, accruals & contra entries", module: "accounting", slug: "journal-entries" },
      { label: "Payment Entries", href: "/accounting/payment-entries", description: "Incoming receipts, vendor payouts & transfers", module: "accounting", slug: "payment-entries" },
      { label: "General Ledger", href: "/accounting/general-ledger", description: "Complete chronological debit/credit transaction ledger", module: "accounting", slug: "general-ledger" },
      { label: "Tax Templates", href: "/accounting/taxes", description: "Sales & purchase tax rates, GST/VAT templates", module: "accounting", slug: "taxes" },
      { label: "Cost Centers", href: "/accounting/cost-centers", description: "Departmental budget tracking & cost allocation", module: "accounting", slug: "cost-centers" },
      { label: "Financial Reports", href: "/accounting/reports", description: "Profit & Loss, Balance Sheet & Cash Flow summary", module: "accounting", slug: "reports" },
    ],
  },
  {
    id: "selling",
    label: "Selling & CRM",
    href: "/selling",
    icon: TrendingUp,
    description: "Leads, Opportunities, Customers, Quotations & Sales Orders",
    group: "Core",
    children: [
      { label: "Leads", href: "/selling/leads", description: "Inbound prospects, sources & lead qualification", module: "selling", slug: "leads" },
      { label: "Opportunities", href: "/selling/opportunities", description: "Active deals, expected closing & win probability", module: "selling", slug: "opportunities" },
      { label: "Customers", href: "/selling/customers", description: "Customer master, credit limits & lifetime value", module: "selling", slug: "customers" },
      { label: "Quotations", href: "/selling/quotations", description: "Sales proposals & one-click conversion to orders", module: "selling", slug: "quotations" },
      { label: "Sales Orders", href: "/selling/sales-orders", description: "Confirmed orders with delivery & billing progress", module: "selling", slug: "sales-orders" },
      { label: "Pricing Rules", href: "/selling/pricing-rules", description: "Volume discounts, promotional rates & margin rules", module: "selling", slug: "pricing-rules" },
      { label: "Territories", href: "/selling/territories", description: "Regional sales territories, managers & targets", module: "selling", slug: "territories" },
      { label: "Sales Reports", href: "/selling/reports", description: "Pipeline analytics, territory attainment & revenue summary", module: "selling", slug: "reports" },
    ],
  },
  {
    id: "buying",
    label: "Buying",
    href: "/buying",
    icon: ShoppingBag,
    description: "Suppliers, Material Requests, RFQs & Purchase Orders",
    group: "Operations",
    children: [
      { label: "Suppliers", href: "/buying/suppliers", description: "Vendor directory, ratings & payable balances", module: "buying", slug: "suppliers" },
      { label: "Material Requests", href: "/buying/material-requests", description: "Internal procurement, transfer & production indents", module: "buying", slug: "material-requests" },
      { label: "Request for Quotation", href: "/buying/rfq", description: "Send bid requests to qualified vendors", module: "buying", slug: "rfq" },
      { label: "Supplier Quotations", href: "/buying/supplier-quotations", description: "Compare vendor pricing & lead-time bids", module: "buying", slug: "supplier-quotations" },
      { label: "Purchase Orders", href: "/buying/purchase-orders", description: "Approved vendor POs & receiving progress", module: "buying", slug: "purchase-orders" },
      { label: "Purchase Receipts", href: "/buying/purchase-receipts", description: "Goods received notes (GRN) against open POs", module: "buying", slug: "purchase-receipts" },
      { label: "Buying Reports", href: "/buying/reports", description: "Spend analysis, supplier scores & PO fulfillment report", module: "buying", slug: "reports" },
    ],
  },
  {
    id: "stock",
    label: "Stock & Inventory",
    href: "/stock",
    icon: Package,
    description: "Items, Warehouses, Stock Ledger & Delivery Notes",
    group: "Operations",
    children: [
      { label: "Items", href: "/stock/items", description: "Master catalog, SKU codes, stock & reorder levels", module: "stock", slug: "items" },
      { label: "Item Groups", href: "/stock/item-groups", description: "Product categories, defaults & valuation groups", module: "stock", slug: "item-groups" },
      { label: "Warehouses", href: "/stock/warehouses", description: "Storage locations, capacity utilization & valuation", module: "stock", slug: "warehouses" },
      { label: "Stock Ledger", href: "/stock/stock-ledger", description: "Per-transaction inventory balance audit log", module: "stock", slug: "stock-ledger" },
      { label: "Stock Entries", href: "/stock/stock-entries", description: "Receipts, issues, transfers & manufacturing entries", module: "stock", slug: "stock-entries" },
      { label: "Delivery Notes", href: "/stock/delivery-notes", description: "Outbound shipments, tracking & customer fulfillment", module: "stock", slug: "delivery-notes" },
      { label: "Stock Reconciliation", href: "/stock/reconciliation", description: "Cycle-count adjustments & opening balances", module: "stock", slug: "reconciliation" },
      { label: "Batches & Serials", href: "/stock/batches", description: "Lot traceability, expiry dates & serial tracking", module: "stock", slug: "batches" },
      { label: "Stock Reports", href: "/stock/reports", description: "Inventory valuation, aging & reorder alerts report", module: "stock", slug: "reports" },
    ],
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    href: "/manufacturing",
    icon: Factory,
    description: "Bill of Materials, Work Orders, Job Cards & Production Plans",
    group: "Operations",
    children: [
      { label: "Bill of Materials", href: "/manufacturing/bom", description: "Multi-level recipes, material & operating costs", module: "manufacturing", slug: "bom" },
      { label: "Work Orders", href: "/manufacturing/work-orders", description: "Shop-floor manufacturing orders & completion tracking", module: "manufacturing", slug: "work-orders" },
      { label: "Job Cards", href: "/manufacturing/job-cards", description: "Operation-level execution logs & operators", module: "manufacturing", slug: "job-cards" },
      { label: "Production Plans", href: "/manufacturing/production-plans", description: "Schedule production runs from sales orders", module: "manufacturing", slug: "production-plans" },
      { label: "Workstations", href: "/manufacturing/workstations", description: "Machines, hourly cost rates & capacity status", module: "manufacturing", slug: "workstations" },
      { label: "Operations", href: "/manufacturing/operations", description: "Standard routing steps & cycle times", module: "manufacturing", slug: "operations" },
      { label: "Production Reports", href: "/manufacturing/reports", description: "BOM costing, output efficiency & utilization report", module: "manufacturing", slug: "reports" },
    ],
  },
  {
    id: "assets",
    label: "Assets",
    href: "/assets",
    icon: Boxes,
    description: "Fixed Asset Register, Depreciation & Maintenance",
    group: "Operations",
    children: [
      { label: "Asset Register", href: "/assets/register", description: "Company fixed assets, locations & book values", module: "assets", slug: "register" },
      { label: "Asset Categories", href: "/assets/categories", description: "Depreciation rules & accounting defaults by class", module: "assets", slug: "categories" },
      { label: "Maintenance Schedule", href: "/assets/maintenance", description: "Preventive, calibration & repair work items", module: "assets", slug: "maintenance" },
      { label: "Depreciation Log", href: "/assets/depreciation", description: "Posted & scheduled periodic asset write-downs", module: "assets", slug: "depreciation" },
      { label: "Asset Movements", href: "/assets/movements", description: "Transfers, custodian handovers & issues", module: "assets", slug: "movements" },
      { label: "Asset Reports", href: "/assets/reports", description: "Net book value, depreciation & maintenance report", module: "assets", slug: "reports" },
    ],
  },
  {
    id: "hr",
    label: "HR & Payroll",
    href: "/hr",
    icon: Users,
    description: "Employees, Attendance, Leaves, Payroll & Expense Claims",
    group: "People & Service",
    children: [
      { label: "Employees", href: "/hr/employees", description: "Staff directory, roles, joining dates & compensation", module: "hr", slug: "employees" },
      { label: "Departments", href: "/hr/departments", description: "Org units, department heads & headcount", module: "hr", slug: "departments" },
      { label: "Designations", href: "/hr/designations", description: "Job titles, bands & standard salary ranges", module: "hr", slug: "designations" },
      { label: "Attendance", href: "/hr/attendance", description: "Daily check-in/out logs & remote attendance", module: "hr", slug: "attendance" },
      { label: "Leave Applications", href: "/hr/leaves", description: "Time-off requests with manager approve/reject", module: "hr", slug: "leaves" },
      { label: "Salary Structures", href: "/hr/salary-structures", description: "Payroll components, allowances & tax slabs", module: "hr", slug: "salary-structures" },
      { label: "Salary Slips", href: "/hr/salary-slips", description: "Monthly payslips with printable breakdown", module: "hr", slug: "salary-slips" },
      { label: "Expense Claims", href: "/hr/expense-claims", description: "Employee reimbursements & approval status", module: "hr", slug: "expense-claims" },
      { label: "HR Reports", href: "/hr/reports", description: "Payroll summary, attendance rate & leave analytics", module: "hr", slug: "reports" },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    icon: FolderKanban,
    description: "Projects, Task Kanban Board, Timesheets & Milestones",
    group: "People & Service",
    children: [
      { label: "Project List", href: "/projects/list", description: "Active initiatives, budgets & completion progress", module: "projects", slug: "list" },
      { label: "Tasks (Kanban)", href: "/projects/tasks", description: "Lane board & list view for task execution", module: "projects", slug: "tasks" },
      { label: "Timesheets", href: "/projects/timesheets", description: "Employee billable & non-billable hour logs", module: "projects", slug: "timesheets" },
      { label: "Milestones", href: "/projects/milestones", description: "Key delivery gates, owners & target dates", module: "projects", slug: "milestones" },
      { label: "Project Reports", href: "/projects/reports", description: "Budget burn, billable hours & milestone tracking", module: "projects", slug: "reports" },
    ],
  },
  {
    id: "support",
    label: "Support",
    href: "/support",
    icon: HeadphonesIcon,
    description: "Helpdesk Tickets, SLAs, Warranties & Field Visits",
    group: "People & Service",
    children: [
      { label: "Issues / Tickets", href: "/support/issues", description: "Customer support queue & SLA status tracking", module: "support", slug: "issues" },
      { label: "SLA Policies", href: "/support/slas", description: "Response & resolution targets by priority", module: "support", slug: "slas" },
      { label: "Warranty Claims", href: "/support/warranty-claims", description: "Serial-tracked RMA & warranty coverage claims", module: "support", slug: "warranty-claims" },
      { label: "Maintenance Visits", href: "/support/maintenance-visits", description: "Scheduled onsite service & technician logs", module: "support", slug: "maintenance-visits" },
      { label: "Support Reports", href: "/support/reports", description: "SLA compliance, priority trends & ticket resolution", module: "support", slug: "reports" },
    ],
  },
  {
    id: "setup",
    label: "Setup & Settings",
    href: "/setup",
    icon: Settings,
    description: "Company Profile, Users, Roles, Backend API & Audit Log",
    group: "System",
    children: [
      { label: "Company Profile", href: "/setup/company", description: "Legal entity details, currency & tax ID", module: "setup", slug: "company" },
      { label: "Users", href: "/setup/users", description: "Account directory & demo role impersonation", module: "setup", slug: "users" },
      { label: "Role Permissions", href: "/setup/roles", description: "Access control matrix per module & role", module: "setup", slug: "roles" },
      { label: "Backend Connector", href: "/setup/integrations", description: "API URL, Session Cookie & API Key/Secret config", module: "setup", slug: "integrations" },
      { label: "Fiscal Years", href: "/setup/fiscal-years", description: "Accounting periods & year-end close controls", module: "setup", slug: "fiscal-years" },
      { label: "Currencies", href: "/setup/currencies", description: "Multi-currency exchange rates & symbols", module: "setup", slug: "currencies" },
      { label: "Email Accounts", href: "/setup/email-accounts", description: "SMTP/IMAP notification & auto-reply settings", module: "setup", slug: "email-accounts" },
      { label: "Audit Log", href: "/setup/audit-log", description: "Security, login & document submission trail", module: "setup", slug: "audit-log" },
      { label: "System Reports", href: "/setup/reports", description: "Security audit summary, users & role coverage", module: "setup", slug: "reports" },
    ],
  },
];

export const NAV_GROUPS: Array<NavItem["group"]> = [
  "Core",
  "Operations",
  "People & Service",
  "System",
];

export function findNavMatch(pathname: string): {
  module?: NavItem;
  child?: NavChild;
} {
  for (const mod of ERP_NAV_ITEMS) {
    const exactChild = mod.children.find((c) => c.href === pathname);
    if (exactChild) return { module: mod, child: exactChild };
    if (pathname === mod.href) return { module: mod };
    if (pathname.startsWith(`${mod.href}/`)) {
      return { module: mod };
    }
  }
  return {};
}
