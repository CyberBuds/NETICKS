"use client";

import React, { useState } from "react";
import { AlertTriangle, ArrowLeftRight, Package, Plus, Truck, Warehouse } from "lucide-react";
import { useErp } from "@/lib/store/erp-store";
import { useToast } from "@/lib/store/toast-store";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Tabs } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { FormModal, type FormFieldConfig } from "@/components/shared/form-modal";
import { formatCurrency, formatDate, generateId, todayISO } from "@/lib/utils";
import type { DeliveryNote, Item, StockEntry } from "@/lib/types/erp";

export function StockView() {
  const { db, addRecord, updateRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("items");
  const [createOpen, setCreateOpen] = useState(false);

  const totalStockVal = db.warehouses.reduce((s, w) => s + w.stockValue, 0);
  const lowCount = db.items.filter((i) => i.status === "Low Stock" || i.status === "Out of Stock").length;

  const itemCols: ColumnDef<Item>[] = [
    { key: "itemCode", label: "Item Code", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.itemCode}</span> },
    { key: "itemName", label: "Item Name", render: (r) => <span className="font-medium">{r.itemName}</span> },
    { key: "itemGroup", label: "Group" },
    { key: "qtyInHand", label: "Qty On Hand", align: "right", render: (r) => <span className="font-semibold tabular-nums">{r.qtyInHand} {r.uom}</span> },
    { key: "reorderLevel", label: "Reorder Lvl", align: "right" },
    { key: "valuationRate", label: "Valuation Rate", align: "right", render: (r) => formatCurrency(r.valuationRate) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const entryCols: ColumnDef<StockEntry>[] = [
    { key: "id", label: "Entry ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "purpose", label: "Purpose", render: (r) => <Badge tone="blue">{r.purpose}</Badge> },
    { key: "itemName", label: "Item", render: (r) => <span className="font-medium">{r.itemName}</span> },
    { key: "fromWarehouse", label: "Source" },
    { key: "toWarehouse", label: "Target" },
    { key: "qty", label: "Qty", align: "right" },
    { key: "totalAmount", label: "Value", align: "right", render: (r) => formatCurrency(r.totalAmount) },
    { key: "docstatus", label: "Docstatus", render: (r) => <Badge dot>{r.docstatus}</Badge> },
  ];

  const dnCols: ColumnDef<DeliveryNote>[] = [
    { key: "id", label: "DN ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "customer", label: "Customer", render: (r) => <span className="font-medium">{r.customer}</span> },
    { key: "postingDate", label: "Date", render: (r) => formatDate(r.postingDate) },
    { key: "trackingNo", label: "Tracking #" },
    { key: "totalQty", label: "Qty", align: "right" },
    { key: "grandTotal", label: "Value", align: "right", render: (r) => formatCurrency(r.grandTotal) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const fields: FormFieldConfig[] =
    tab === "items"
      ? [
          { name: "itemCode", label: "Item Code", type: "text", required: true, placeholder: "SKU-2026-01" },
          { name: "itemName", label: "Item Name", type: "text", required: true },
          { name: "itemGroup", label: "Group", type: "select", options: ["Products", "Raw Material", "Sub Assemblies", "Consumables", "Services"] },
          { name: "uom", label: "UOM", type: "text", defaultValue: "Nos" },
          { name: "standardRate", label: "Selling Rate (USD)", type: "number", required: true },
          { name: "valuationRate", label: "Valuation Rate (USD)", type: "number", required: true },
          { name: "qtyInHand", label: "Opening Qty", type: "number", defaultValue: 0 },
          { name: "reorderLevel", label: "Reorder Level", type: "number", defaultValue: 10 },
          { name: "warehouse", label: "Default Warehouse", type: "select", options: db.warehouses.map((w) => w.name) },
        ]
      : tab === "stock_entries"
      ? [
          { name: "purpose", label: "Purpose", type: "select", options: ["Material Receipt", "Material Issue", "Material Transfer", "Manufacture"] },
          { name: "itemName", label: "Item", type: "select", options: db.items.map((i) => i.itemName) },
          { name: "fromWarehouse", label: "Source Warehouse", type: "select", options: ["External Supplier", ...db.warehouses.map((w) => w.name)] },
          { name: "toWarehouse", label: "Target Warehouse", type: "select", options: db.warehouses.map((w) => w.name) },
          { name: "qty", label: "Quantity", type: "number", required: true },
          { name: "totalAmount", label: "Total Value (USD)", type: "number", required: true },
        ]
      : [
          { name: "customer", label: "Customer", type: "select", options: db.customers.map((c) => c.name), required: true },
          { name: "warehouse", label: "Source Warehouse", type: "select", options: db.warehouses.map((w) => w.name) },
          { name: "trackingNo", label: "Carrier Tracking #", type: "text", placeholder: "FX-100291" },
          { name: "totalQty", label: "Total Qty", type: "number", required: true },
          { name: "grandTotal", label: "Value (USD)", type: "number", required: true },
        ];

  const handleCreate = (v: Record<string, string | number>) => {
    if (tab === "items") {
      const qty = Number(v.qtyInHand || 0);
      const reorder = Number(v.reorderLevel || 0);
      addRecord("items", {
        id: `ITM-${String(db.items.length + 1).padStart(3, "0")}`,
        itemCode: String(v.itemCode),
        itemName: String(v.itemName),
        itemGroup: v.itemGroup as Item["itemGroup"],
        uom: String(v.uom || "Nos"),
        standardRate: Number(v.standardRate),
        valuationRate: Number(v.valuationRate),
        qtyInHand: qty,
        reorderLevel: reorder,
        warehouse: String(v.warehouse),
        status: qty <= 0 ? "Out of Stock" : qty <= reorder ? "Low Stock" : "Active",
      });
    } else if (tab === "stock_entries") {
      addRecord("stockEntries", {
        id: generateId("MAT-STE", db.stockEntries.length + 192),
        purpose: v.purpose as StockEntry["purpose"],
        postingDate: todayISO(),
        fromWarehouse: String(v.fromWarehouse),
        toWarehouse: String(v.toWarehouse),
        itemName: String(v.itemName),
        qty: Number(v.qty),
        totalAmount: Number(v.totalAmount),
        docstatus: "Draft",
      });
    } else {
      addRecord("deliveryNotes", {
        id: generateId("MAT-DN", db.deliveryNotes.length + 104),
        customer: String(v.customer),
        postingDate: todayISO(),
        warehouse: String(v.warehouse),
        trackingNo: String(v.trackingNo || "Pending Label"),
        totalQty: Number(v.totalQty),
        grandTotal: Number(v.grandTotal),
        status: "Draft",
        docstatus: "Draft",
      });
    }
    toast({ title: "Inventory record saved", variant: "success" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Stock & Inventory"
        description="Item master, warehouse utilization, stock ledger entries, and delivery notes"
        actions={
          tab !== "warehouses" ? (
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              New {tab === "items" ? "Item" : tab === "stock_entries" ? "Stock Entry" : "Delivery Note"}
            </Button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Valuation" value={formatCurrency(totalStockVal)} icon={<Package className="h-4 w-4" />} />
        <StatCard label="Active Warehouses" value={db.warehouses.length} sublabel="US & EU logistics hubs" icon={<Warehouse className="h-4 w-4" />} />
        <StatCard label="Low / Out of Stock" value={lowCount} delta={lowCount > 0 ? "Action needed" : "Healthy"} deltaPositive={lowCount === 0} icon={<AlertTriangle className="h-4 w-4" />} />
        <StatCard label="Stock Movements" value={db.stockEntries.length} sublabel="Receipts, transfers & issues" icon={<ArrowLeftRight className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "items", label: "Items", count: db.items.length },
          { id: "warehouses", label: "Warehouses", count: db.warehouses.length },
          { id: "stock_entries", label: "Stock Entries", count: db.stockEntries.length },
          { id: "delivery_notes", label: "Delivery Notes", count: db.deliveryNotes.length },
        ]}
      />

      {tab === "items" && (
        <DataTable data={db.items} columns={itemCols} statusKey="status" exportFilename="items" />
      )}

      {tab === "warehouses" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {db.warehouses.map((wh) => (
            <Card key={wh.id}>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">{wh.name}</p>
                    <p className="text-xs text-[var(--muted)]">{wh.city} • {wh.warehouseType}</p>
                  </div>
                  <Badge tone="blue">{wh.itemCount} SKUs</Badge>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[var(--muted)]">Capacity Used</span>
                    <span className="font-semibold tabular-nums">{wh.capacityPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--surface-muted)] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${wh.capacityPct > 80 ? "bg-amber-500" : "bg-gradient-to-r from-[#ee3a7d] via-[#a833c7] to-[#6b21a8]"}`}
                      style={{ width: `${wh.capacityPct}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] text-xs">
                  <span className="text-[var(--muted)] flex items-center gap-1"><Truck className="h-3.5 w-3.5" /> Stock Valuation</span>
                  <span className="font-semibold tabular-nums">{formatCurrency(wh.stockValue)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === "stock_entries" && (
        <DataTable
          data={db.stockEntries}
          columns={entryCols}
          statusKey="purpose"
          exportFilename="stock-entries"
          actions={(row) =>
            row.docstatus === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("stockEntries", row.id, { docstatus: "Submitted" });
                  toast({ title: `${row.id} posted to Stock Ledger`, variant: "success" });
                }}
              >
                Submit
              </Button>
            ) : null
          }
        />
      )}

      {tab === "delivery_notes" && (
        <DataTable data={db.deliveryNotes} columns={dnCols} statusKey="status" exportFilename="delivery-notes" />
      )}

      <FormModal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Stock Record" fields={fields} onSubmit={handleCreate} />
    </div>
  );
}
