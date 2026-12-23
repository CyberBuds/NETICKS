"use client";

import React, { useState } from "react";
import { ClipboardList, PackageCheck, Plus, ShoppingBag, Truck } from "lucide-react";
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
import type { MaterialRequest, PurchaseOrder, PurchaseReceipt, Supplier } from "@/lib/types/erp";

export function BuyingView() {
  const { db, addRecord, updateRecord, deleteRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("purchase_orders");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);

  const poTotal = db.purchaseOrders.reduce((s, p) => s + p.grandTotal, 0);
  const pendingMR = db.materialRequests.filter((m) => m.status === "Pending" || m.status === "Draft").length;
  const openReceipts = db.purchaseReceipts.filter((r) => r.status !== "Completed").length;

  const poCols: ColumnDef<PurchaseOrder>[] = [
    { key: "id", label: "PO Number", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "supplier", label: "Supplier", render: (r) => <span className="font-medium">{r.supplier}</span> },
    { key: "scheduleDate", label: "Required By", render: (r) => formatDate(r.scheduleDate) },
    { key: "percentReceived", label: "Received", render: (r) => `${r.percentReceived}%` },
    { key: "grandTotal", label: "Total", align: "right", render: (r) => formatCurrency(r.grandTotal) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const supplierCols: ColumnDef<Supplier>[] = [
    { key: "id", label: "ID", render: (r) => <span className="font-mono text-[var(--muted)]">{r.id}</span> },
    { key: "name", label: "Supplier Name", render: (r) => <span className="font-medium">{r.name}</span> },
    { key: "supplierGroup", label: "Group" },
    { key: "country", label: "Country" },
    { key: "rating", label: "Score", render: (r) => <span className="font-semibold text-amber-600 dark:text-amber-400">★ {r.rating.toFixed(1)}</span> },
    { key: "outstanding", label: "Payable", align: "right", render: (r) => formatCurrency(r.outstanding) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const mrCols: ColumnDef<MaterialRequest>[] = [
    { key: "id", label: "Request ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "requestType", label: "Type" },
    { key: "itemSummary", label: "Items", render: (r) => <span className="font-medium">{r.itemSummary}</span> },
    { key: "warehouse", label: "Target Warehouse" },
    { key: "requiredBy", label: "Required By", render: (r) => formatDate(r.requiredBy) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const prCols: ColumnDef<PurchaseReceipt>[] = [
    { key: "id", label: "Receipt ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "supplier", label: "Supplier", render: (r) => <span className="font-medium">{r.supplier}</span> },
    { key: "purchaseOrder", label: "Against PO", render: (r) => <span className="font-mono text-xs">{r.purchaseOrder}</span> },
    { key: "postingDate", label: "Date", render: (r) => formatDate(r.postingDate) },
    { key: "totalQty", label: "Qty", align: "right" },
    { key: "grandTotal", label: "Total", align: "right", render: (r) => formatCurrency(r.grandTotal) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const fields: FormFieldConfig[] =
    tab === "purchase_orders"
      ? [
          { name: "supplier", label: "Supplier", type: "select", options: db.suppliers.map((s) => s.name), required: true },
          { name: "scheduleDate", label: "Required By", type: "date", defaultValue: todayISO(), required: true },
          { name: "grandTotal", label: "Grand Total (USD)", type: "number", required: true },
          { name: "itemsCount", label: "Line Items", type: "number", defaultValue: 3 },
        ]
      : tab === "suppliers"
      ? [
          { name: "name", label: "Supplier Name", type: "text", required: true },
          { name: "supplierGroup", label: "Group", type: "select", options: ["Raw Material", "Hardware", "Logistics", "Services", "Distributor"] },
          { name: "country", label: "Country", type: "text", defaultValue: "United States", required: true },
          { name: "email", label: "Email", type: "email", required: true },
        ]
      : tab === "material_requests"
      ? [
          { name: "requestType", label: "Type", type: "select", options: ["Purchase", "Material Transfer", "Material Issue", "Manufacture"] },
          { name: "itemSummary", label: "Item Summary", type: "text", required: true },
          { name: "qty", label: "Quantity", type: "number", required: true },
          { name: "warehouse", label: "Target Warehouse", type: "select", options: db.warehouses.map((w) => w.name) },
          { name: "requiredBy", label: "Required By", type: "date", defaultValue: todayISO(), required: true },
        ]
      : [
          { name: "supplier", label: "Supplier", type: "select", options: db.suppliers.map((s) => s.name), required: true },
          { name: "purchaseOrder", label: "Purchase Order", type: "select", options: db.purchaseOrders.map((p) => p.id) },
          { name: "warehouse", label: "Warehouse", type: "select", options: db.warehouses.map((w) => w.name) },
          { name: "totalQty", label: "Total Qty", type: "number", required: true },
          { name: "grandTotal", label: "Value (USD)", type: "number", required: true },
        ];

  const handleCreate = (v: Record<string, string | number>) => {
    if (tab === "purchase_orders") {
      addRecord("purchaseOrders", {
        id: generateId("PUR-ORD", db.purchaseOrders.length + 89),
        supplier: String(v.supplier),
        transactionDate: todayISO(),
        scheduleDate: String(v.scheduleDate),
        grandTotal: Number(v.grandTotal),
        percentReceived: 0,
        status: "Draft",
        docstatus: "Draft",
        itemsCount: Number(v.itemsCount || 1),
      });
    } else if (tab === "suppliers") {
      addRecord("suppliers", {
        id: `SUP-${String(db.suppliers.length + 1).padStart(3, "0")}`,
        name: String(v.name),
        supplierGroup: v.supplierGroup as Supplier["supplierGroup"],
        country: String(v.country),
        email: String(v.email),
        rating: 4.5,
        outstanding: 0,
        status: "Active",
      });
    } else if (tab === "material_requests") {
      addRecord("materialRequests", {
        id: generateId("MAT-MR", db.materialRequests.length + 54),
        requestType: v.requestType as MaterialRequest["requestType"],
        itemSummary: String(v.itemSummary),
        qty: Number(v.qty),
        warehouse: String(v.warehouse),
        requiredBy: String(v.requiredBy),
        status: "Draft",
        docstatus: "Draft",
      });
    } else {
      addRecord("purchaseReceipts", {
        id: generateId("MAT-PRE", db.purchaseReceipts.length + 61),
        supplier: String(v.supplier),
        purchaseOrder: String(v.purchaseOrder),
        postingDate: todayISO(),
        warehouse: String(v.warehouse),
        totalQty: Number(v.totalQty),
        grandTotal: Number(v.grandTotal),
        status: "Draft",
        docstatus: "Draft",
      });
    }
    toast({ title: "Procurement record created", variant: "success" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Buying & Procurement"
        description="Supplier management, material requests, purchase orders, and goods receipts"
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New Record
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Purchase Order Value" value={formatCurrency(poTotal)} icon={<ShoppingBag className="h-4 w-4" />} />
        <StatCard label="Active Suppliers" value={db.suppliers.length} sublabel="Global vendor network" icon={<Truck className="h-4 w-4" />} />
        <StatCard label="Pending Material Req." value={pendingMR} sublabel="Awaiting PO conversion" icon={<ClipboardList className="h-4 w-4" />} />
        <StatCard label="Open Receipts" value={openReceipts} sublabel="In receiving or unbilled" icon={<PackageCheck className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "purchase_orders", label: "Purchase Orders", count: db.purchaseOrders.length },
          { id: "material_requests", label: "Material Requests", count: db.materialRequests.length },
          { id: "purchase_receipts", label: "Purchase Receipts", count: db.purchaseReceipts.length },
          { id: "suppliers", label: "Suppliers", count: db.suppliers.length },
        ]}
      />

      {tab === "purchase_orders" && (
        <DataTable
          data={db.purchaseOrders}
          columns={poCols}
          statusKey="status"
          exportFilename="purchase-orders"
          onRowClick={setSelectedPO}
          actions={(row) =>
            row.docstatus === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("purchaseOrders", row.id, { docstatus: "Submitted", status: "To Receive and Bill" });
                  toast({ title: `${row.id} submitted`, variant: "success" });
                }}
              >
                Submit
              </Button>
            ) : null
          }
        />
      )}
      {tab === "material_requests" && (
        <DataTable
          data={db.materialRequests}
          columns={mrCols}
          statusKey="status"
          exportFilename="material-requests"
          actions={(row) =>
            row.status === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("materialRequests", row.id, { status: "Pending", docstatus: "Submitted" });
                  toast({ title: `${row.id} submitted`, variant: "success" });
                }}
              >
                Submit
              </Button>
            ) : null
          }
        />
      )}
      {tab === "purchase_receipts" && (
        <DataTable data={db.purchaseReceipts} columns={prCols} statusKey="status" exportFilename="purchase-receipts" />
      )}
      {tab === "suppliers" && (
        <DataTable data={db.suppliers} columns={supplierCols} statusKey="status" exportFilename="suppliers" />
      )}

      <FormModal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Buying Record" fields={fields} onSubmit={handleCreate} />

      {selectedPO && (
        <RecordDrawer
          open={Boolean(selectedPO)}
          onClose={() => setSelectedPO(null)}
          title={selectedPO.supplier}
          docId={selectedPO.id}
          docType="Purchase Order"
          status={selectedPO.status}
          docstatus={selectedPO.docstatus}
          companyName={db.company.name}
          fields={[
            { label: "Supplier", value: selectedPO.supplier },
            { label: "Order Date", value: formatDate(selectedPO.transactionDate) },
            { label: "Required By", value: formatDate(selectedPO.scheduleDate) },
            { label: "Grand Total", value: formatCurrency(selectedPO.grandTotal) },
            { label: "Received %", value: `${selectedPO.percentReceived}%` },
            { label: "Items Count", value: selectedPO.itemsCount },
          ]}
          onSubmit={() => {
            updateRecord("purchaseOrders", selectedPO.id, { docstatus: "Submitted", status: "To Receive and Bill" });
            setSelectedPO({ ...selectedPO, docstatus: "Submitted", status: "To Receive and Bill" });
            toast({ title: `${selectedPO.id} submitted`, variant: "success" });
          }}
          onCancel={() => {
            updateRecord("purchaseOrders", selectedPO.id, { docstatus: "Cancelled", status: "Cancelled" });
            setSelectedPO({ ...selectedPO, docstatus: "Cancelled", status: "Cancelled" });
            toast({ title: `${selectedPO.id} cancelled`, variant: "warning" });
          }}
          onDelete={() => {
            deleteRecord("purchaseOrders", selectedPO.id);
            setSelectedPO(null);
            toast({ title: "PO deleted", variant: "info" });
          }}
        />
      )}
    </div>
  );
}
