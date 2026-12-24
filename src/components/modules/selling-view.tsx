"use client";

import React, { useState } from "react";
import { Building2, FileSpreadsheet, Plus, ShoppingCart, Target } from "lucide-react";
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
import type { Customer, Lead, Quotation, SalesOrder } from "@/lib/types/erp";

export function SellingView() {
  const { db, addRecord, updateRecord, deleteRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("orders");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<SalesOrder | null>(null);

  const pipelineValue = db.leads
    .filter((l) => l.status !== "Do Not Contact" && l.status !== "Converted")
    .reduce((s, l) => s + l.estimatedValue, 0);
  const openQuoteTotal = db.quotations
    .filter((q) => q.status === "Open")
    .reduce((s, q) => s + q.grandTotal, 0);
  const activeOrdersTotal = db.salesOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.grandTotal, 0);

  const orderCols: ColumnDef<SalesOrder>[] = [
    { key: "id", label: "Order ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "customer", label: "Customer", render: (r) => <span className="font-medium">{r.customer}</span> },
    { key: "deliveryDate", label: "Delivery Date", render: (r) => formatDate(r.deliveryDate) },
    {
      key: "percentDelivered",
      label: "Delivered",
      render: (r) => (
        <div className="flex items-center gap-2 min-w-[90px]">
          <div className="h-1.5 w-14 rounded-full bg-[var(--surface-muted)] overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#ee3a7d] via-[#a833c7] to-[#6b21a8] rounded-full" style={{ width: `${r.percentDelivered}%` }} />
          </div>
          <span className="tabular-nums text-[11px]">{r.percentDelivered}%</span>
        </div>
      ),
    },
    { key: "grandTotal", label: "Grand Total", align: "right", render: (r) => formatCurrency(r.grandTotal) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const leadCols: ColumnDef<Lead>[] = [
    { key: "id", label: "Lead ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "leadName", label: "Contact", render: (r) => <span className="font-medium">{r.leadName}</span> },
    { key: "companyName", label: "Company" },
    { key: "source", label: "Source" },
    { key: "estimatedValue", label: "Est. Value", align: "right", render: (r) => formatCurrency(r.estimatedValue) },
    { key: "owner", label: "Owner" },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const customerCols: ColumnDef<Customer>[] = [
    { key: "id", label: "ID", render: (r) => <span className="font-mono text-[var(--muted)]">{r.id}</span> },
    { key: "name", label: "Customer Name", render: (r) => <span className="font-medium">{r.name}</span> },
    { key: "customerGroup", label: "Group" },
    { key: "territory", label: "Territory" },
    { key: "creditLimit", label: "Credit Limit", align: "right", render: (r) => formatCurrency(r.creditLimit) },
    { key: "lifetimeValue", label: "LTV", align: "right", render: (r) => formatCurrency(r.lifetimeValue) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const quoteCols: ColumnDef<Quotation>[] = [
    { key: "id", label: "Quote ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "customer", label: "Customer", render: (r) => <span className="font-medium">{r.customer}</span> },
    { key: "itemsSummary", label: "Summary" },
    { key: "validTill", label: "Valid Till", render: (r) => formatDate(r.validTill) },
    { key: "grandTotal", label: "Total", align: "right", render: (r) => formatCurrency(r.grandTotal) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const formFields: FormFieldConfig[] =
    tab === "orders"
      ? [
          { name: "customer", label: "Customer", type: "select", options: db.customers.map((c) => c.name), required: true },
          { name: "deliveryDate", label: "Expected Delivery", type: "date", defaultValue: todayISO(), required: true },
          { name: "grandTotal", label: "Order Total (USD)", type: "number", required: true },
          { name: "itemsCount", label: "Line Items", type: "number", defaultValue: 4 },
        ]
      : tab === "leads"
      ? [
          { name: "leadName", label: "Contact Name", type: "text", required: true },
          { name: "companyName", label: "Company Name", type: "text", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "source", label: "Source", type: "select", options: ["Website", "Referral", "Cold Call", "Trade Show", "LinkedIn"] },
          { name: "estimatedValue", label: "Est. Deal Value (USD)", type: "number", required: true },
          { name: "owner", label: "Lead Owner", type: "text", defaultValue: "Priya Nair" },
        ]
      : tab === "customers"
      ? [
          { name: "name", label: "Customer Name", type: "text", required: true },
          { name: "customerGroup", label: "Group", type: "select", options: ["Enterprise", "Mid-Market", "SMB", "Government"] },
          { name: "territory", label: "Territory", type: "text", defaultValue: "North America", required: true },
          { name: "email", label: "Billing Email", type: "email", required: true },
          { name: "phone", label: "Phone", type: "text", placeholder: "+1 555-0100" },
          { name: "creditLimit", label: "Credit Limit (USD)", type: "number", defaultValue: 250000 },
        ]
      : [
          { name: "customer", label: "Customer", type: "select", options: db.customers.map((c) => c.name), required: true },
          { name: "validTill", label: "Valid Till", type: "date", defaultValue: todayISO(), required: true },
          { name: "grandTotal", label: "Grand Total (USD)", type: "number", required: true },
          { name: "itemsSummary", label: "Items Summary", type: "text", required: true, placeholder: "2x Servo Assembly" },
        ];

  const handleCreate = (values: Record<string, string | number>) => {
    if (tab === "orders") {
      addRecord("salesOrders", {
        id: generateId("SAL-ORD", db.salesOrders.length + 118),
        customer: String(values.customer),
        transactionDate: todayISO(),
        deliveryDate: String(values.deliveryDate),
        grandTotal: Number(values.grandTotal),
        percentDelivered: 0,
        percentBilled: 0,
        status: "Draft",
        docstatus: "Draft",
        itemsCount: Number(values.itemsCount || 1),
      });
      toast({ title: "Sales Order created", variant: "success" });
    } else if (tab === "leads") {
      addRecord("leads", {
        id: generateId("CRM-LEAD", db.leads.length + 84),
        leadName: String(values.leadName),
        companyName: String(values.companyName),
        email: String(values.email),
        source: values.source as Lead["source"],
        status: "Lead",
        estimatedValue: Number(values.estimatedValue),
        owner: String(values.owner || "Priya Nair"),
        createdAt: todayISO(),
      });
      toast({ title: "Lead added to CRM pipeline", variant: "success" });
    } else if (tab === "customers") {
      addRecord("customers", {
        id: `CUST-${String(db.customers.length + 1).padStart(3, "0")}`,
        name: String(values.name),
        customerGroup: values.customerGroup as Customer["customerGroup"],
        territory: String(values.territory),
        email: String(values.email),
        phone: String(values.phone || "—"),
        creditLimit: Number(values.creditLimit || 0),
        outstanding: 0,
        lifetimeValue: 0,
        status: "Active",
      });
      toast({ title: "Customer created", variant: "success" });
    } else {
      addRecord("quotations", {
        id: generateId("SAL-QTN", db.quotations.length + 67),
        customer: String(values.customer),
        transactionDate: todayISO(),
        validTill: String(values.validTill),
        grandTotal: Number(values.grandTotal),
        status: "Draft",
        docstatus: "Draft",
        itemsSummary: String(values.itemsSummary),
      });
      toast({ title: "Quotation drafted", variant: "success" });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Selling & CRM"
        description="Manage CRM leads, customer accounts, quotations, and sales orders"
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New {tab === "orders" ? "Sales Order" : tab === "leads" ? "Lead" : tab === "customers" ? "Customer" : "Quotation"}
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active CRM Pipeline" value={formatCurrency(pipelineValue)} delta="18.5%" deltaPositive icon={<Target className="h-4 w-4" />} />
        <StatCard label="Open Quotations" value={formatCurrency(openQuoteTotal)} sublabel={`${db.quotations.filter((q) => q.status === "Open").length} awaiting sign-off`} icon={<FileSpreadsheet className="h-4 w-4" />} />
        <StatCard label="Sales Orders Total" value={formatCurrency(activeOrdersTotal)} delta="11.2%" deltaPositive icon={<ShoppingCart className="h-4 w-4" />} />
        <StatCard label="Active Customers" value={db.customers.length} sublabel="Across NA, EMEA & APAC" icon={<Building2 className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "orders", label: "Sales Orders", count: db.salesOrders.length },
          { id: "quotations", label: "Quotations", count: db.quotations.length },
          { id: "leads", label: "Leads & Pipeline", count: db.leads.length },
          { id: "customers", label: "Customers", count: db.customers.length },
        ]}
      />

      {tab === "orders" && (
        <DataTable
          data={db.salesOrders}
          columns={orderCols}
          statusKey="status"
          exportFilename="sales-orders"
          onRowClick={setSelectedOrder}
          actions={(row) =>
            row.docstatus === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("salesOrders", row.id, { docstatus: "Submitted", status: "To Deliver and Bill" });
                  toast({ title: `${row.id} submitted`, variant: "success" });
                }}
              >
                Submit
              </Button>
            ) : null
          }
        />
      )}

      {tab === "quotations" && (
        <DataTable
          data={db.quotations}
          columns={quoteCols}
          statusKey="status"
          exportFilename="quotations"
          actions={(row) =>
            row.status === "Open" ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  updateRecord("quotations", row.id, { status: "Ordered" });
                  addRecord("salesOrders", {
                    id: generateId("SAL-ORD", db.salesOrders.length + 118),
                    customer: row.customer,
                    transactionDate: todayISO(),
                    deliveryDate: todayISO(),
                    grandTotal: row.grandTotal,
                    percentDelivered: 0,
                    percentBilled: 0,
                    status: "To Deliver and Bill",
                    docstatus: "Submitted",
                    itemsCount: 3,
                  });
                  toast({ title: "Converted to Sales Order", variant: "success" });
                }}
              >
                Create Order
              </Button>
            ) : null
          }
        />
      )}

      {tab === "leads" && (
        <DataTable
          data={db.leads}
          columns={leadCols}
          statusKey="status"
          exportFilename="crm-leads"
          actions={(row) =>
            row.status !== "Converted" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("leads", row.id, { status: "Converted" });
                  toast({ title: `${row.companyName} converted to Customer`, variant: "success" });
                }}
              >
                Convert
              </Button>
            ) : null
          }
        />
      )}

      {tab === "customers" && (
        <DataTable data={db.customers} columns={customerCols} statusKey="status" exportFilename="customers" />
      )}

      <FormModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title={`New ${tab === "orders" ? "Sales Order" : tab === "leads" ? "Lead" : tab === "customers" ? "Customer" : "Quotation"}`}
        fields={formFields}
        onSubmit={handleCreate}
      />

      {selectedOrder && (
        <RecordDrawer
          open={Boolean(selectedOrder)}
          onClose={() => setSelectedOrder(null)}
          title={selectedOrder.customer}
          docId={selectedOrder.id}
          docType="Sales Order"
          status={selectedOrder.status}
          docstatus={selectedOrder.docstatus}
          companyName={db.company.name}
          fields={[
            { label: "Customer", value: selectedOrder.customer },
            { label: "Order Date", value: formatDate(selectedOrder.transactionDate) },
            { label: "Delivery Date", value: formatDate(selectedOrder.deliveryDate) },
            { label: "Grand Total", value: formatCurrency(selectedOrder.grandTotal) },
            { label: "Delivery Progress", value: `${selectedOrder.percentDelivered}%` },
            { label: "Billing Progress", value: `${selectedOrder.percentBilled}%` },
          ]}
          onSubmit={() => {
            updateRecord("salesOrders", selectedOrder.id, { docstatus: "Submitted", status: "To Deliver and Bill" });
            setSelectedOrder({ ...selectedOrder, docstatus: "Submitted", status: "To Deliver and Bill" });
            toast({ title: `${selectedOrder.id} submitted`, variant: "success" });
          }}
          onCancel={() => {
            updateRecord("salesOrders", selectedOrder.id, { docstatus: "Cancelled", status: "Cancelled" });
            setSelectedOrder({ ...selectedOrder, docstatus: "Cancelled", status: "Cancelled" });
            toast({ title: `${selectedOrder.id} cancelled`, variant: "warning" });
          }}
          onDelete={() => {
            deleteRecord("salesOrders", selectedOrder.id);
            setSelectedOrder(null);
            toast({ title: "Order deleted", variant: "info" });
          }}
        />
      )}
    </div>
  );
}
