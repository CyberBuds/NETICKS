"use client";

import React, { useState } from "react";
import { Boxes, Plus, ShieldAlert, TrendingDown, Wrench } from "lucide-react";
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
import type { Asset, AssetMaintenance } from "@/lib/types/erp";

export function AssetsView() {
  const { db, addRecord, updateRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("register");
  const [createOpen, setCreateOpen] = useState(false);

  const grossValue = db.assets.reduce((s, a) => s + a.grossPurchaseAmount, 0);
  const netValue = db.assets.reduce((s, a) => s + a.currentValue, 0);
  const depAccum = grossValue - netValue;
  const overdueMnt = db.assetMaintenance.filter((m) => m.status === "Overdue").length;

  const assetCols: ColumnDef<Asset>[] = [
    { key: "id", label: "Asset ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "assetName", label: "Asset Name", render: (r) => <span className="font-medium">{r.assetName}</span> },
    { key: "category", label: "Category" },
    { key: "location", label: "Location" },
    { key: "grossPurchaseAmount", label: "Gross Value", align: "right", render: (r) => formatCurrency(r.grossPurchaseAmount) },
    { key: "currentValue", label: "Book Value", align: "right", render: (r) => <span className="font-semibold">{formatCurrency(r.currentValue)}</span> },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const mntCols: ColumnDef<AssetMaintenance>[] = [
    { key: "id", label: "Schedule ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "assetName", label: "Asset", render: (r) => <span className="font-medium">{r.assetName}</span> },
    { key: "maintenanceType", label: "Type" },
    { key: "dueDate", label: "Due Date", render: (r) => formatDate(r.dueDate) },
    { key: "assignedTo", label: "Assigned To" },
    { key: "estimatedCost", label: "Est. Cost", align: "right", render: (r) => formatCurrency(r.estimatedCost) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const fields: FormFieldConfig[] =
    tab === "register"
      ? [
          { name: "assetName", label: "Asset Name", type: "text", required: true },
          { name: "category", label: "Category", type: "select", options: ["Machinery", "IT Equipment", "Vehicles", "Furniture", "Buildings"] },
          { name: "location", label: "Location", type: "text", required: true, placeholder: "Austin Plant — Bay 2" },
          { name: "purchaseDate", label: "Purchase Date", type: "date", defaultValue: todayISO() },
          { name: "grossPurchaseAmount", label: "Purchase Amount (USD)", type: "number", required: true },
          { name: "depreciationMethod", label: "Depreciation Method", type: "select", options: ["Straight Line", "Double Declining Balance"] },
          { name: "custodian", label: "Custodian", type: "text", defaultValue: "Jorge Morales" },
        ]
      : [
          { name: "assetName", label: "Asset", type: "select", options: db.assets.map((a) => a.assetName) },
          { name: "maintenanceType", label: "Type", type: "select", options: ["Preventive", "Calibration", "Repair"] },
          { name: "dueDate", label: "Due Date", type: "date", defaultValue: todayISO() },
          { name: "assignedTo", label: "Assigned To", type: "text", required: true },
          { name: "estimatedCost", label: "Estimated Cost (USD)", type: "number", required: true },
        ];

  const handleCreate = (v: Record<string, string | number>) => {
    if (tab === "register") {
      const amount = Number(v.grossPurchaseAmount);
      addRecord("assets", {
        id: generateId("ACC-ASS", db.assets.length + 1),
        assetName: String(v.assetName),
        category: v.category as Asset["category"],
        location: String(v.location),
        purchaseDate: String(v.purchaseDate),
        grossPurchaseAmount: amount,
        currentValue: amount,
        depreciationMethod: v.depreciationMethod as Asset["depreciationMethod"],
        status: "Submitted",
        custodian: String(v.custodian || "Operations"),
      });
    } else {
      addRecord("assetMaintenance", {
        id: `MNT-${String(db.assetMaintenance.length + 32).padStart(4, "0")}`,
        assetName: String(v.assetName),
        maintenanceType: v.maintenanceType as AssetMaintenance["maintenanceType"],
        dueDate: String(v.dueDate),
        assignedTo: String(v.assignedTo),
        estimatedCost: Number(v.estimatedCost),
        status: "Planned",
      });
    }
    toast({ title: "Asset record created", variant: "success" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assets & Maintenance"
        description="Fixed asset register, accumulated depreciation, and preventive maintenance schedules"
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New {tab === "register" ? "Asset" : "Maintenance"}
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Gross Asset Value" value={formatCurrency(grossValue)} icon={<Boxes className="h-4 w-4" />} />
        <StatCard label="Current Book Value" value={formatCurrency(netValue)} sublabel={`${db.assets.length} registered assets`} icon={<Wrench className="h-4 w-4" />} />
        <StatCard label="Accum. Depreciation" value={formatCurrency(depAccum)} icon={<TrendingDown className="h-4 w-4" />} />
        <StatCard label="Overdue Maintenance" value={overdueMnt} deltaPositive={overdueMnt === 0} icon={<ShieldAlert className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "register", label: "Asset Register", count: db.assets.length },
          { id: "maintenance", label: "Maintenance Schedule", count: db.assetMaintenance.length },
        ]}
      />

      {tab === "register" ? (
        <DataTable data={db.assets} columns={assetCols} statusKey="status" exportFilename="assets" />
      ) : (
        <DataTable
          data={db.assetMaintenance}
          columns={mntCols}
          statusKey="status"
          exportFilename="asset-maintenance"
          actions={(row) =>
            row.status !== "Completed" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("assetMaintenance", row.id, { status: "Completed" });
                  toast({ title: `${row.id} marked completed`, variant: "success" });
                }}
              >
                Complete
              </Button>
            ) : null
          }
        />
      )}

      <FormModal open={createOpen} onClose={() => setCreateOpen(false)} title={`New ${tab === "register" ? "Asset" : "Maintenance Task"}`} fields={fields} onSubmit={handleCreate} />
    </div>
  );
}
