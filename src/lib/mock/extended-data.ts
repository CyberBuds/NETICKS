/**
 * Extended seed datasets for every submenu page across all 11 CyberBuds ERP modules.
 * Stored separately so initial-core and ops datasets stay clean and modular.
 */

export interface ExtendedRow {
  id: string;
  [key: string]: string | number | boolean;
}

export const EXTENDED_DATA: Record<string, ExtendedRow[]> = {
  // Accounting
  generalLedger: [
    { id: "GL-2026-8841", postingDate: "2026-12-20", account: "Salaries & Payroll Expense - NTK", party: "Internal Payroll", voucherType: "Journal Entry", voucherNo: "ACC-JV-2026-0041", debit: 128400, credit: 0, balance: 1412000 },
    { id: "GL-2026-8840", postingDate: "2026-12-20", account: "Cash & Bank Operating - NTK", party: "Internal Payroll", voucherType: "Journal Entry", voucherNo: "ACC-JV-2026-0041", debit: 0, credit: 128400, balance: 1482500 },
    { id: "GL-2026-8839", postingDate: "2026-12-18", account: "Accounts Receivable - NTK", party: "Meridian Robotics Corp", voucherType: "Sales Invoice", voucherNo: "SINV-2026-0142", debit: 148500, credit: 0, balance: 648900 },
    { id: "GL-2026-8838", postingDate: "2026-12-18", account: "Product Sales Revenue - NTK", party: "Meridian Robotics Corp", voucherType: "Sales Invoice", voucherNo: "SINV-2026-0142", debit: 0, credit: 148500, balance: 6240000 },
    { id: "GL-2026-8837", postingDate: "2026-12-18", account: "Cash & Bank Operating - NTK", party: "Northstar Aerospace", voucherType: "Payment Entry", voucherNo: "ACC-PAY-2026-0211", debit: 264000, credit: 0, balance: 1610900 },
    { id: "GL-2026-8836", postingDate: "2026-12-16", account: "Accounts Payable - NTK", party: "Titanium Alloys Global", voucherType: "Purchase Invoice", voucherNo: "PINV-2026-0098", debit: 0, credit: 94200, balance: 412800 },
  ],
  taxTemplates: [
    { id: "TAX-001", title: "US Standard Sales Tax", category: "Output Tax", ratePct: 8.25, accountHead: "Duties & Taxes Payable - NTK", isDefault: "Yes", status: "Active" },
    { id: "TAX-002", title: "Zero-Rated Export (EMEA/APAC)", category: "Output Tax", ratePct: 0, accountHead: "Duties & Taxes Payable - NTK", isDefault: "No", status: "Active" },
    { id: "TAX-003", title: "EU Reverse Charge VAT", category: "Input Tax", ratePct: 19, accountHead: "VAT Receivable - NTK", isDefault: "No", status: "Active" },
    { id: "TAX-004", title: "GST Standard 18%", category: "Combined", ratePct: 18, accountHead: "GST Payable - NTK", isDefault: "No", status: "Active" },
    { id: "TAX-005", title: "Reduced Hardware Tax 5%", category: "Input Tax", ratePct: 5, accountHead: "Duties & Taxes Payable - NTK", isDefault: "No", status: "Active" },
  ],
  costCenters: [
    { id: "CC-100", name: "Main Corporate - NTK", parent: "Root", budget: 850000, actual: 692400, variance: 157600, manager: "Marcus Chen", status: "Active" },
    { id: "CC-200", name: "Manufacturing Floor - NTK", parent: "Main Corporate - NTK", budget: 2400000, actual: 2145000, variance: 255000, manager: "Jorge Morales", status: "Active" },
    { id: "CC-300", name: "Sales & Marketing - NTK", parent: "Main Corporate - NTK", budget: 620000, actual: 548200, variance: 71800, manager: "Priya Nair", status: "Active" },
    { id: "CC-400", name: "R&D Engineering - NTK", parent: "Main Corporate - NTK", budget: 780000, actual: 804500, variance: -24500, manager: "Chloe Park", status: "Over Budget" },
    { id: "CC-500", name: "Logistics & Warehousing - NTK", parent: "Main Corporate - NTK", budget: 410000, actual: 362800, variance: 47200, manager: "David Okafor", status: "Active" },
  ],

  // Selling & CRM
  opportunities: [
    { id: "CRM-OPP-2026-091", title: "Automated Assembly Cell Phase 2", party: "Meridian Robotics Corp", stage: "Proposal Sent", probability: 75, expectedValue: 480000, closingDate: "2027-01-28", owner: "Priya Nair", status: "Open" },
    { id: "CRM-OPP-2026-090", title: "Annual Servo Housing Supply Contract", party: "Northstar Aerospace", stage: "Negotiation", probability: 90, expectedValue: 640000, closingDate: "2027-01-12", owner: "Elena Vance", status: "Open" },
    { id: "CRM-OPP-2026-089", title: "CNC Calibration Suite Retrofit", party: "Quantum Fab Systems", stage: "Discovery", probability: 45, expectedValue: 320000, closingDate: "2027-02-18", owner: "Priya Nair", status: "Open" },
    { id: "CRM-OPP-2026-088", title: "Grid Sensor Controller Rollout", party: "Solstice EV Motors", stage: "Qualification", probability: 35, expectedValue: 540000, closingDate: "2027-03-05", owner: "Priya Nair", status: "Open" },
    { id: "CRM-OPP-2026-087", title: "EMEA Spare Parts Retainer", party: "Atlas Maritime Systems", stage: "Closed Won", probability: 100, expectedValue: 215000, closingDate: "2026-12-10", owner: "Elena Vance", status: "Won" },
  ],
  pricingRules: [
    { id: "PR-001", title: "Enterprise Volume Discount", applyOn: "Item Group", target: "Products", minQty: 10, discountPct: 12, validUpto: "2027-06-30", status: "Active" },
    { id: "PR-002", title: "Q4 Early Renewal Rebate", applyOn: "Customer Group", target: "Enterprise", minQty: 1, discountPct: 5, validUpto: "2026-12-31", status: "Active" },
    { id: "PR-003", title: "Distributor Bulk Tier", applyOn: "Item Code", target: "CTL-IND-003", minQty: 25, discountPct: 18, validUpto: "2027-12-31", status: "Active" },
    { id: "PR-004", title: "Government Contract Cap", applyOn: "Customer Group", target: "Government", minQty: 5, discountPct: 8, validUpto: "2027-03-31", status: "Draft" },
  ],
  territories: [
    { id: "TER-NA", name: "North America", parent: "All Territories", manager: "Priya Nair", targetRevenue: 4200000, achieved: 3890000, customers: 42, status: "Active" },
    { id: "TER-EMEA", name: "Europe & Middle East", parent: "All Territories", manager: "Elena Vance", targetRevenue: 2100000, achieved: 1765000, customers: 19, status: "Active" },
    { id: "TER-APAC", name: "Asia-Pacific", parent: "All Territories", manager: "Marcus Chen", targetRevenue: 1400000, achieved: 1070000, customers: 14, status: "Active" },
    { id: "TER-LATAM", name: "Latin America", parent: "All Territories", manager: "Priya Nair", targetRevenue: 600000, achieved: 312000, customers: 7, status: "Open" },
  ],

  // Buying
  rfqs: [
    { id: "PUR-RFQ-2026-0034", subject: "Q1 Grade-5 Titanium Bar Stock", suppliersCount: 3, transactionDate: "2026-12-18", requiredBy: "2027-01-04", totalEst: 112000, status: "Submitted" },
    { id: "PUR-RFQ-2026-0033", subject: "Optical Encoder PCB Assembly Lot", suppliersCount: 4, transactionDate: "2026-12-15", requiredBy: "2027-01-10", totalEst: 64500, status: "Open" },
    { id: "PUR-RFQ-2026-0032", subject: "EU Freight Carrier Annual Bid", suppliersCount: 2, transactionDate: "2026-12-09", requiredBy: "2026-12-28", totalEst: 88000, status: "Submitted" },
    { id: "PUR-RFQ-2026-0031", subject: "CNC Carbide Tooling Pack", suppliersCount: 3, transactionDate: "2026-12-21", requiredBy: "2027-01-15", totalEst: 19400, status: "Draft" },
  ],
  supplierQuotations: [
    { id: "PUR-SQTN-2026-0071", supplier: "Titanium Alloys Global", rfq: "PUR-RFQ-2026-0034", grandTotal: 108400, leadTimeDays: 14, validTill: "2027-01-15", status: "Approved" },
    { id: "PUR-SQTN-2026-0070", supplier: "Nordic Sensors GmbH", rfq: "PUR-RFQ-2026-0033", grandTotal: 61900, leadTimeDays: 21, validTill: "2027-01-18", status: "Open" },
    { id: "PUR-SQTN-2026-0069", supplier: "SiliconWorks Components", rfq: "PUR-RFQ-2026-0033", grandTotal: 59200, leadTimeDays: 18, validTill: "2027-01-16", status: "Open" },
    { id: "PUR-SQTN-2026-0068", supplier: "FreightLine Express", rfq: "PUR-RFQ-2026-0032", grandTotal: 84500, leadTimeDays: 5, validTill: "2027-01-05", status: "Submitted" },
  ],

  // Stock
  itemGroups: [
    { id: "IG-001", name: "Products", parent: "All Item Groups", itemsCount: 14, valuationMethod: "FIFO", totalValue: 598400, status: "Active" },
    { id: "IG-002", name: "Raw Material", parent: "All Item Groups", itemsCount: 86, valuationMethod: "Moving Average", totalValue: 342100, status: "Active" },
    { id: "IG-003", name: "Sub Assemblies", parent: "All Item Groups", itemsCount: 32, valuationMethod: "FIFO", totalValue: 148900, status: "Active" },
    { id: "IG-004", name: "Consumables", parent: "All Item Groups", itemsCount: 54, valuationMethod: "Moving Average", totalValue: 39600, status: "Active" },
    { id: "IG-005", name: "Services", parent: "All Item Groups", itemsCount: 9, valuationMethod: "Non-Stock", totalValue: 0, status: "Active" },
  ],
  stockLedger: [
    { id: "SLE-99104", postingDate: "2026-12-20", itemCode: "RAW-TI5-101", warehouse: "Main Raw Materials - NTK", voucherType: "Stock Entry", voucherNo: "MAT-STE-2026-0192", actualQty: -85, balanceQty: 640, valueChange: -12070 },
    { id: "SLE-99103", postingDate: "2026-12-19", itemCode: "ACT-MK4-001", warehouse: "Finished Goods Austin - NTK", voucherType: "Stock Entry", voucherNo: "MAT-STE-2026-0191", actualQty: 4, balanceQty: 18, valueChange: 124800 },
    { id: "SLE-99102", postingDate: "2026-12-18", itemCode: "SRV-TI-002", warehouse: "Finished Goods Austin - NTK", voucherType: "Delivery Note", voucherNo: "MAT-DN-2026-0104", actualQty: -12, balanceQty: 26, valueChange: -149400 },
    { id: "SLE-99101", postingDate: "2026-12-17", itemCode: "RAW-MTR-204", warehouse: "Main Raw Materials - NTK", voucherType: "Purchase Receipt", voucherNo: "MAT-PRE-2026-0061", actualQty: 60, balanceQty: 74, valueChange: 29100 },
    { id: "SLE-99100", postingDate: "2026-12-16", itemCode: "ACT-MK4-001", warehouse: "Finished Goods Austin - NTK", voucherType: "Delivery Note", voucherNo: "MAT-DN-2026-0103", actualQty: -4, balanceQty: 14, valueChange: -124800 },
  ],
  stockReconciliation: [
    { id: "MAT-RECO-2026-0014", purpose: "Stock Reconciliation", warehouse: "Main Raw Materials - NTK", postingDate: "2026-12-20", itemsCount: 18, differenceAmount: -1420, status: "Submitted" },
    { id: "MAT-RECO-2026-0013", purpose: "Opening Stock", warehouse: "Rotterdam Hub Transit - NTK", postingDate: "2026-12-01", itemsCount: 12, differenceAmount: 63000, status: "Submitted" },
    { id: "MAT-RECO-2026-0012", purpose: "Cycle Count Audit", warehouse: "WIP Assembly Floor - NTK", postingDate: "2026-12-22", itemsCount: 9, differenceAmount: 480, status: "Draft" },
  ],
  batches: [
    { id: "BAT-TI5-2612A", itemCode: "RAW-TI5-101", itemName: "Grade-5 Titanium Rod (10mm)", mfgDate: "2026-10-12", expiryDate: "2031-10-12", qty: 420, warehouse: "Main Raw Materials - NTK", status: "Active" },
    { id: "BAT-LUB-2609B", itemCode: "CNS-LUB-409", itemName: "High-Temp Synthetic Grease", mfgDate: "2026-09-04", expiryDate: "2027-09-04", qty: 180, warehouse: "Main Raw Materials - NTK", status: "Active" },
    { id: "SER-ACT4-8821", itemCode: "ACT-MK4-001", itemName: "Robotic Actuator Mk-IV", mfgDate: "2026-11-18", expiryDate: "2029-11-18", qty: 1, warehouse: "Customer Site (Meridian)", status: "Under Warranty" },
    { id: "SER-SRV-3319", itemCode: "SRV-TI-002", itemName: "Titanium Servo Housing", mfgDate: "2026-08-22", expiryDate: "2028-08-22", qty: 1, warehouse: "Customer Site (Northstar)", status: "Active" },
  ],

  // Manufacturing
  productionPlans: [
    { id: "MFG-PP-2026-0028", title: "January Actuator & Servo Run", getItemsFrom: "Sales Order", postingDate: "2026-12-20", plannedQty: 26, completedQty: 10, status: "In Process" },
    { id: "MFG-PP-2026-0027", title: "Q4 Controller Replenishment", getItemsFrom: "Material Request", postingDate: "2026-12-12", plannedQty: 40, completedQty: 40, status: "Completed" },
    { id: "MFG-PP-2026-0026", title: "Feb Prototype PCB Batch", getItemsFrom: "Sales Order", postingDate: "2026-12-22", plannedQty: 30, completedQty: 0, status: "Draft" },
  ],
  workstations: [
    { id: "WS-CNC-01", name: "Haas UMC-750 #1", workstationType: "5-Axis CNC", hourRate: 145, workingHrsPerDay: 16, utilizationPct: 84, status: "Active" },
    { id: "WS-OPT-A", name: "Optics Bench A", workstationType: "Calibration", hourRate: 95, workingHrsPerDay: 12, utilizationPct: 68, status: "Active" },
    { id: "WS-AND-02", name: "Anodize Tank 2", workstationType: "Surface Finish", hourRate: 78, workingHrsPerDay: 10, utilizationPct: 52, status: "Active" },
    { id: "WS-PCB-01", name: "PCB Line 1", workstationType: "SMT Assembly", hourRate: 112, workingHrsPerDay: 16, utilizationPct: 79, status: "In Maintenance" },
  ],
  operations: [
    { id: "OP-001", name: "5-Axis CNC Machining", defaultWorkstation: "Haas UMC-750 #1", stdTimeMins: 180, qualityCheck: "Yes", status: "Active" },
    { id: "OP-002", name: "Cleanroom Calibration", defaultWorkstation: "Optics Bench A", stdTimeMins: 90, qualityCheck: "Yes", status: "Active" },
    { id: "OP-003", name: "Surface Anodizing", defaultWorkstation: "Anodize Tank 2", stdTimeMins: 60, qualityCheck: "No", status: "Active" },
    { id: "OP-004", name: "SMT Reflow Soldering", defaultWorkstation: "PCB Line 1", stdTimeMins: 45, qualityCheck: "Yes", status: "Active" },
  ],

  // Assets
  assetCategories: [
    { id: "CAT-01", name: "Machinery", depreciationMethod: "Straight Line", totalDepreciations: 60, frequency: "Monthly", fixedAssetAccount: "Plant & Machinery - NTK", assetsCount: 3, status: "Active" },
    { id: "CAT-02", name: "IT Equipment", depreciationMethod: "Double Declining Balance", totalDepreciations: 36, frequency: "Monthly", fixedAssetAccount: "IT Infrastructure - NTK", assetsCount: 1, status: "Active" },
    { id: "CAT-03", name: "Vehicles", depreciationMethod: "Straight Line", totalDepreciations: 48, frequency: "Monthly", fixedAssetAccount: "Vehicles - NTK", assetsCount: 1, status: "Active" },
    { id: "CAT-04", name: "Furniture & Fixtures", depreciationMethod: "Straight Line", totalDepreciations: 84, frequency: "Yearly", fixedAssetAccount: "Office Equipment - NTK", assetsCount: 0, status: "Active" },
  ],
  depreciationLog: [
    { id: "DEP-2026-1201", assetName: "Haas UMC-750 5-Axis CNC Mill", scheduleDate: "2026-12-31", depreciationAmount: 3062, accumulated: 64312, bookValueAfter: 180688, status: "Submitted" },
    { id: "DEP-2026-1202", assetName: "CMM Coordinate Measuring Machine", scheduleDate: "2026-12-31", depreciationAmount: 1966, accumulated: 23566, bookValueAfter: 94434, status: "Submitted" },
    { id: "DEP-2026-1203", assetName: "Kubernetes On-Prem Rack (Dell R760)", scheduleDate: "2026-12-31", depreciationAmount: 1066, accumulated: 13866, bookValueAfter: 50134, status: "Open" },
    { id: "DEP-2026-1204", assetName: "Toyota Electric Forklift 8FBE", scheduleDate: "2026-12-31", depreciationAmount: 875, accumulated: 21875, bookValueAfter: 20125, status: "Open" },
  ],
  assetMovements: [
    { id: "ACC-ASM-2026-019", assetName: "CMM Coordinate Measuring Machine", purpose: "Transfer", fromLocation: "Austin Plant — Bay 2", toLocation: "QA Metrology Lab", transactionDate: "2026-11-12", custodian: "Liam O'Connor", status: "Completed" },
    { id: "ACC-ASM-2026-018", assetName: "Laser Welding Cell LWC-400", purpose: "Receipt", fromLocation: "External Vendor", toLocation: "Austin Plant — Bay 3", transactionDate: "2026-10-02", custodian: "Jorge Morales", status: "Completed" },
    { id: "ACC-ASM-2026-017", assetName: "Toyota Electric Forklift 8FBE", purpose: "Issue", fromLocation: "Austin Warehouse", toLocation: "Shipping Dock B", transactionDate: "2026-12-19", custodian: "David Okafor", status: "Submitted" },
  ],

  // HR
  departments: [
    { id: "DEPT-01", name: "Executive", head: "Elena Vance", costCenter: "Main Corporate - NTK", headcount: 2, status: "Active" },
    { id: "DEPT-02", name: "Finance", head: "Marcus Chen", costCenter: "Main Corporate - NTK", headcount: 5, status: "Active" },
    { id: "DEPT-03", name: "Sales & CRM", head: "Priya Nair", costCenter: "Sales & Marketing - NTK", headcount: 8, status: "Active" },
    { id: "DEPT-04", name: "Procurement", head: "David Okafor", costCenter: "Logistics & Warehousing - NTK", headcount: 4, status: "Active" },
    { id: "DEPT-05", name: "Engineering", head: "Chloe Park", costCenter: "R&D Engineering - NTK", headcount: 14, status: "Active" },
    { id: "DEPT-06", name: "Manufacturing", head: "Jorge Morales", costCenter: "Manufacturing Floor - NTK", headcount: 26, status: "Active" },
    { id: "DEPT-07", name: "Quality", head: "Liam O'Connor", costCenter: "Manufacturing Floor - NTK", headcount: 6, status: "Active" },
    { id: "DEPT-08", name: "Human Resources", head: "Sarah Lindqvist", costCenter: "Main Corporate - NTK", headcount: 3, status: "Active" },
  ],
  designations: [
    { id: "DSG-01", title: "Chief Executive Officer", band: "L8", minSalary: 220000, maxSalary: 320000, employees: 1, status: "Active" },
    { id: "DSG-02", title: "VP of Finance", band: "L7", minSalary: 165000, maxSalary: 215000, employees: 1, status: "Active" },
    { id: "DSG-03", title: "Head of Sales & CRM", band: "L6", minSalary: 140000, maxSalary: 190000, employees: 1, status: "Active" },
    { id: "DSG-04", title: "Senior Robotics Engineer", band: "L5", minSalary: 130000, maxSalary: 175000, employees: 6, status: "Active" },
    { id: "DSG-05", title: "Plant Operations Lead", band: "L4", minSalary: 95000, maxSalary: 135000, employees: 3, status: "Active" },
    { id: "DSG-06", title: "Quality Assurance Specialist", band: "L3", minSalary: 80000, maxSalary: 110000, employees: 4, status: "Active" },
  ],
  salaryStructures: [
    { id: "SS-001", name: "Executive Compensation Plan", frequency: "Monthly", currency: "USD", basePct: 70, bonusPct: 20, taxDeductionPct: 25, status: "Submitted" },
    { id: "SS-002", name: "Standard Salaried Exempt", frequency: "Monthly", currency: "USD", basePct: 85, bonusPct: 10, taxDeductionPct: 22, status: "Submitted" },
    { id: "SS-003", name: "Shop-Floor Hourly & Shift", frequency: "Bi-Weekly", currency: "USD", basePct: 90, bonusPct: 5, taxDeductionPct: 18, status: "Submitted" },
    { id: "SS-004", name: "Sales Commission Tier A", frequency: "Monthly", currency: "USD", basePct: 60, bonusPct: 35, taxDeductionPct: 24, status: "Draft" },
  ],
  expenseClaims: [
    { id: "HR-EXP-2026-0118", employee: "Priya Nair", category: "Client Travel", postingDate: "2026-12-19", amount: 1840, approver: "Marcus Chen", status: "Open" },
    { id: "HR-EXP-2026-0117", employee: "Jorge Morales", category: "Shop Supplies", postingDate: "2026-12-15", amount: 615, approver: "Elena Vance", status: "Approved" },
    { id: "HR-EXP-2026-0116", employee: "Chloe Park", category: "Conference Pass", postingDate: "2026-12-11", amount: 1295, approver: "Elena Vance", status: "Paid" },
    { id: "HR-EXP-2026-0115", employee: "David Okafor", category: "Shipping Urgency", postingDate: "2026-12-21", amount: 420, approver: "Marcus Chen", status: "Open" },
  ],

  // Projects
  milestones: [
    { id: "MS-001", title: "Mk-V Thermal Validation Sign-off", project: "Actuator Mk-V Production Rollout", targetDate: "2027-01-12", owner: "Chloe Park", progress: 78, status: "In Progress" },
    { id: "MS-002", title: "FAA Compliance Dossier Approved", project: "Northstar Servo Qualification", targetDate: "2027-01-18", owner: "Elena Vance", progress: 90, status: "In Progress" },
    { id: "MS-003", title: "Rotterdam Barcode Cutover", project: "Rotterdam Warehouse Automation", targetDate: "2027-03-01", owner: "David Okafor", progress: 35, status: "Open" },
    { id: "MS-004", title: "ERP Go-Live & Parallel Run", project: "ERP v15 Migration & Cutover", targetDate: "2026-12-10", owner: "Marcus Chen", progress: 100, status: "Completed" },
  ],

  // Support
  maintenanceVisits: [
    { id: "MAT-MVS-2026-0042", customer: "Meridian Robotics Corp", technician: "Chloe Park", visitDate: "2026-12-26", purpose: "Actuator Encoder Calibration", status: "Planned" },
    { id: "MAT-MVS-2026-0041", customer: "Northstar Aerospace", technician: "Liam O'Connor", visitDate: "2026-12-19", purpose: "Annual Servo Audit", status: "Completed" },
    { id: "MAT-MVS-2026-0040", customer: "Vanguard MedTech", technician: "Jorge Morales", visitDate: "2026-12-29", purpose: "Gasket Replacement Onsite", status: "Planned" },
  ],

  // Setup
  rolePermissions: [
    { id: "RP-01", role: "System Manager", module: "All Modules", read: "Yes", write: "Yes", create: "Yes", submit: "Yes", delete: "Yes", status: "Active" },
    { id: "RP-02", role: "Accounts Manager", module: "Accounting", read: "Yes", write: "Yes", create: "Yes", submit: "Yes", delete: "No", status: "Active" },
    { id: "RP-03", role: "Sales Manager", module: "Selling & CRM", read: "Yes", write: "Yes", create: "Yes", submit: "Yes", delete: "No", status: "Active" },
    { id: "RP-04", role: "Purchase Manager", module: "Buying", read: "Yes", write: "Yes", create: "Yes", submit: "Yes", delete: "No", status: "Active" },
    { id: "RP-05", role: "HR Manager", module: "HR & Payroll", read: "Yes", write: "Yes", create: "Yes", submit: "Yes", delete: "No", status: "Active" },
    { id: "RP-06", role: "Stock User", module: "Stock & Inventory", read: "Yes", write: "Yes", create: "Yes", submit: "No", delete: "No", status: "Active" },
  ],
  fiscalYears: [
    { id: "FY-2026", yearName: "2026", startDate: "2026-01-01", endDate: "2026-12-31", isDefault: "Yes", status: "Active" },
    { id: "FY-2027", yearName: "2027", startDate: "2027-01-01", endDate: "2027-12-31", isDefault: "No", status: "Open" },
    { id: "FY-2025", yearName: "2025", startDate: "2025-01-01", endDate: "2025-12-31", isDefault: "No", status: "Closed" },
  ],
  currencies: [
    { id: "CUR-USD", code: "USD", name: "US Dollar", symbol: "$", exchangeRate: 1.0, fraction: "Cent", status: "Enabled" },
    { id: "CUR-EUR", code: "EUR", name: "Euro", symbol: "€", exchangeRate: 0.92, fraction: "Cent", status: "Enabled" },
    { id: "CUR-GBP", code: "GBP", name: "British Pound", symbol: "£", exchangeRate: 0.79, fraction: "Pence", status: "Enabled" },
    { id: "CUR-INR", code: "INR", name: "Indian Rupee", symbol: "₹", exchangeRate: 84.5, fraction: "Paisa", status: "Enabled" },
    { id: "CUR-SGD", code: "SGD", name: "Singapore Dollar", symbol: "S$", exchangeRate: 1.34, fraction: "Cent", status: "Disabled" },
  ],
  emailAccounts: [
    { id: "EML-01", name: "Notifications (No-Reply)", emailId: "noreply@neticks.in", smtpServer: "smtp.neticks.in:587", incoming: "No", outgoing: "Yes", status: "Enabled" },
    { id: "EML-02", name: "Support Desk", emailId: "support@neticks.in", smtpServer: "smtp.neticks.in:587", incoming: "Yes", outgoing: "Yes", status: "Enabled" },
    { id: "EML-03", name: "Billing & Invoices", emailId: "billing@neticks.in", smtpServer: "smtp.neticks.in:587", incoming: "Yes", outgoing: "Yes", status: "Enabled" },
  ],
  auditLog: [
    { id: "AUD-9041", timestamp: "2026-12-23 17:12", user: "Elena Vance", action: "Submitted Document", reference: "SINV-2026-0142", ipAddress: "10.24.18.4", status: "Success" },
    { id: "AUD-9040", timestamp: "2026-12-23 16:40", user: "Marcus Chen", action: "Posted Journal Entry", reference: "ACC-JV-2026-0041", ipAddress: "10.24.18.12", status: "Success" },
    { id: "AUD-9039", timestamp: "2026-12-23 15:08", user: "API Service Account", action: "Token Auth Verified", reference: "REST Proxy", ipAddress: "172.16.0.5", status: "Success" },
    { id: "AUD-9038", timestamp: "2026-12-22 19:22", user: "Priya Nair", action: "Converted Lead", reference: "CRM-LEAD-0081", ipAddress: "10.24.18.27", status: "Success" },
    { id: "AUD-9037", timestamp: "2026-12-22 11:04", user: "Unknown", action: "Failed Login Attempt", reference: "admin@neticks.in", ipAddress: "198.51.100.42", status: "Blocked" },
  ],
};
