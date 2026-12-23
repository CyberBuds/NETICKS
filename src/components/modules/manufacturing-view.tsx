"use client";

import React, { useState } from "react";
import { ClipboardCheck, Cog, Factory, Plus, Wrench } from "lucide-react";
import { useErp } from "@/lib/store/erp-store";
import { useToast } from "@/lib/store/toast-store";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Tabs } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { FormModal, type FormFieldConfig } from "@/components/shared/form-modal";
import { formatCurrency, formatDate, generateId, todayISO } from "@/lib/utils";
import type { BOM, JobCard, WorkOrder } from "@/lib/types/erp";

export function ManufacturingView() {
  const { db, addRecord, updateRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("work_orders");
  const [createOpen, setCreateOpen] = useState(false);

  const inProcess = db.workOrders.filter((w) => w.status === "In Process").length;
  const totalProduced = db.workOrders.reduce((s, w) => s + w.qtyProduced, 0);

  const woCols: ColumnDef<WorkOrder>[] = [
    { key: "id", label: "Work Order", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "productionItem", label: "Item to Manufacture", render: (r) => <span className="font-medium">{r.productionItem}</span> },
    { key: "bomNo", label: "BOM", render: (r) => <span className="font-mono text-xs">{r.bomNo}</span> },
    {
      key: "qtyProduced",
      label: "Progress",
      render: (r) => {
        const pct = r.qtyToManufacture > 0 ? Math.round((r.qtyProduced / r.qtyToManufacture) * 100) : 0;
        return (
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-14 rounded-full bg-[var(--surface-muted)] overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
            </div>
            <span className="tabular-nums text-[11px]">{r.qtyProduced}/{r.qtyToManufacture}</span>
          </div>
        );
      },
    },
    { key: "plannedStart", label: "Planned Start", render: (r) => formatDate(r.plannedStart) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const bomCols: ColumnDef<BOM>[] = [
    { key: "id", label: "BOM ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "itemName", label: "Finished Item", render: (r) => <span className="font-medium">{r.itemName}</span> },
    { key: "componentsCount", label: "Components", align: "right" },
    { key: "rawMaterialCost", label: "Material Cost", align: "right", render: (r) => formatCurrency(r.rawMaterialCost) },
    { key: "operatingCost", label: "Operating Cost", align: "right", render: (r) => formatCurrency(r.operatingCost) },
    { key: "totalCost", label: "Total Cost", align: "right", render: (r) => <span className="font-semibold">{formatCurrency(r.totalCost)}</span> },
    { key: "isDefault", label: "Default", render: (r) => <Badge tone={r.isDefault ? "green" : "slate"}>{r.isDefault ? "Default" : "Alt"}</Badge> },
  ];

  const jcCols: ColumnDef<JobCard>[] = [
    { key: "id", label: "Job Card", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "workOrder", label: "Work Order", render: (r) => <span className="font-mono text-xs">{r.workOrder}</span> },
    { key: "operation", label: "Operation", render: (r) => <span className="font-medium">{r.operation}</span> },
    { key: "workstation", label: "Workstation" },
    { key: "employee", label: "Operator" },
    { key: "timeRequiredHrs", label: "Hours", align: "right" },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const fields: FormFieldConfig[] =
    tab === "work_orders"
      ? [
          { name: "productionItem", label: "Production Item", type: "select", options: db.boms.map((b) => b.itemName), required: true },
          { name: "bomNo", label: "BOM", type: "select", options: db.boms.map((b) => b.id), required: true },
          { name: "qtyToManufacture", label: "Qty to Manufacture", type: "number", required: true, defaultValue: 5 },
          { name: "warehouse", label: "WIP Warehouse", type: "select", options: db.warehouses.map((w) => w.name) },
          { name: "plannedStart", label: "Planned Start Date", type: "date", defaultValue: todayISO() },
        ]
      : [
          { name: "itemCode", label: "Item Code", type: "text", required: true, placeholder: "ACT-MK5-001" },
          { name: "itemName", label: "Item Name", type: "text", required: true },
          { name: "rawMaterialCost", label: "Material Cost (USD)", type: "number", required: true },
          { name: "operatingCost", label: "Operating Cost (USD)", type: "number", required: true },
          { name: "componentsCount", label: "Components Count", type: "number", defaultValue: 8 },
        ];

  const handleCreate = (v: Record<string, string | number>) => {
    if (tab === "work_orders") {
      addRecord("workOrders", {
        id: generateId("MFG-WO", db.workOrders.length + 74),
        productionItem: String(v.productionItem),
        bomNo: String(v.bomNo),
        qtyToManufacture: Number(v.qtyToManufacture),
        qtyProduced: 0,
        warehouse: String(v.warehouse),
        plannedStart: String(v.plannedStart),
        status: "Draft",
        docstatus: "Draft",
      });
    } else {
      const mat = Number(v.rawMaterialCost);
      const op = Number(v.operatingCost);
      addRecord("boms", {
        id: `BOM-${String(v.itemCode).toUpperCase()}`,
        itemCode: String(v.itemCode),
        itemName: String(v.itemName),
        quantity: 1,
        rawMaterialCost: mat,
        operatingCost: op,
        totalCost: mat + op,
        isDefault: false,
        isActive: true,
        componentsCount: Number(v.componentsCount || 1),
      });
    }
    toast({ title: "Manufacturing record created", variant: "success" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manufacturing"
        description="Bill of Materials (BOM), shop-floor work orders, and workstation job cards"
        actions={
          tab !== "job_cards" ? (
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              New {tab === "work_orders" ? "Work Order" : "BOM"}
            </Button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Work Orders" value={inProcess} sublabel="Running on assembly floor" icon={<Factory className="h-4 w-4" />} />
        <StatCard label="Units Produced" value={totalProduced} delta="9.4%" deltaPositive icon={<ClipboardCheck className="h-4 w-4" />} />
        <StatCard label="Active BOMs" value={db.boms.length} sublabel="Default & alternate recipes" icon={<Cog className="h-4 w-4" />} />
        <StatCard label="Open Job Cards" value={db.jobCards.filter((j) => j.status !== "Completed").length} icon={<Wrench className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "work_orders", label: "Work Orders", count: db.workOrders.length },
          { id: "boms", label: "Bill of Materials", count: db.boms.length },
          { id: "job_cards", label: "Job Cards", count: db.jobCards.length },
        ]}
      />

      {tab === "work_orders" && (
        <DataTable
          data={db.workOrders}
          columns={woCols}
          statusKey="status"
          exportFilename="work-orders"
          actions={(row) =>
            row.status === "In Process" ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  updateRecord("workOrders", row.id, { status: "Completed", qtyProduced: row.qtyToManufacture });
                  toast({ title: `${row.id} marked Completed`, variant: "success" });
                }}
              >
                Complete
              </Button>
            ) : row.docstatus === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("workOrders", row.id, { docstatus: "Submitted", status: "Not Started" });
                  toast({ title: `${row.id} released to floor`, variant: "success" });
                }}
              >
                Release
              </Button>
            ) : null
          }
        />
      )}
      {tab === "boms" && <DataTable data={db.boms} columns={bomCols} exportFilename="boms" />}
      {tab === "job_cards" && (
        <DataTable
          data={db.jobCards}
          columns={jcCols}
          statusKey="status"
          exportFilename="job-cards"
          actions={(row) =>
            row.status !== "Completed" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("jobCards", row.id, { status: "Completed" });
                  toast({ title: `${row.id} completed`, variant: "success" });
                }}
              >
                Finish
              </Button>
            ) : null
          }
        />
      )}

      <FormModal open={createOpen} onClose={() => setCreateOpen(false)} title={`New ${tab === "work_orders" ? "Work Order" : "BOM"}`} fields={fields} onSubmit={handleCreate} />
    </div>
  );
}
