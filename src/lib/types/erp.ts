export type DocStatus = "Draft" | "Submitted" | "Cancelled";

export type AuthMode = "session" | "api_key";

export interface ErpUser {
  id: string;
  email: string;
  fullName: string;
  role: "System Manager" | "Accounts Manager" | "Sales Manager" | "Purchase Manager" | "HR Manager" | "Stock User";
  department: string;
  status: "Active" | "Disabled";
  lastActive: string;
  authMode?: AuthMode;
}

export interface CompanyConfig {
  name: string;
  abbr: string;
  defaultCurrency: string;
  country: string;
  domain: string;
  taxId: string;
  fiscalYearStart: string;
  fiscalYearEnd: string;
  email: string;
  phone: string;
  address: string;
}

export interface FrappeConnectionConfig {
  useMock: boolean;
  siteUrl: string;
  authMode: AuthMode;
  apiKey: string;
  apiSecret: string;
  lastTested?: string;
  lastStatus?: "connected" | "mock" | "error";
}

// 1. Accounting
export interface Account {
  id: string;
  name: string;
  accountNumber: string;
  rootType: "Asset" | "Liability" | "Equity" | "Income" | "Expense";
  parentAccount: string;
  balance: number;
  currency: string;
  isGroup: boolean;
}

export interface SalesInvoice {
  id: string;
  customer: string;
  postingDate: string;
  dueDate: string;
  grandTotal: number;
  outstandingAmount: number;
  status: "Draft" | "Unpaid" | "Paid" | "Overdue" | "Cancelled";
  docstatus: DocStatus;
  itemsCount: number;
  notes?: string;
}

export interface PurchaseInvoice {
  id: string;
  supplier: string;
  billNo: string;
  postingDate: string;
  dueDate: string;
  grandTotal: number;
  outstandingAmount: number;
  status: "Draft" | "Unpaid" | "Paid" | "Overdue" | "Cancelled";
  docstatus: DocStatus;
}

export interface JournalEntry {
  id: string;
  voucherType: "Journal Entry" | "Bank Entry" | "Cash Entry" | "Contra Entry";
  postingDate: string;
  debitAccount: string;
  creditAccount: string;
  totalAmount: number;
  reference: string;
  docstatus: DocStatus;
}

export interface PaymentEntry {
  id: string;
  paymentType: "Receive" | "Pay" | "Internal Transfer";
  partyType: "Customer" | "Supplier" | "Employee";
  party: string;
  postingDate: string;
  paidAmount: number;
  modeOfPayment: "Wire Transfer" | "Credit Card" | "ACH" | "Cash" | "Check";
  referenceNo: string;
  docstatus: DocStatus;
}

// 2. Selling & CRM
export interface Lead {
  id: string;
  leadName: string;
  companyName: string;
  email: string;
  source: "Website" | "Referral" | "Cold Call" | "Trade Show" | "LinkedIn";
  status: "Lead" | "Open" | "Replied" | "Opportunity" | "Converted" | "Do Not Contact";
  estimatedValue: number;
  owner: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  customerGroup: "Enterprise" | "Mid-Market" | "SMB" | "Government";
  territory: string;
  email: string;
  phone: string;
  creditLimit: number;
  outstanding: number;
  lifetimeValue: number;
  status: "Active" | "On Hold";
}

export interface Quotation {
  id: string;
  customer: string;
  transactionDate: string;
  validTill: string;
  grandTotal: number;
  status: "Draft" | "Open" | "Ordered" | "Lost" | "Expired" | "Cancelled";
  docstatus: DocStatus;
  itemsSummary: string;
}

export interface SalesOrder {
  id: string;
  customer: string;
  transactionDate: string;
  deliveryDate: string;
  grandTotal: number;
  percentDelivered: number;
  percentBilled: number;
  status: "Draft" | "To Deliver and Bill" | "To Bill" | "To Deliver" | "Completed" | "Cancelled";
  docstatus: DocStatus;
  itemsCount: number;
}

// 3. Buying
export interface Supplier {
  id: string;
  name: string;
  supplierGroup: "Raw Material" | "Hardware" | "Logistics" | "Services" | "Distributor";
  country: string;
  email: string;
  rating: number;
  outstanding: number;
  status: "Active" | "Blocked";
}

export interface MaterialRequest {
  id: string;
  requestType: "Purchase" | "Material Transfer" | "Material Issue" | "Manufacture";
  requiredBy: string;
  itemSummary: string;
  qty: number;
  warehouse: string;
  status: "Draft" | "Pending" | "Ordered" | "Issued" | "Cancelled";
  docstatus: DocStatus;
}

export interface PurchaseOrder {
  id: string;
  supplier: string;
  transactionDate: string;
  scheduleDate: string;
  grandTotal: number;
  percentReceived: number;
  status: "Draft" | "To Receive and Bill" | "To Bill" | "Completed" | "Cancelled";
  docstatus: DocStatus;
  itemsCount: number;
}

export interface PurchaseReceipt {
  id: string;
  supplier: string;
  purchaseOrder: string;
  postingDate: string;
  warehouse: string;
  totalQty: number;
  grandTotal: number;
  status: "Draft" | "Completed" | "To Bill" | "Cancelled";
  docstatus: DocStatus;
}

// 4. Stock & Inventory
export interface Item {
  id: string;
  itemCode: string;
  itemName: string;
  itemGroup: "Products" | "Raw Material" | "Sub Assemblies" | "Consumables" | "Services";
  uom: string;
  standardRate: number;
  valuationRate: number;
  qtyInHand: number;
  reorderLevel: number;
  warehouse: string;
  status: "Active" | "Low Stock" | "Out of Stock" | "Disabled";
}

export interface Warehouse {
  id: string;
  name: string;
  warehouseType: "Stores" | "Work In Progress" | "Finished Goods" | "Transit";
  city: string;
  capacityPct: number;
  stockValue: number;
  itemCount: number;
}

export interface StockEntry {
  id: string;
  purpose: "Material Receipt" | "Material Issue" | "Material Transfer" | "Manufacture";
  postingDate: string;
  fromWarehouse: string;
  toWarehouse: string;
  itemName: string;
  qty: number;
  totalAmount: number;
  docstatus: DocStatus;
}

export interface DeliveryNote {
  id: string;
  customer: string;
  postingDate: string;
  warehouse: string;
  totalQty: number;
  grandTotal: number;
  trackingNo: string;
  status: "Draft" | "To Bill" | "Completed" | "Cancelled";
  docstatus: DocStatus;
}

// 5. HR & Payroll
export interface Employee {
  id: string;
  fullName: string;
  designation: string;
  department: string;
  email: string;
  dateOfJoining: string;
  salary: number;
  employmentType: "Full-time" | "Part-time" | "Contract";
  status: "Active" | "On Leave" | "Inactive";
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  status: "Present" | "Absent" | "Half Day" | "Work From Home" | "On Leave";
  checkIn: string;
  checkOut: string;
}

export interface LeaveApplication {
  id: string;
  employeeName: string;
  department: string;
  leaveType: "Annual Leave" | "Sick Leave" | "Casual Leave" | "Parental Leave";
  fromDate: string;
  toDate: string;
  totalDays: number;
  reason: string;
  status: "Open" | "Approved" | "Rejected";
}

export interface SalarySlip {
  id: string;
  employeeName: string;
  department: string;
  period: string;
  grossPay: number;
  deductions: number;
  netPay: number;
  status: "Draft" | "Submitted" | "Paid";
  docstatus: DocStatus;
}

// 6. Projects
export interface Project {
  id: string;
  projectName: string;
  customer: string;
  projectManager: string;
  status: "Open" | "Completed" | "On Hold" | "Cancelled";
  priority: "High" | "Medium" | "Low";
  progress: number;
  budget: number;
  spent: number;
  expectedEndDate: string;
}

export interface Task {
  id: string;
  subject: string;
  project: string;
  assignee: string;
  priority: "Urgent" | "High" | "Medium" | "Low";
  status: "Open" | "Working" | "Pending Review" | "Completed";
  dueDate: string;
  hoursEst: number;
}

export interface Timesheet {
  id: string;
  employeeName: string;
  project: string;
  activityType: string;
  date: string;
  hours: number;
  billable: boolean;
  status: "Draft" | "Submitted" | "Billed";
  docstatus: DocStatus;
}

// 7. Manufacturing
export interface BOM {
  id: string;
  itemCode: string;
  itemName: string;
  quantity: number;
  rawMaterialCost: number;
  operatingCost: number;
  totalCost: number;
  isDefault: boolean;
  isActive: boolean;
  componentsCount: number;
}

export interface WorkOrder {
  id: string;
  productionItem: string;
  bomNo: string;
  qtyToManufacture: number;
  qtyProduced: number;
  warehouse: string;
  plannedStart: string;
  status: "Draft" | "Not Started" | "In Process" | "Completed" | "Stopped";
  docstatus: DocStatus;
}

export interface JobCard {
  id: string;
  workOrder: string;
  operation: string;
  workstation: string;
  employee: string;
  timeRequiredHrs: number;
  completedQty: number;
  status: "Open" | "Work In Progress" | "Completed" | "On Hold";
}

// 8. Assets
export interface Asset {
  id: string;
  assetName: string;
  category: "Machinery" | "IT Equipment" | "Vehicles" | "Furniture" | "Buildings";
  location: string;
  purchaseDate: string;
  grossPurchaseAmount: number;
  currentValue: number;
  depreciationMethod: "Straight Line" | "Double Declining Balance";
  status: "Submitted" | "In Maintenance" | "Partially Depreciated" | "Fully Depreciated" | "Scrapped";
  custodian: string;
}

export interface AssetMaintenance {
  id: string;
  assetName: string;
  maintenanceType: "Preventive" | "Calibration" | "Repair";
  dueDate: string;
  assignedTo: string;
  estimatedCost: number;
  status: "Planned" | "In Progress" | "Completed" | "Overdue";
}

// 9. Support
export interface SupportIssue {
  id: string;
  subject: string;
  customer: string;
  priority: "Urgent" | "High" | "Medium" | "Low";
  issueType: "Bug" | "Billing" | "Logistics" | "Feature Request" | "Technical";
  assignedTo: string;
  raisedOn: string;
  slaStatus: "On Track" | "At Risk" | "Breached" | "Fulfilled";
  status: "Open" | "Replied" | "On Hold" | "Resolved" | "Closed";
}

export interface SLA {
  id: string;
  name: string;
  priority: "Urgent" | "High" | "Medium" | "Low";
  responseTimeHrs: number;
  resolutionTimeHrs: number;
  supportWindow: string;
  isDefault: boolean;
  enabled: boolean;
}

export interface WarrantyClaim {
  id: string;
  customer: string;
  itemName: string;
  serialNo: string;
  claimDate: string;
  warrantyStatus: "Under Warranty" | "Expired" | "Extended";
  status: "Open" | "Work In Progress" | "Closed";
}

export interface ErpDatabase {
  company: CompanyConfig;
  users: ErpUser[];
  frappeConfig: FrappeConnectionConfig;
  // Accounting
  accounts: Account[];
  salesInvoices: SalesInvoice[];
  purchaseInvoices: PurchaseInvoice[];
  journalEntries: JournalEntry[];
  paymentEntries: PaymentEntry[];
  // Selling
  leads: Lead[];
  customers: Customer[];
  quotations: Quotation[];
  salesOrders: SalesOrder[];
  // Buying
  suppliers: Supplier[];
  materialRequests: MaterialRequest[];
  purchaseOrders: PurchaseOrder[];
  purchaseReceipts: PurchaseReceipt[];
  // Stock
  items: Item[];
  warehouses: Warehouse[];
  stockEntries: StockEntry[];
  deliveryNotes: DeliveryNote[];
  // HR
  employees: Employee[];
  attendance: AttendanceRecord[];
  leaveApplications: LeaveApplication[];
  salarySlips: SalarySlip[];
  // Projects
  projects: Project[];
  tasks: Task[];
  timesheets: Timesheet[];
  // Manufacturing
  boms: BOM[];
  workOrders: WorkOrder[];
  jobCards: JobCard[];
  // Assets
  assets: Asset[];
  assetMaintenance: AssetMaintenance[];
  // Support
  supportIssues: SupportIssue[];
  slas: SLA[];
  warrantyClaims: WarrantyClaim[];
}
