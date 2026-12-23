import type {
  Asset,
  AssetMaintenance,
  AttendanceRecord,
  BOM,
  Employee,
  JobCard,
  LeaveApplication,
  Project,
  SLA,
  SalarySlip,
  SupportIssue,
  Task,
  Timesheet,
  WarrantyClaim,
  WorkOrder,
} from "@/lib/types/erp";

export const initialEmployees: Employee[] = [
  { id: "EMP-001", fullName: "Elena Vance", designation: "Chief Executive Officer", department: "Executive", email: "elena.vance@neticks.in", dateOfJoining: "2020-03-01", salary: 260000, employmentType: "Full-time", status: "Active" },
  { id: "EMP-002", fullName: "Marcus Chen", designation: "VP of Finance", department: "Finance", email: "marcus.chen@neticks.in", dateOfJoining: "2021-01-15", salary: 185000, employmentType: "Full-time", status: "Active" },
  { id: "EMP-003", fullName: "Priya Nair", designation: "Head of Sales & CRM", department: "Sales & CRM", email: "priya.nair@neticks.in", dateOfJoining: "2021-07-08", salary: 162000, employmentType: "Full-time", status: "Active" },
  { id: "EMP-004", fullName: "David Okafor", designation: "Procurement Lead", department: "Procurement", email: "david.okafor@neticks.in", dateOfJoining: "2022-02-14", salary: 128000, employmentType: "Full-time", status: "Active" },
  { id: "EMP-005", fullName: "Sarah Lindqvist", designation: "HR Director", department: "Human Resources", email: "sarah.lindqvist@neticks.in", dateOfJoining: "2022-05-02", salary: 145000, employmentType: "Full-time", status: "Active" },
  { id: "EMP-006", fullName: "Jorge Morales", designation: "Plant Operations Lead", department: "Manufacturing", email: "jorge.morales@neticks.in", dateOfJoining: "2022-09-19", salary: 118000, employmentType: "Full-time", status: "Active" },
  { id: "EMP-007", fullName: "Chloe Park", designation: "Senior Robotics Engineer", department: "Engineering", email: "chloe.park@neticks.in", dateOfJoining: "2023-03-11", salary: 152000, employmentType: "Full-time", status: "On Leave" },
  { id: "EMP-008", fullName: "Liam O'Connor", designation: "Quality Assurance Specialist", department: "Quality", email: "liam.oconnor@neticks.in", dateOfJoining: "2024-01-22", salary: 96000, employmentType: "Full-time", status: "Active" },
];

export const initialAttendance: AttendanceRecord[] = [
  { id: "ATT-901", employeeId: "EMP-001", employeeName: "Elena Vance", department: "Executive", date: "2026-12-23", status: "Present", checkIn: "08:42", checkOut: "18:05" },
  { id: "ATT-902", employeeId: "EMP-002", employeeName: "Marcus Chen", department: "Finance", date: "2026-12-23", status: "Present", checkIn: "08:55", checkOut: "17:45" },
  { id: "ATT-903", employeeId: "EMP-003", employeeName: "Priya Nair", department: "Sales & CRM", date: "2026-12-23", status: "Work From Home", checkIn: "09:02", checkOut: "17:50" },
  { id: "ATT-904", employeeId: "EMP-004", employeeName: "David Okafor", department: "Procurement", date: "2026-12-23", status: "Present", checkIn: "08:30", checkOut: "17:15" },
  { id: "ATT-905", employeeId: "EMP-006", employeeName: "Jorge Morales", department: "Manufacturing", date: "2026-12-23", status: "Present", checkIn: "07:50", checkOut: "16:40" },
  { id: "ATT-906", employeeId: "EMP-007", employeeName: "Chloe Park", department: "Engineering", date: "2026-12-23", status: "On Leave", checkIn: "—", checkOut: "—" },
  { id: "ATT-907", employeeId: "EMP-008", employeeName: "Liam O'Connor", department: "Quality", date: "2026-12-23", status: "Half Day", checkIn: "09:00", checkOut: "13:15" },
];

export const initialLeaveApplications: LeaveApplication[] = [
  { id: "HR-LAP-2026-044", employeeName: "Chloe Park", department: "Engineering", leaveType: "Annual Leave", fromDate: "2026-12-22", toDate: "2026-12-30", totalDays: 6, reason: "Year-end family travel", status: "Approved" },
  { id: "HR-LAP-2026-045", employeeName: "David Okafor", department: "Procurement", leaveType: "Casual Leave", fromDate: "2027-01-04", toDate: "2027-01-05", totalDays: 2, reason: "Personal appointment", status: "Open" },
  { id: "HR-LAP-2026-046", employeeName: "Liam O'Connor", department: "Quality", leaveType: "Sick Leave", fromDate: "2026-12-18", toDate: "2026-12-18", totalDays: 1, reason: "Flu recovery", status: "Approved" },
  { id: "HR-LAP-2026-047", employeeName: "Priya Nair", department: "Sales & CRM", leaveType: "Annual Leave", fromDate: "2027-01-18", toDate: "2027-01-22", totalDays: 5, reason: "Winter break", status: "Open" },
];

export const initialSalarySlips: SalarySlip[] = [
  { id: "SAL-SLP-2026-1201", employeeName: "Elena Vance", department: "Executive", period: "Dec 2026", grossPay: 21667, deductions: 5416, netPay: 16251, status: "Paid", docstatus: "Submitted" },
  { id: "SAL-SLP-2026-1202", employeeName: "Marcus Chen", department: "Finance", period: "Dec 2026", grossPay: 15417, deductions: 3690, netPay: 11727, status: "Paid", docstatus: "Submitted" },
  { id: "SAL-SLP-2026-1203", employeeName: "Priya Nair", department: "Sales & CRM", period: "Dec 2026", grossPay: 13500, deductions: 3105, netPay: 10395, status: "Submitted", docstatus: "Submitted" },
  { id: "SAL-SLP-2026-1204", employeeName: "Jorge Morales", department: "Manufacturing", period: "Dec 2026", grossPay: 9833, deductions: 2163, netPay: 7670, status: "Draft", docstatus: "Draft" },
  { id: "SAL-SLP-2026-1205", employeeName: "Chloe Park", department: "Engineering", period: "Dec 2026", grossPay: 12667, deductions: 2913, netPay: 9754, status: "Draft", docstatus: "Draft" },
];

export const initialProjects: Project[] = [
  { id: "PROJ-0041", projectName: "Actuator Mk-V Production Rollout", customer: "Meridian Robotics Corp", projectManager: "Chloe Park", status: "Open", priority: "High", progress: 68, budget: 480000, spent: 312400, expectedEndDate: "2027-02-28" },
  { id: "PROJ-0040", projectName: "Northstar Servo Qualification", customer: "Northstar Aerospace", projectManager: "Jorge Morales", status: "Open", priority: "High", progress: 84, budget: 320000, spent: 268000, expectedEndDate: "2027-01-20" },
  { id: "PROJ-0039", projectName: "Rotterdam Warehouse Automation", customer: "Internal", projectManager: "David Okafor", status: "Open", priority: "Medium", progress: 42, budget: 210000, spent: 84500, expectedEndDate: "2027-04-15" },
  { id: "PROJ-0038", projectName: "ERP v15 Migration & Cutover", customer: "Internal", projectManager: "Marcus Chen", status: "Completed", priority: "High", progress: 100, budget: 140000, spent: 132800, expectedEndDate: "2026-12-10" },
];

export const initialTasks: Task[] = [
  { id: "TASK-0211", subject: "Complete thermal stress test on Mk-V housing", project: "Actuator Mk-V Production Rollout", assignee: "Liam O'Connor", priority: "Urgent", status: "Working", dueDate: "2026-12-27", hoursEst: 16 },
  { id: "TASK-0210", subject: "Finalize CNC G-code revision B", project: "Actuator Mk-V Production Rollout", assignee: "Jorge Morales", priority: "High", status: "Pending Review", dueDate: "2026-12-26", hoursEst: 8 },
  { id: "TASK-0209", subject: "Sign off Northstar FAA compliance packet", project: "Northstar Servo Qualification", assignee: "Elena Vance", priority: "High", status: "Open", dueDate: "2026-12-30", hoursEst: 6 },
  { id: "TASK-0208", subject: "Configure barcode scanners for Bay 4", project: "Rotterdam Warehouse Automation", assignee: "David Okafor", priority: "Medium", status: "Open", dueDate: "2027-01-08", hoursEst: 12 },
  { id: "TASK-0207", subject: "Audit Q4 WIP inventory valuation", project: "Actuator Mk-V Production Rollout", assignee: "Marcus Chen", priority: "High", status: "Working", dueDate: "2026-12-29", hoursEst: 10 },
  { id: "TASK-0206", subject: "Update supplier lead-time matrix", project: "Rotterdam Warehouse Automation", assignee: "David Okafor", priority: "Low", status: "Pending Review", dueDate: "2027-01-03", hoursEst: 5 },
  { id: "TASK-0205", subject: "Deliver final servo fatigue report", project: "Northstar Servo Qualification", assignee: "Chloe Park", priority: "High", status: "Completed", dueDate: "2026-12-18", hoursEst: 14 },
  { id: "TASK-0204", subject: "Reconcile opening chart of accounts", project: "ERP v15 Migration & Cutover", assignee: "Marcus Chen", priority: "Medium", status: "Completed", dueDate: "2026-12-08", hoursEst: 20 },
];

export const initialTimesheets: Timesheet[] = [
  { id: "TS-2026-0312", employeeName: "Chloe Park", project: "Actuator Mk-V Production Rollout", activityType: "Design & CAD", date: "2026-12-20", hours: 8.5, billable: true, status: "Submitted", docstatus: "Submitted" },
  { id: "TS-2026-0311", employeeName: "Jorge Morales", project: "Northstar Servo Qualification", activityType: "Line Setup", date: "2026-12-21", hours: 7.0, billable: true, status: "Submitted", docstatus: "Submitted" },
  { id: "TS-2026-0310", employeeName: "Liam O'Connor", project: "Actuator Mk-V Production Rollout", activityType: "QA Testing", date: "2026-12-22", hours: 6.5, billable: true, status: "Draft", docstatus: "Draft" },
  { id: "TS-2026-0309", employeeName: "David Okafor", project: "Rotterdam Warehouse Automation", activityType: "Vendor Coordination", date: "2026-12-22", hours: 4.0, billable: false, status: "Draft", docstatus: "Draft" },
];

export const initialBOMs: BOM[] = [
  { id: "BOM-ACT-MK4-001", itemCode: "ACT-MK4-001", itemName: "Robotic Actuator Assembly Mk-IV", quantity: 1, rawMaterialCost: 26800, operatingCost: 4400, totalCost: 31200, isDefault: true, isActive: true, componentsCount: 14 },
  { id: "BOM-SRV-TI-002", itemCode: "SRV-TI-002", itemName: "Titanium Servo Housing", quantity: 1, rawMaterialCost: 9850, operatingCost: 2600, totalCost: 12450, isDefault: true, isActive: true, componentsCount: 6 },
  { id: "BOM-CTL-IND-003", itemCode: "CTL-IND-003", itemName: "Industrial Relay Controller", quantity: 1, rawMaterialCost: 2190, operatingCost: 750, totalCost: 2940, isDefault: true, isActive: true, componentsCount: 9 },
  { id: "BOM-SUB-PCB-301", itemCode: "SUB-PCB-301", itemName: "Optical Encoder Control Board", quantity: 10, rawMaterialCost: 6200, operatingCost: 1400, totalCost: 7600, isDefault: true, isActive: true, componentsCount: 22 },
];

export const initialWorkOrders: WorkOrder[] = [
  { id: "MFG-WO-2026-0074", productionItem: "Robotic Actuator Assembly Mk-IV", bomNo: "BOM-ACT-MK4-001", qtyToManufacture: 6, qtyProduced: 4, warehouse: "WIP Assembly Floor - NTK", plannedStart: "2026-12-16", status: "In Process", docstatus: "Submitted" },
  { id: "MFG-WO-2026-0073", productionItem: "Titanium Servo Housing", bomNo: "BOM-SRV-TI-002", qtyToManufacture: 12, qtyProduced: 12, warehouse: "Finished Goods Austin - NTK", plannedStart: "2026-12-08", status: "Completed", docstatus: "Submitted" },
  { id: "MFG-WO-2026-0072", productionItem: "Industrial Relay Controller", bomNo: "BOM-CTL-IND-003", qtyToManufacture: 20, qtyProduced: 0, warehouse: "WIP Assembly Floor - NTK", plannedStart: "2026-12-27", status: "Not Started", docstatus: "Submitted" },
  { id: "MFG-WO-2026-0071", productionItem: "Optical Encoder Control Board", bomNo: "BOM-SUB-PCB-301", qtyToManufacture: 30, qtyProduced: 0, warehouse: "WIP Assembly Floor - NTK", plannedStart: "2027-01-04", status: "Draft", docstatus: "Draft" },
];

export const initialJobCards: JobCard[] = [
  { id: "PO-JOB-00412", workOrder: "MFG-WO-2026-0074", operation: "5-Axis CNC Machining", workstation: "Haas UMC-750 #1", employee: "Jorge Morales", timeRequiredHrs: 18, completedQty: 4, status: "Work In Progress" },
  { id: "PO-JOB-00411", workOrder: "MFG-WO-2026-0074", operation: "Cleanroom Calibration", workstation: "Optics Bench A", employee: "Liam O'Connor", timeRequiredHrs: 12, completedQty: 3, status: "Work In Progress" },
  { id: "PO-JOB-00410", workOrder: "MFG-WO-2026-0073", operation: "Surface Anodizing", workstation: "Anodize Tank 2", employee: "Jorge Morales", timeRequiredHrs: 10, completedQty: 12, status: "Completed" },
  { id: "PO-JOB-00409", workOrder: "MFG-WO-2026-0072", operation: "SMT Reflow Soldering", workstation: "PCB Line 1", employee: "Unassigned", timeRequiredHrs: 6, completedQty: 0, status: "Open" },
];

export const initialAssets: Asset[] = [
  { id: "ACC-ASS-2026-001", assetName: "Haas UMC-750 5-Axis CNC Mill", category: "Machinery", location: "Austin Plant — Bay 1", purchaseDate: "2023-04-12", grossPurchaseAmount: 245000, currentValue: 183750, depreciationMethod: "Straight Line", status: "Partially Depreciated", custodian: "Jorge Morales" },
  { id: "ACC-ASS-2026-002", assetName: "CMM Coordinate Measuring Machine", category: "Machinery", location: "QA Metrology Lab", purchaseDate: "2024-02-19", grossPurchaseAmount: 118000, currentValue: 96400, depreciationMethod: "Straight Line", status: "In Maintenance", custodian: "Liam O'Connor" },
  { id: "ACC-ASS-2026-003", assetName: "Kubernetes On-Prem Rack (Dell R760)", category: "IT Equipment", location: "Server Room B", purchaseDate: "2025-01-10", grossPurchaseAmount: 64000, currentValue: 51200, depreciationMethod: "Double Declining Balance", status: "Partially Depreciated", custodian: "Elena Vance" },
  { id: "ACC-ASS-2026-004", assetName: "Toyota Electric Forklift 8FBE", category: "Vehicles", location: "Austin Warehouse", purchaseDate: "2022-08-05", grossPurchaseAmount: 42000, currentValue: 21000, depreciationMethod: "Straight Line", status: "Partially Depreciated", custodian: "David Okafor" },
  { id: "ACC-ASS-2026-005", assetName: "Laser Welding Cell LWC-400", category: "Machinery", location: "Austin Plant — Bay 3", purchaseDate: "2026-10-02", grossPurchaseAmount: 192000, currentValue: 192000, depreciationMethod: "Straight Line", status: "Submitted", custodian: "Jorge Morales" },
];

export const initialAssetMaintenance: AssetMaintenance[] = [
  { id: "MNT-0031", assetName: "CMM Coordinate Measuring Machine", maintenanceType: "Calibration", dueDate: "2026-12-24", assignedTo: "Liam O'Connor", estimatedCost: 3400, status: "In Progress" },
  { id: "MNT-0030", assetName: "Haas UMC-750 5-Axis CNC Mill", maintenanceType: "Preventive", dueDate: "2027-01-10", assignedTo: "Jorge Morales", estimatedCost: 1850, status: "Planned" },
  { id: "MNT-0029", assetName: "Toyota Electric Forklift 8FBE", maintenanceType: "Repair", dueDate: "2026-12-15", assignedTo: "External Vendor", estimatedCost: 920, status: "Overdue" },
  { id: "MNT-0028", assetName: "Kubernetes On-Prem Rack (Dell R760)", maintenanceType: "Preventive", dueDate: "2026-12-05", assignedTo: "IT Ops", estimatedCost: 400, status: "Completed" },
];

export const initialSupportIssues: SupportIssue[] = [
  { id: "ISS-2026-0419", subject: "Encoder drift detected on Actuator unit #A419", customer: "Meridian Robotics Corp", priority: "Urgent", issueType: "Technical", assignedTo: "Chloe Park", raisedOn: "2026-12-22", slaStatus: "At Risk", status: "Open" },
  { id: "ISS-2026-0418", subject: "Request updated customs commercial invoice", customer: "Atlas Maritime Systems", priority: "High", issueType: "Billing", assignedTo: "Marcus Chen", raisedOn: "2026-12-21", slaStatus: "On Track", status: "Replied" },
  { id: "ISS-2026-0417", subject: "Delayed container tracking update (Rotterdam)", customer: "Helios Energy Grid", priority: "Medium", issueType: "Logistics", assignedTo: "David Okafor", raisedOn: "2026-12-19", slaStatus: "Breached", status: "On Hold" },
  { id: "ISS-2026-0416", subject: "API webhook payload schema for ERP sync", customer: "Cobalt Automation", priority: "Low", issueType: "Feature Request", assignedTo: "Elena Vance", raisedOn: "2026-12-17", slaStatus: "Fulfilled", status: "Resolved" },
  { id: "ISS-2026-0415", subject: "Replacement gasket kit inquiry", customer: "Vanguard MedTech", priority: "Medium", issueType: "Technical", assignedTo: "Liam O'Connor", raisedOn: "2026-12-14", slaStatus: "Fulfilled", status: "Closed" },
];

export const initialSLAs: SLA[] = [
  { id: "SLA-001", name: "Enterprise Platinum 24x7", priority: "Urgent", responseTimeHrs: 1, resolutionTimeHrs: 4, supportWindow: "24/7 Global", isDefault: false, enabled: true },
  { id: "SLA-002", name: "Standard Priority Support", priority: "High", responseTimeHrs: 4, resolutionTimeHrs: 16, supportWindow: "Mon–Fri 08:00–20:00", isDefault: true, enabled: true },
  { id: "SLA-003", name: "Business Standard", priority: "Medium", responseTimeHrs: 8, resolutionTimeHrs: 48, supportWindow: "Mon–Fri 09:00–18:00", isDefault: false, enabled: true },
  { id: "SLA-004", name: "Low Severity Queue", priority: "Low", responseTimeHrs: 24, resolutionTimeHrs: 120, supportWindow: "Mon–Fri 09:00–17:00", isDefault: false, enabled: true },
];

export const initialWarrantyClaims: WarrantyClaim[] = [
  { id: "WRN-2026-0019", customer: "Meridian Robotics Corp", itemName: "Robotic Actuator Assembly Mk-IV", serialNo: "SN-ACT4-8821", claimDate: "2026-12-22", warrantyStatus: "Under Warranty", status: "Open" },
  { id: "WRN-2026-0018", customer: "Northstar Aerospace", itemName: "Titanium Servo Housing", serialNo: "SN-SRV-3319", claimDate: "2026-12-11", warrantyStatus: "Extended", status: "Work In Progress" },
  { id: "WRN-2026-0017", customer: "Kestrel Logistics Ltd", itemName: "Industrial Relay Controller", serialNo: "SN-CTL-1024", claimDate: "2026-11-28", warrantyStatus: "Expired", status: "Closed" },
];
