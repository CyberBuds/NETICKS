"use client";

import React, { useState } from "react";
import { CalendarCheck, CalendarClock, Check, Plus, Users, Wallet, X } from "lucide-react";
import { useErp } from "@/lib/store/erp-store";
import { useToast } from "@/lib/store/toast-store";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Tabs } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { FormModal, type FormFieldConfig } from "@/components/shared/form-modal";
import { RecordDrawer } from "@/components/shared/record-drawer";
import { formatCurrency, formatDate, generateId, todayISO } from "@/lib/utils";
import type { AttendanceRecord, Employee, LeaveApplication, SalarySlip } from "@/lib/types/erp";

export function HrView() {
  const { db, addRecord, updateRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("employees");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedSlip, setSelectedSlip] = useState<SalarySlip | null>(null);

  const presentToday = db.attendance.filter(
    (a) => a.status === "Present" || a.status === "Work From Home"
  ).length;
  const openLeaves = db.leaveApplications.filter((l) => l.status === "Open").length;
  const monthlyPayroll = db.salarySlips.reduce((s, p) => s + p.netPay, 0);

  const empCols: ColumnDef<Employee>[] = [
    { key: "id", label: "Emp ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "fullName", label: "Employee", render: (r) => <span className="font-medium">{r.fullName}</span> },
    { key: "designation", label: "Designation" },
    { key: "department", label: "Department" },
    { key: "dateOfJoining", label: "Joined", render: (r) => formatDate(r.dateOfJoining) },
    { key: "salary", label: "Annual Salary", align: "right", render: (r) => formatCurrency(r.salary) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const attCols: ColumnDef<AttendanceRecord>[] = [
    { key: "employeeName", label: "Employee", render: (r) => <span className="font-medium">{r.employeeName}</span> },
    { key: "department", label: "Department" },
    { key: "date", label: "Date", render: (r) => formatDate(r.date) },
    { key: "checkIn", label: "Check In" },
    { key: "checkOut", label: "Check Out" },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const leaveCols: ColumnDef<LeaveApplication>[] = [
    { key: "id", label: "ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "employeeName", label: "Employee", render: (r) => <span className="font-medium">{r.employeeName}</span> },
    { key: "leaveType", label: "Type" },
    { key: "fromDate", label: "From", render: (r) => formatDate(r.fromDate) },
    { key: "toDate", label: "To", render: (r) => formatDate(r.toDate) },
    { key: "totalDays", label: "Days", align: "right" },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const slipCols: ColumnDef<SalarySlip>[] = [
    { key: "id", label: "Slip ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "employeeName", label: "Employee", render: (r) => <span className="font-medium">{r.employeeName}</span> },
    { key: "department", label: "Department" },
    { key: "period", label: "Period" },
    { key: "grossPay", label: "Gross Pay", align: "right", render: (r) => formatCurrency(r.grossPay) },
    { key: "deductions", label: "Deductions", align: "right", render: (r) => formatCurrency(r.deductions) },
    { key: "netPay", label: "Net Pay", align: "right", render: (r) => <span className="font-semibold">{formatCurrency(r.netPay)}</span> },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const fields: FormFieldConfig[] =
    tab === "employees"
      ? [
          { name: "fullName", label: "Full Name", type: "text", required: true },
          { name: "designation", label: "Designation", type: "text", required: true },
          { name: "department", label: "Department", type: "select", options: ["Executive", "Finance", "Sales & CRM", "Procurement", "Engineering", "Manufacturing", "Quality", "Human Resources"] },
          { name: "email", label: "Work Email", type: "email", required: true },
          { name: "salary", label: "Annual Salary (USD)", type: "number", required: true },
          { name: "employmentType", label: "Employment Type", type: "select", options: ["Full-time", "Part-time", "Contract"] },
        ]
      : [
          { name: "employeeName", label: "Employee", type: "select", options: db.employees.map((e) => e.fullName) },
          { name: "leaveType", label: "Leave Type", type: "select", options: ["Annual Leave", "Sick Leave", "Casual Leave", "Parental Leave"] },
          { name: "fromDate", label: "From Date", type: "date", defaultValue: todayISO() },
          { name: "toDate", label: "To Date", type: "date", defaultValue: todayISO() },
          { name: "totalDays", label: "Total Days", type: "number", defaultValue: 1 },
          { name: "reason", label: "Reason", type: "textarea", required: true },
        ];

  const handleCreate = (v: Record<string, string | number>) => {
    if (tab === "employees") {
      addRecord("employees", {
        id: `EMP-${String(db.employees.length + 1).padStart(3, "0")}`,
        fullName: String(v.fullName),
        designation: String(v.designation),
        department: String(v.department),
        email: String(v.email),
        dateOfJoining: todayISO(),
        salary: Number(v.salary),
        employmentType: v.employmentType as Employee["employmentType"],
        status: "Active",
      });
    } else {
      const emp = db.employees.find((e) => e.fullName === String(v.employeeName));
      addRecord("leaveApplications", {
        id: generateId("HR-LAP", db.leaveApplications.length + 47),
        employeeName: String(v.employeeName),
        department: emp?.department ?? "Operations",
        leaveType: v.leaveType as LeaveApplication["leaveType"],
        fromDate: String(v.fromDate),
        toDate: String(v.toDate),
        totalDays: Number(v.totalDays || 1),
        reason: String(v.reason),
        status: "Open",
      });
    }
    toast({ title: "HR record created", variant: "success" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="HR & Payroll"
        description="Employee directory, daily attendance, leave approvals, and monthly salary slips"
        actions={
          tab === "employees" || tab === "leaves" ? (
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              New {tab === "employees" ? "Employee" : "Leave Request"}
            </Button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Headcount" value={db.employees.length} sublabel="Across 8 departments" icon={<Users className="h-4 w-4" />} />
        <StatCard label="Present / Remote Today" value={presentToday} sublabel={`Out of ${db.attendance.length} logged`} icon={<CalendarCheck className="h-4 w-4" />} />
        <StatCard label="Open Leave Requests" value={openLeaves} deltaPositive={openLeaves === 0} icon={<CalendarClock className="h-4 w-4" />} />
        <StatCard label="Dec Payroll Run (Net)" value={formatCurrency(monthlyPayroll)} icon={<Wallet className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "employees", label: "Employees", count: db.employees.length },
          { id: "attendance", label: "Attendance", count: db.attendance.length },
          { id: "leaves", label: "Leave Applications", count: db.leaveApplications.length },
          { id: "payroll", label: "Salary Slips", count: db.salarySlips.length },
        ]}
      />

      {tab === "employees" && <DataTable data={db.employees} columns={empCols} statusKey="status" exportFilename="employees" />}
      {tab === "attendance" && <DataTable data={db.attendance} columns={attCols} statusKey="status" exportFilename="attendance" />}
      {tab === "leaves" && (
        <DataTable
          data={db.leaveApplications}
          columns={leaveCols}
          statusKey="status"
          exportFilename="leave-applications"
          actions={(row) =>
            row.status === "Open" ? (
              <>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    updateRecord("leaveApplications", row.id, { status: "Approved" });
                    toast({ title: `Approved ${row.employeeName}'s leave`, variant: "success" });
                  }}
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-rose-600"
                  onClick={() => {
                    updateRecord("leaveApplications", row.id, { status: "Rejected" });
                    toast({ title: `Rejected ${row.id}`, variant: "warning" });
                  }}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </>
            ) : null
          }
        />
      )}
      {tab === "payroll" && (
        <DataTable
          data={db.salarySlips}
          columns={slipCols}
          statusKey="status"
          exportFilename="salary-slips"
          onRowClick={setSelectedSlip}
          actions={(row) =>
            row.status === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("salarySlips", row.id, { status: "Submitted", docstatus: "Submitted" });
                  toast({ title: `${row.id} submitted`, variant: "success" });
                }}
              >
                Submit
              </Button>
            ) : row.status === "Submitted" ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  updateRecord("salarySlips", row.id, { status: "Paid" });
                  toast({ title: `${row.id} paid`, variant: "success" });
                }}
              >
                Pay
              </Button>
            ) : null
          }
        />
      )}

      <FormModal open={createOpen} onClose={() => setCreateOpen(false)} title={`New ${tab === "employees" ? "Employee" : "Leave Application"}`} fields={fields} onSubmit={handleCreate} />

      {selectedSlip && (
        <RecordDrawer
          open={Boolean(selectedSlip)}
          onClose={() => setSelectedSlip(null)}
          title={selectedSlip.employeeName}
          docId={selectedSlip.id}
          docType="Salary Slip"
          status={selectedSlip.status}
          docstatus={selectedSlip.docstatus}
          companyName={db.company.name}
          fields={[
            { label: "Employee", value: selectedSlip.employeeName },
            { label: "Department", value: selectedSlip.department },
            { label: "Payroll Period", value: selectedSlip.period },
            { label: "Gross Pay", value: formatCurrency(selectedSlip.grossPay) },
            { label: "Deductions", value: formatCurrency(selectedSlip.deductions) },
            { label: "Net Pay", value: formatCurrency(selectedSlip.netPay) },
          ]}
          onSubmit={() => {
            updateRecord("salarySlips", selectedSlip.id, { status: "Submitted", docstatus: "Submitted" });
            setSelectedSlip({ ...selectedSlip, status: "Submitted", docstatus: "Submitted" });
            toast({ title: `${selectedSlip.id} submitted`, variant: "success" });
          }}
        />
      )}
    </div>
  );
}
