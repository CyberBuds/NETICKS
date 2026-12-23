"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, HeadphonesIcon, Plus, ShieldCheck } from "lucide-react";
import { useErp } from "@/lib/store/erp-store";
import { useToast } from "@/lib/store/toast-store";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Tabs } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { FormModal, type FormFieldConfig } from "@/components/shared/form-modal";
import { formatDate, generateId, todayISO } from "@/lib/utils";
import type { SLA, SupportIssue, WarrantyClaim } from "@/lib/types/erp";

export function SupportView() {
  const { db, addRecord, updateRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("issues");
  const [createOpen, setCreateOpen] = useState(false);

  const openIssues = db.supportIssues.filter((i) => i.status !== "Closed" && i.status !== "Resolved").length;
  const breached = db.supportIssues.filter((i) => i.slaStatus === "Breached" || i.slaStatus === "At Risk").length;
  const resolved = db.supportIssues.filter((i) => i.status === "Resolved" || i.status === "Closed").length;

  const issueCols: ColumnDef<SupportIssue>[] = [
    { key: "id", label: "Issue ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "subject", label: "Subject", render: (r) => <span className="font-medium max-w-[260px] truncate block">{r.subject}</span> },
    { key: "customer", label: "Customer" },
    { key: "priority", label: "Priority", render: (r) => <Badge>{r.priority}</Badge> },
    { key: "slaStatus", label: "SLA", render: (r) => <Badge dot>{r.slaStatus}</Badge> },
    { key: "assignedTo", label: "Agent" },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const slaCols: ColumnDef<SLA>[] = [
    { key: "name", label: "SLA Policy", render: (r) => <span className="font-medium">{r.name}</span> },
    { key: "priority", label: "Priority", render: (r) => <Badge>{r.priority}</Badge> },
    { key: "responseTimeHrs", label: "First Response", align: "right", render: (r) => `${r.responseTimeHrs}h` },
    { key: "resolutionTimeHrs", label: "Resolution", align: "right", render: (r) => `${r.resolutionTimeHrs}h` },
    { key: "supportWindow", label: "Window" },
    { key: "enabled", label: "State", render: (r) => <Badge tone={r.enabled ? "green" : "red"}>{r.enabled ? "Enabled" : "Disabled"}</Badge> },
  ];

  const warrantyCols: ColumnDef<WarrantyClaim>[] = [
    { key: "id", label: "Claim ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "customer", label: "Customer", render: (r) => <span className="font-medium">{r.customer}</span> },
    { key: "itemName", label: "Item" },
    { key: "serialNo", label: "Serial #", render: (r) => <span className="font-mono text-xs">{r.serialNo}</span> },
    { key: "claimDate", label: "Claim Date", render: (r) => formatDate(r.claimDate) },
    { key: "warrantyStatus", label: "Coverage", render: (r) => <Badge dot>{r.warrantyStatus}</Badge> },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const fields: FormFieldConfig[] = [
    { name: "subject", label: "Issue Subject", type: "text", required: true, fullWidth: true },
    { name: "customer", label: "Customer", type: "select", options: db.customers.map((c) => c.name) },
    { name: "priority", label: "Priority", type: "select", options: ["Urgent", "High", "Medium", "Low"] },
    { name: "issueType", label: "Type", type: "select", options: ["Technical", "Billing", "Logistics", "Bug", "Feature Request"] },
    { name: "assignedTo", label: "Assigned Agent", type: "select", options: db.employees.map((e) => e.fullName) },
  ];

  const handleCreate = (v: Record<string, string | number>) => {
    addRecord("supportIssues", {
      id: generateId("ISS", db.supportIssues.length + 419),
      subject: String(v.subject),
      customer: String(v.customer),
      priority: v.priority as SupportIssue["priority"],
      issueType: v.issueType as SupportIssue["issueType"],
      assignedTo: String(v.assignedTo),
      raisedOn: todayISO(),
      slaStatus: "On Track",
      status: "Open",
    });
    toast({ title: "Support issue created", variant: "success" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support & Helpdesk"
        description="Customer tickets, SLA response targets, and hardware warranty claims"
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New Ticket
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Open Tickets" value={openIssues} icon={<HeadphonesIcon className="h-4 w-4" />} />
        <StatCard label="SLA At Risk / Breached" value={breached} deltaPositive={breached === 0} icon={<AlertCircle className="h-4 w-4" />} />
        <StatCard label="Resolved / Closed" value={resolved} icon={<CheckCircle2 className="h-4 w-4" />} />
        <StatCard label="Active SLAs" value={db.slas.filter((s) => s.enabled).length} icon={<ShieldCheck className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "issues", label: "Helpdesk Issues", count: db.supportIssues.length },
          { id: "slas", label: "SLA Policies", count: db.slas.length },
          { id: "warranties", label: "Warranty Claims", count: db.warrantyClaims.length },
        ]}
      />

      {tab === "issues" && (
        <DataTable
          data={db.supportIssues}
          columns={issueCols}
          statusKey="status"
          exportFilename="support-issues"
          actions={(row) =>
            row.status !== "Resolved" && row.status !== "Closed" ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  updateRecord("supportIssues", row.id, { status: "Resolved", slaStatus: "Fulfilled" });
                  toast({ title: `${row.id} marked Resolved`, variant: "success" });
                }}
              >
                Resolve
              </Button>
            ) : null
          }
        />
      )}
      {tab === "slas" && <DataTable data={db.slas} columns={slaCols} exportFilename="slas" />}
      {tab === "warranties" && <DataTable data={db.warrantyClaims} columns={warrantyCols} statusKey="status" exportFilename="warranty-claims" />}

      <FormModal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Support Ticket" fields={fields} onSubmit={handleCreate} />
    </div>
  );
}
