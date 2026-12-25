import type {
  Account,
  CompanyConfig,
  Customer,
  DeliveryNote,
  ErpUser,
  FrappeConnectionConfig,
  Item,
  JournalEntry,
  Lead,
  MaterialRequest,
  PaymentEntry,
  PurchaseInvoice,
  PurchaseOrder,
  PurchaseReceipt,
  Quotation,
  SalesInvoice,
  SalesOrder,
  StockEntry,
  Supplier,
  Warehouse,
} from "@/lib/types/erp";

export const initialCompany: CompanyConfig = {
  name: "NETICKS (Citrine Technologies)",
  abbr: "NTK",
  defaultCurrency: "USD",
  country: "United States",
  domain: "Technology & Manufacturing",
  taxId: "US-94-3829104",
  fiscalYearStart: "2026-01-01",
  fiscalYearEnd: "2026-12-31",
  email: "finance@neticks.in",
  phone: "+1 (415) 555-0194",
  address: "1450 Innovation Pkwy, Suite 300, Austin, TX 78701",
};

export const initialFrappeConfig: FrappeConnectionConfig = {
  useMock: true,
  siteUrl: "https://app.neticks.in",
  authMode: "session",
  apiKey: "",
  apiSecret: "",
  lastTested: "2026-12-23T14:20:00Z",
  lastStatus: "mock",
};

export const initialUsers: ErpUser[] = [
  {
    id: "USR-0001",
    email: "admin@neticks.in",
    fullName: "Elena Vance",
    role: "System Manager",
    department: "Executive",
    status: "Active",
    lastActive: "2026-12-23",
  },
  {
    id: "USR-0002",
    email: "marcus.chen@neticks.in",
    fullName: "Marcus Chen",
    role: "Accounts Manager",
    department: "Finance",
    status: "Active",
    lastActive: "2026-12-23",
  },
  {
    id: "USR-0003",
    email: "priya.nair@neticks.in",
    fullName: "Priya Nair",
    role: "Sales Manager",
    department: "Sales & CRM",
    status: "Active",
    lastActive: "2026-12-22",
  },
  {
    id: "USR-0004",
    email: "david.okafor@neticks.in",
    fullName: "David Okafor",
    role: "Purchase Manager",
    department: "Procurement",
    status: "Active",
    lastActive: "2026-12-22",
  },
  {
    id: "USR-0005",
    email: "sarah.lindqvist@neticks.in",
    fullName: "Sarah Lindqvist",
    role: "HR Manager",
    department: "Human Resources",
    status: "Active",
    lastActive: "2026-12-21",
  },
  {
    id: "USR-0006",
    email: "jorge.morales@neticks.in",
    fullName: "Jorge Morales",
    role: "Stock User",
    department: "Warehouse Ops",
    status: "Active",
    lastActive: "2026-12-20",
  },
];

export const initialAccounts: Account[] = [
  { id: "ACC-1000", name: "Application of Funds (Assets)", accountNumber: "1000", rootType: "Asset", parentAccount: "Root", balance: 4820400, currency: "USD", isGroup: true },
  { id: "ACC-1110", name: "Cash & Bank Operating - NTK", accountNumber: "1110", rootType: "Asset", parentAccount: "Application of Funds (Assets)", balance: 1482500, currency: "USD", isGroup: false },
  { id: "ACC-1210", name: "Accounts Receivable - NTK", accountNumber: "1210", rootType: "Asset", parentAccount: "Application of Funds (Assets)", balance: 648900, currency: "USD", isGroup: false },
  { id: "ACC-1410", name: "Stock In Hand - NTK", accountNumber: "1410", rootType: "Asset", parentAccount: "Application of Funds (Assets)", balance: 1129000, currency: "USD", isGroup: false },
  { id: "ACC-1610", name: "Plant & Machinery - NTK", accountNumber: "1610", rootType: "Asset", parentAccount: "Application of Funds (Assets)", balance: 1560000, currency: "USD", isGroup: false },
  { id: "ACC-2000", name: "Source of Funds (Liabilities)", accountNumber: "2000", rootType: "Liability", parentAccount: "Root", balance: 1320600, currency: "USD", isGroup: true },
  { id: "ACC-2110", name: "Accounts Payable - NTK", accountNumber: "2110", rootType: "Liability", parentAccount: "Source of Funds (Liabilities)", balance: 412800, currency: "USD", isGroup: false },
  { id: "ACC-2210", name: "Duties & Taxes Payable - NTK", accountNumber: "2210", rootType: "Liability", parentAccount: "Source of Funds (Liabilities)", balance: 87800, currency: "USD", isGroup: false },
  { id: "ACC-2410", name: "Long-Term Equipment Loan - NTK", accountNumber: "2410", rootType: "Liability", parentAccount: "Source of Funds (Liabilities)", balance: 820000, currency: "USD", isGroup: false },
  { id: "ACC-3000", name: "Shareholders Equity - NTK", accountNumber: "3000", rootType: "Equity", parentAccount: "Root", balance: 3499800, currency: "USD", isGroup: false },
  { id: "ACC-4110", name: "Product Sales Revenue - NTK", accountNumber: "4110", rootType: "Income", parentAccount: "Root", balance: 6240000, currency: "USD", isGroup: false },
  { id: "ACC-4120", name: "Service & Maintenance Income - NTK", accountNumber: "4120", rootType: "Income", parentAccount: "Root", balance: 485000, currency: "USD", isGroup: false },
  { id: "ACC-5110", name: "Cost of Goods Sold - NTK", accountNumber: "5110", rootType: "Expense", parentAccount: "Root", balance: 3190000, currency: "USD", isGroup: false },
  { id: "ACC-5210", name: "Salaries & Payroll Expense - NTK", accountNumber: "5210", rootType: "Expense", parentAccount: "Root", balance: 1412000, currency: "USD", isGroup: false },
  { id: "ACC-5310", name: "Freight & Logistics Expense - NTK", accountNumber: "5310", rootType: "Expense", parentAccount: "Root", balance: 214500, currency: "USD", isGroup: false },
];

export const initialSalesInvoices: SalesInvoice[] = [
  { id: "SINV-2026-0142", customer: "Meridian Robotics Corp", postingDate: "2026-12-18", dueDate: "2027-01-17", grandTotal: 148500, outstandingAmount: 148500, status: "Unpaid", docstatus: "Submitted", itemsCount: 6, notes: "Net 30 terms per MSA-2026" },
  { id: "SINV-2026-0141", customer: "Northstar Aerospace", postingDate: "2026-12-14", dueDate: "2027-01-13", grandTotal: 264000, outstandingAmount: 0, status: "Paid", docstatus: "Submitted", itemsCount: 12 },
  { id: "SINV-2026-0140", customer: "Helios Energy Grid", postingDate: "2026-11-02", dueDate: "2026-12-02", grandTotal: 92400, outstandingAmount: 92400, status: "Overdue", docstatus: "Submitted", itemsCount: 4, notes: "Follow-up reminder sent Dec 15" },
  { id: "SINV-2026-0139", customer: "Vanguard MedTech", postingDate: "2026-12-10", dueDate: "2027-01-09", grandTotal: 73200, outstandingAmount: 0, status: "Paid", docstatus: "Submitted", itemsCount: 3 },
  { id: "SINV-2026-0138", customer: "Cascade Industrial Group", postingDate: "2026-12-20", dueDate: "2027-01-19", grandTotal: 54800, outstandingAmount: 54800, status: "Draft", docstatus: "Draft", itemsCount: 5 },
  { id: "SINV-2026-0137", customer: "Kestrel Logistics Ltd", postingDate: "2026-10-28", dueDate: "2026-11-27", grandTotal: 41600, outstandingAmount: 41600, status: "Overdue", docstatus: "Submitted", itemsCount: 2 },
  { id: "SINV-2026-0136", customer: "Cobalt Automation", postingDate: "2026-12-05", dueDate: "2027-01-04", grandTotal: 118900, outstandingAmount: 0, status: "Paid", docstatus: "Submitted", itemsCount: 8 },
  { id: "SINV-2026-0135", customer: "Atlas Maritime Systems", postingDate: "2026-12-01", dueDate: "2026-12-31", grandTotal: 86300, outstandingAmount: 86300, status: "Unpaid", docstatus: "Submitted", itemsCount: 4 },
];

export const initialPurchaseInvoices: PurchaseInvoice[] = [
  { id: "PINV-2026-0098", supplier: "Titanium Alloys Global", billNo: "TAG-88412", postingDate: "2026-12-16", dueDate: "2027-01-15", grandTotal: 94200, outstandingAmount: 94200, status: "Unpaid", docstatus: "Submitted" },
  { id: "PINV-2026-0097", supplier: "SiliconWorks Components", billNo: "SWC-44109", postingDate: "2026-12-11", dueDate: "2027-01-10", grandTotal: 61800, outstandingAmount: 0, status: "Paid", docstatus: "Submitted" },
  { id: "PINV-2026-0096", supplier: "FreightLine Express", billNo: "FLE-20911", postingDate: "2026-11-05", dueDate: "2026-12-05", grandTotal: 18450, outstandingAmount: 18450, status: "Overdue", docstatus: "Submitted" },
  { id: "PINV-2026-0095", supplier: "Precision Bearings Co.", billNo: "PBC-7731", postingDate: "2026-12-19", dueDate: "2027-01-18", grandTotal: 28900, outstandingAmount: 28900, status: "Draft", docstatus: "Draft" },
  { id: "PINV-2026-0094", supplier: "Nordic Sensors GmbH", billNo: "NS-90234", postingDate: "2026-12-03", dueDate: "2027-01-02", grandTotal: 52700, outstandingAmount: 0, status: "Paid", docstatus: "Submitted" },
];

export const initialJournalEntries: JournalEntry[] = [
  { id: "ACC-JV-2026-0041", voucherType: "Journal Entry", postingDate: "2026-12-20", debitAccount: "Salaries & Payroll Expense - NTK", creditAccount: "Cash & Bank Operating - NTK", totalAmount: 128400, reference: "Dec Bi-weekly Payroll Accrual", docstatus: "Submitted" },
  { id: "ACC-JV-2026-0040", voucherType: "Bank Entry", postingDate: "2026-12-15", debitAccount: "Long-Term Equipment Loan - NTK", creditAccount: "Cash & Bank Operating - NTK", totalAmount: 24500, reference: "Q4 Principal Repayment", docstatus: "Submitted" },
  { id: "ACC-JV-2026-0039", voucherType: "Contra Entry", postingDate: "2026-12-12", debitAccount: "Cash & Bank Operating - NTK", creditAccount: "Accounts Receivable - NTK", totalAmount: 118900, reference: "Wire Sweep — Cobalt Automation", docstatus: "Submitted" },
  { id: "ACC-JV-2026-0038", voucherType: "Journal Entry", postingDate: "2026-12-22", debitAccount: "Freight & Logistics Expense - NTK", creditAccount: "Accounts Payable - NTK", totalAmount: 6420, reference: "Year-end customs accrual", docstatus: "Draft" },
];

export const initialPaymentEntries: PaymentEntry[] = [
  { id: "ACC-PAY-2026-0211", paymentType: "Receive", partyType: "Customer", party: "Northstar Aerospace", postingDate: "2026-12-18", paidAmount: 264000, modeOfPayment: "Wire Transfer", referenceNo: "WT-9930142", docstatus: "Submitted" },
  { id: "ACC-PAY-2026-0210", paymentType: "Pay", partyType: "Supplier", party: "SiliconWorks Components", postingDate: "2026-12-15", paidAmount: 61800, modeOfPayment: "ACH", referenceNo: "ACH-442190", docstatus: "Submitted" },
  { id: "ACC-PAY-2026-0209", paymentType: "Receive", partyType: "Customer", party: "Vanguard MedTech", postingDate: "2026-12-14", paidAmount: 73200, modeOfPayment: "Wire Transfer", referenceNo: "WT-9928871", docstatus: "Submitted" },
  { id: "ACC-PAY-2026-0208", paymentType: "Pay", partyType: "Supplier", party: "Nordic Sensors GmbH", postingDate: "2026-12-10", paidAmount: 52700, modeOfPayment: "Wire Transfer", referenceNo: "WT-9921044", docstatus: "Submitted" },
  { id: "ACC-PAY-2026-0207", paymentType: "Receive", partyType: "Customer", party: "Cobalt Automation", postingDate: "2026-12-09", paidAmount: 118900, modeOfPayment: "ACH", referenceNo: "ACH-441008", docstatus: "Draft" },
];

export const initialLeads: Lead[] = [
  { id: "CRM-LEAD-0084", leadName: "Hannah Mercer", companyName: "Quantum Fab Systems", email: "h.mercer@quantumfab.io", source: "Trade Show", status: "Opportunity", estimatedValue: 320000, owner: "Priya Nair", createdAt: "2026-12-18" },
  { id: "CRM-LEAD-0083", leadName: "Kenji Takahashi", companyName: "Solstice EV Motors", email: "ktakahashi@solsticeev.com", source: "Referral", status: "Replied", estimatedValue: 540000, owner: "Priya Nair", createdAt: "2026-12-14" },
  { id: "CRM-LEAD-0082", leadName: "Amara Diallo", companyName: "TerraGrid Storage", email: "amara@terragrid.energy", source: "Website", status: "Open", estimatedValue: 185000, owner: "Elena Vance", createdAt: "2026-12-10" },
  { id: "CRM-LEAD-0081", leadName: "Lucas Bergstrom", companyName: "Fjord Marine Tech", email: "l.bergstrom@fjordmarine.no", source: "LinkedIn", status: "Converted", estimatedValue: 215000, owner: "Priya Nair", createdAt: "2026-11-29" },
  { id: "CRM-LEAD-0080", leadName: "Rachel Donovan", companyName: "Apex BioLabs", email: "rdonovan@apexbiolabs.com", source: "Cold Call", status: "Lead", estimatedValue: 96000, owner: "Priya Nair", createdAt: "2026-12-21" },
];

export const initialCustomers: Customer[] = [
  { id: "CUST-001", name: "Northstar Aerospace", customerGroup: "Enterprise", territory: "North America", email: "ap@northstaraero.com", phone: "+1 206-555-0142", creditLimit: 750000, outstanding: 0, lifetimeValue: 1840000, status: "Active" },
  { id: "CUST-002", name: "Meridian Robotics Corp", customerGroup: "Enterprise", territory: "North America", email: "procurement@meridianbot.io", phone: "+1 650-555-0198", creditLimit: 500000, outstanding: 148500, lifetimeValue: 1290000, status: "Active" },
  { id: "CUST-003", name: "Helios Energy Grid", customerGroup: "Enterprise", territory: "EMEA", email: "finance@heliosgrid.eu", phone: "+49 30 5550192", creditLimit: 400000, outstanding: 92400, lifetimeValue: 865000, status: "On Hold" },
  { id: "CUST-004", name: "Vanguard MedTech", customerGroup: "Mid-Market", territory: "North America", email: "orders@vanguardmed.com", phone: "+1 617-555-0123", creditLimit: 250000, outstanding: 0, lifetimeValue: 542000, status: "Active" },
  { id: "CUST-005", name: "Cobalt Automation", customerGroup: "Mid-Market", territory: "APAC", email: "accounts@cobaltauto.sg", phone: "+65 6555 0174", creditLimit: 300000, outstanding: 0, lifetimeValue: 698000, status: "Active" },
  { id: "CUST-006", name: "Atlas Maritime Systems", customerGroup: "Government", territory: "EMEA", email: "billing@atlasmaritime.uk", phone: "+44 20 7946 0112", creditLimit: 600000, outstanding: 86300, lifetimeValue: 912000, status: "Active" },
  { id: "CUST-007", name: "Kestrel Logistics Ltd", customerGroup: "SMB", territory: "North America", email: "ap@kestrellog.com", phone: "+1 312-555-0166", creditLimit: 120000, outstanding: 41600, lifetimeValue: 248000, status: "Active" },
];

export const initialQuotations: Quotation[] = [
  { id: "SAL-QTN-2026-0067", customer: "Meridian Robotics Corp", transactionDate: "2026-12-19", validTill: "2027-01-19", grandTotal: 214000, status: "Open", docstatus: "Submitted", itemsSummary: "4x Robotic Actuator Assembly Mk-IV" },
  { id: "SAL-QTN-2026-0066", customer: "Quantum Fab Systems", transactionDate: "2026-12-17", validTill: "2027-01-17", grandTotal: 320000, status: "Open", docstatus: "Submitted", itemsSummary: "2x CNC Calibration Rig + Sensor Suite" },
  { id: "SAL-QTN-2026-0065", customer: "Northstar Aerospace", transactionDate: "2026-12-08", validTill: "2027-01-08", grandTotal: 264000, status: "Ordered", docstatus: "Submitted", itemsSummary: "12x Titanium Servo Housing" },
  { id: "SAL-QTN-2026-0064", customer: "Cascade Industrial Group", transactionDate: "2026-12-21", validTill: "2027-01-20", grandTotal: 54800, status: "Draft", docstatus: "Draft", itemsSummary: "10x Industrial Relay Controller" },
];

export const initialSalesOrders: SalesOrder[] = [
  { id: "SAL-ORD-2026-0118", customer: "Northstar Aerospace", transactionDate: "2026-12-10", deliveryDate: "2026-12-28", grandTotal: 264000, percentDelivered: 100, percentBilled: 100, status: "Completed", docstatus: "Submitted", itemsCount: 12 },
  { id: "SAL-ORD-2026-0117", customer: "Meridian Robotics Corp", transactionDate: "2026-12-12", deliveryDate: "2027-01-08", grandTotal: 148500, percentDelivered: 65, percentBilled: 100, status: "To Deliver", docstatus: "Submitted", itemsCount: 6 },
  { id: "SAL-ORD-2026-0116", customer: "Cobalt Automation", transactionDate: "2026-12-15", deliveryDate: "2027-01-14", grandTotal: 192400, percentDelivered: 0, percentBilled: 0, status: "To Deliver and Bill", docstatus: "Submitted", itemsCount: 9 },
  { id: "SAL-ORD-2026-0115", customer: "Atlas Maritime Systems", transactionDate: "2026-12-18", deliveryDate: "2027-01-22", grandTotal: 86300, percentDelivered: 100, percentBilled: 0, status: "To Bill", docstatus: "Submitted", itemsCount: 4 },
  { id: "SAL-ORD-2026-0114", customer: "Cascade Industrial Group", transactionDate: "2026-12-22", deliveryDate: "2027-02-01", grandTotal: 54800, percentDelivered: 0, percentBilled: 0, status: "Draft", docstatus: "Draft", itemsCount: 5 },
];

export const initialSuppliers: Supplier[] = [
  { id: "SUP-001", name: "Titanium Alloys Global", supplierGroup: "Raw Material", country: "United States", email: "sales@titaniumalloys.com", rating: 4.8, outstanding: 94200, status: "Active" },
  { id: "SUP-002", name: "SiliconWorks Components", supplierGroup: "Hardware", country: "Taiwan", email: "orders@siliconworks.tw", rating: 4.9, outstanding: 0, status: "Active" },
  { id: "SUP-003", name: "Nordic Sensors GmbH", supplierGroup: "Hardware", country: "Germany", email: "export@nordicsensors.de", rating: 4.7, outstanding: 0, status: "Active" },
  { id: "SUP-004", name: "Precision Bearings Co.", supplierGroup: "Distributor", country: "Japan", email: "global@precisionbearings.jp", rating: 4.5, outstanding: 28900, status: "Active" },
  { id: "SUP-005", name: "FreightLine Express", supplierGroup: "Logistics", country: "United States", email: "billing@freightline.io", rating: 3.9, outstanding: 18450, status: "Active" },
];

export const initialMaterialRequests: MaterialRequest[] = [
  { id: "MAT-MR-2026-0054", requestType: "Purchase", requiredBy: "2027-01-05", itemSummary: "Grade-5 Titanium Rod (250 kg)", qty: 250, warehouse: "Main Raw Materials - NTK", status: "Pending", docstatus: "Submitted" },
  { id: "MAT-MR-2026-0053", requestType: "Material Transfer", requiredBy: "2026-12-27", itemSummary: "Brushless Servo Motor 48V (40 pcs)", qty: 40, warehouse: "WIP Assembly Floor - NTK", status: "Issued", docstatus: "Submitted" },
  { id: "MAT-MR-2026-0052", requestType: "Manufacture", requiredBy: "2027-01-12", itemSummary: "Actuator Gear Sub-Assembly (15 pcs)", qty: 15, warehouse: "Finished Goods Austin - NTK", status: "Ordered", docstatus: "Submitted" },
  { id: "MAT-MR-2026-0051", requestType: "Purchase", requiredBy: "2027-01-18", itemSummary: "Optical Encoder Chipset (120 pcs)", qty: 120, warehouse: "Main Raw Materials - NTK", status: "Draft", docstatus: "Draft" },
];

export const initialPurchaseOrders: PurchaseOrder[] = [
  { id: "PUR-ORD-2026-0089", supplier: "Titanium Alloys Global", transactionDate: "2026-12-12", scheduleDate: "2026-12-29", grandTotal: 94200, percentReceived: 100, status: "To Bill", docstatus: "Submitted", itemsCount: 3 },
  { id: "PUR-ORD-2026-0088", supplier: "SiliconWorks Components", transactionDate: "2026-12-09", scheduleDate: "2027-01-06", grandTotal: 78500, percentReceived: 40, status: "To Receive and Bill", docstatus: "Submitted", itemsCount: 8 },
  { id: "PUR-ORD-2026-0087", supplier: "Nordic Sensors GmbH", transactionDate: "2026-12-01", scheduleDate: "2026-12-18", grandTotal: 52700, percentReceived: 100, status: "Completed", docstatus: "Submitted", itemsCount: 5 },
  { id: "PUR-ORD-2026-0086", supplier: "Precision Bearings Co.", transactionDate: "2026-12-20", scheduleDate: "2027-01-15", grandTotal: 28900, percentReceived: 0, status: "Draft", docstatus: "Draft", itemsCount: 6 },
];

export const initialPurchaseReceipts: PurchaseReceipt[] = [
  { id: "MAT-PRE-2026-0061", supplier: "Titanium Alloys Global", purchaseOrder: "PUR-ORD-2026-0089", postingDate: "2026-12-17", warehouse: "Main Raw Materials - NTK", totalQty: 420, grandTotal: 94200, status: "To Bill", docstatus: "Submitted" },
  { id: "MAT-PRE-2026-0060", supplier: "Nordic Sensors GmbH", purchaseOrder: "PUR-ORD-2026-0087", postingDate: "2026-12-14", warehouse: "Main Raw Materials - NTK", totalQty: 180, grandTotal: 52700, status: "Completed", docstatus: "Submitted" },
  { id: "MAT-PRE-2026-0059", supplier: "SiliconWorks Components", purchaseOrder: "PUR-ORD-2026-0088", postingDate: "2026-12-19", warehouse: "Main Raw Materials - NTK", totalQty: 260, grandTotal: 31400, status: "Draft", docstatus: "Draft" },
];

export const initialItems: Item[] = [
  { id: "ITM-001", itemCode: "ACT-MK4-001", itemName: "Robotic Actuator Assembly Mk-IV", itemGroup: "Products", uom: "Nos", standardRate: 53500, valuationRate: 31200, qtyInHand: 18, reorderLevel: 8, warehouse: "Finished Goods Austin - NTK", status: "Active" },
  { id: "ITM-002", itemCode: "SRV-TI-002", itemName: "Titanium Servo Housing", itemGroup: "Products", uom: "Nos", standardRate: 22000, valuationRate: 12450, qtyInHand: 26, reorderLevel: 10, warehouse: "Finished Goods Austin - NTK", status: "Active" },
  { id: "ITM-003", itemCode: "CTL-IND-003", itemName: "Industrial Relay Controller", itemGroup: "Products", uom: "Nos", standardRate: 5480, valuationRate: 2940, qtyInHand: 5, reorderLevel: 12, warehouse: "Finished Goods Austin - NTK", status: "Low Stock" },
  { id: "ITM-004", itemCode: "RAW-TI5-101", itemName: "Grade-5 Titanium Rod (10mm)", itemGroup: "Raw Material", uom: "Kg", standardRate: 185, valuationRate: 142, qtyInHand: 640, reorderLevel: 200, warehouse: "Main Raw Materials - NTK", status: "Active" },
  { id: "ITM-005", itemCode: "RAW-MTR-204", itemName: "Brushless Servo Motor 48V", itemGroup: "Raw Material", uom: "Nos", standardRate: 620, valuationRate: 485, qtyInHand: 14, reorderLevel: 35, warehouse: "Main Raw Materials - NTK", status: "Low Stock" },
  { id: "ITM-006", itemCode: "SUB-PCB-301", itemName: "Optical Encoder Control Board", itemGroup: "Sub Assemblies", uom: "Nos", standardRate: 1120, valuationRate: 760, qtyInHand: 0, reorderLevel: 20, warehouse: "WIP Assembly Floor - NTK", status: "Out of Stock" },
  { id: "ITM-007", itemCode: "CNS-LUB-409", itemName: "High-Temp Synthetic Bearing Grease", itemGroup: "Consumables", uom: "Ltr", standardRate: 68, valuationRate: 41, qtyInHand: 180, reorderLevel: 40, warehouse: "Main Raw Materials - NTK", status: "Active" },
];

export const initialWarehouses: Warehouse[] = [
  { id: "WH-01", name: "Main Raw Materials - NTK", warehouseType: "Stores", city: "Austin, TX", capacityPct: 74, stockValue: 418500, itemCount: 148 },
  { id: "WH-02", name: "WIP Assembly Floor - NTK", warehouseType: "Work In Progress", city: "Austin, TX", capacityPct: 62, stockValue: 234900, itemCount: 64 },
  { id: "WH-03", name: "Finished Goods Austin - NTK", warehouseType: "Finished Goods", city: "Austin, TX", capacityPct: 81, stockValue: 412600, itemCount: 42 },
  { id: "WH-04", name: "Rotterdam Hub Transit - NTK", warehouseType: "Transit", city: "Rotterdam, NL", capacityPct: 38, stockValue: 63000, itemCount: 19 },
];

export const initialStockEntries: StockEntry[] = [
  { id: "MAT-STE-2026-0192", purpose: "Material Transfer", postingDate: "2026-12-20", fromWarehouse: "Main Raw Materials - NTK", toWarehouse: "WIP Assembly Floor - NTK", itemName: "Grade-5 Titanium Rod (10mm)", qty: 85, totalAmount: 12070, docstatus: "Submitted" },
  { id: "MAT-STE-2026-0191", purpose: "Manufacture", postingDate: "2026-12-19", fromWarehouse: "WIP Assembly Floor - NTK", toWarehouse: "Finished Goods Austin - NTK", itemName: "Robotic Actuator Assembly Mk-IV", qty: 4, totalAmount: 124800, docstatus: "Submitted" },
  { id: "MAT-STE-2026-0190", purpose: "Material Receipt", postingDate: "2026-12-17", fromWarehouse: "External Supplier", toWarehouse: "Main Raw Materials - NTK", itemName: "Brushless Servo Motor 48V", qty: 60, totalAmount: 29100, docstatus: "Submitted" },
  { id: "MAT-STE-2026-0189", purpose: "Material Issue", postingDate: "2026-12-21", fromWarehouse: "Main Raw Materials - NTK", toWarehouse: "Maintenance Dept", itemName: "High-Temp Synthetic Bearing Grease", qty: 12, totalAmount: 492, docstatus: "Draft" },
];

export const initialDeliveryNotes: DeliveryNote[] = [
  { id: "MAT-DN-2026-0104", customer: "Northstar Aerospace", postingDate: "2026-12-18", warehouse: "Finished Goods Austin - NTK", totalQty: 12, grandTotal: 264000, trackingNo: "FX-8829104431", status: "Completed", docstatus: "Submitted" },
  { id: "MAT-DN-2026-0103", customer: "Meridian Robotics Corp", postingDate: "2026-12-16", warehouse: "Finished Goods Austin - NTK", totalQty: 4, grandTotal: 96525, trackingNo: "UPS-1Z999AA101", status: "Completed", docstatus: "Submitted" },
  { id: "MAT-DN-2026-0102", customer: "Atlas Maritime Systems", postingDate: "2026-12-19", warehouse: "Rotterdam Hub Transit - NTK", totalQty: 4, grandTotal: 86300, trackingNo: "DHL-749022184", status: "To Bill", docstatus: "Submitted" },
  { id: "MAT-DN-2026-0101", customer: "Cobalt Automation", postingDate: "2026-12-22", warehouse: "Finished Goods Austin - NTK", totalQty: 3, grandTotal: 64200, trackingNo: "Pending Label", status: "Draft", docstatus: "Draft" },
];
