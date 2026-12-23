"use client";

import React, { useState } from "react";
import { CheckCircle2, FileText, Landmark, Plus, Receipt, Wallet } from "lucide-react";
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
import type {
  Account,
  JournalEntry,
  PaymentEntry,
  PurchaseInvoice,
  SalesInvoice,
} from "@/lib/types/erp";

export function AccountingView() {
  const { db, addRecord, updateRecord, deleteRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("sales_invoices");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<SalesInvoice | null>(null);

  const cashBalance = db.accounts
    .filter((a) => a.accountNumber === "1110")
    .reduce((s, a) => s + a.balance, 0);
  const arTotal = db.salesInvoices
    .filter((i) => i.docstatus === "Submitted")
    .reduce((s, i) => s + i.outstandingAmount, 0);
  const apTotal = db.purchaseInvoices
    .filter((i) => i.docstatus === "Submitted")
    .reduce((s, i) => s + i.outstandingAmount, 0);
  const collected = db.paymentEntries
    .filter((p) => p.paymentType === "Receive" && p.docstatus === "Submitted")
    .reduce((s, p) => s + p.paidAmount, 0);

  const siColumns: ColumnDef<SalesInvoice>[] = [
    {
      key: "id",
      label: "Invoice ID",
      render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span>,
    },
    { key: "customer", label: "Customer", render: (r) => <span className="font-medium">{r.customer}</span> },
    { key: "postingDate", label: "Posting Date", render: (r) => formatDate(r.postingDate) },
    { key: "dueDate", label: "Due Date", render: (r) => formatDate(r.dueDate) },
    { key: "grandTotal", label: "Grand Total", align: "right", render: (r) => formatCurrency(r.grandTotal) },
    {
      key: "outstandingAmount",
      label: "Outstanding",
      align: "right",
      render: (r) => (
        <span className={r.outstandingAmount > 0 ? "font-semibold text-amber-600 dark:text-amber-400" : "text-[var(--muted)]"}>
          {formatCurrency(r.outstandingAmount)}
        </span>
      ),
    },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const piColumns: ColumnDef<PurchaseInvoice>[] = [
    { key: "id", label: "Invoice ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "supplier", label: "Supplier", render: (r) => <span className="font-medium">{r.supplier}</span> },
    { key: "billNo", label: "Supplier Bill #" },
    { key: "dueDate", label: "Due Date", render: (r) => formatDate(r.dueDate) },
    { key: "grandTotal", label: "Grand Total", align: "right", render: (r) => formatCurrency(r.grandTotal) },
    { key: "outstandingAmount", label: "Outstanding", align: "right", render: (r) => formatCurrency(r.outstandingAmount) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const accColumns: ColumnDef<Account>[] = [
    { key: "accountNumber", label: "Code", render: (r) => <span className="font-mono text-[var(--muted)]">{r.accountNumber}</span> },
    {
      key: "name",
      label: "Account Name",
      render: (r) => (
        <span className={r.isGroup ? "font-semibold" : "pl-4 text-[var(--foreground)]"}>
          {r.name}
        </span>
      ),
    },
    { key: "rootType", label: "Root Type", render: (r) => <Badge tone="slate">{r.rootType}</Badge> },
    { key: "parentAccount", label: "Parent Account", render: (r) => <span className="text-[var(--muted)]">{r.parentAccount}</span> },
    { key: "balance", label: "Balance", align: "right", render: (r) => <span className="font-medium">{formatCurrency(r.balance, r.currency)}</span> },
  ];

  const jvColumns: ColumnDef<JournalEntry>[] = [
    { key: "id", label: "Entry ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "voucherType", label: "Voucher Type" },
    { key: "postingDate", label: "Date", render: (r) => formatDate(r.postingDate) },
    { key: "debitAccount", label: "Debit Account" },
    { key: "creditAccount", label: "Credit Account" },
    { key: "totalAmount", label: "Amount", align: "right", render: (r) => formatCurrency(r.totalAmount) },
    { key: "docstatus", label: "Docstatus", render: (r) => <Badge dot>{r.docstatus}</Badge> },
  ];

  const payColumns: ColumnDef<PaymentEntry>[] = [
    { key: "id", label: "Payment ID", render: (r) => <span className="font-mono font-medium text-[var(--primary)]">{r.id}</span> },
    { key: "paymentType", label: "Type", render: (r) => <Badge tone={r.paymentType === "Receive" ? "green" : "amber"}>{r.paymentType}</Badge> },
    { key: "party", label: "Party", render: (r) => <span className="font-medium">{r.party}</span> },
    { key: "modeOfPayment", label: "Mode" },
    { key: "referenceNo", label: "Ref #" },
    { key: "postingDate", label: "Date", render: (r) => formatDate(r.postingDate) },
    { key: "paidAmount", label: "Amount", align: "right", render: (r) => formatCurrency(r.paidAmount) },
    { key: "docstatus", label: "Status", render: (r) => <Badge dot>{r.docstatus}</Badge> },
  ];

  const formFields: FormFieldConfig[] =
    tab === "sales_invoices"
      ? [
          { name: "customer", label: "Customer", type: "select", options: db.customers.map((c) => c.name), required: true },
          { name: "postingDate", label: "Posting Date", type: "date", defaultValue: todayISO(), required: true },
          { name: "dueDate", label: "Due Date", type: "date", defaultValue: todayISO(), required: true },
          { name: "grandTotal", label: "Grand Total (USD)", type: "number", required: true, placeholder: "25000" },
          { name: "itemsCount", label: "Items Count", type: "number", defaultValue: 3 },
          { name: "notes", label: "Payment Terms / Notes", type: "textarea", placeholder: "Net 30 terms..." },
        ]
      : tab === "purchase_invoices"
      ? [
          { name: "supplier", label: "Supplier", type: "select", options: db.suppliers.map((s) => s.name), required: true },
          { name: "billNo", label: "Supplier Bill No", type: "text", required: true, placeholder: "INV-2026-881" },
          { name: "postingDate", label: "Posting Date", type: "date", defaultValue: todayISO(), required: true },
          { name: "dueDate", label: "Due Date", type: "date", defaultValue: todayISO(), required: true },
          { name: "grandTotal", label: "Grand Total (USD)", type: "number", required: true },
        ]
      : tab === "journal_entries"
      ? [
          { name: "voucherType", label: "Voucher Type", type: "select", options: ["Journal Entry", "Bank Entry", "Cash Entry", "Contra Entry"] },
          { name: "postingDate", label: "Posting Date", type: "date", defaultValue: todayISO(), required: true },
          { name: "debitAccount", label: "Debit Account", type: "select", options: db.accounts.filter((a) => !a.isGroup).map((a) => a.name) },
          { name: "creditAccount", label: "Credit Account", type: "select", options: db.accounts.filter((a) => !a.isGroup).map((a) => a.name) },
          { name: "totalAmount", label: "Total Amount (USD)", type: "number", required: true },
          { name: "reference", label: "User Remark / Reference", type: "text", required: true, placeholder: "Month-end accrual" },
        ]
      : [
          { name: "paymentType", label: "Payment Type", type: "select", options: ["Receive", "Pay", "Internal Transfer"] },
          { name: "partyType", label: "Party Type", type: "select", options: ["Customer", "Supplier", "Employee"] },
          { name: "party", label: "Party Name", type: "text", required: true, placeholder: "Northstar Aerospace" },
          { name: "paidAmount", label: "Paid Amount (USD)", type: "number", required: true },
          { name: "modeOfPayment", label: "Mode of Payment", type: "select", options: ["Wire Transfer", "ACH", "Credit Card", "Cash", "Check"] },
          { name: "referenceNo", label: "Reference No", type: "text", required: true, placeholder: "WT-9940112" },
        ];

  const handleCreate = (values: Record<string, string | number>) => {
    if (tab === "sales_invoices") {
      const total = Number(values.grandTotal);
      addRecord("salesInvoices", {
        id: generateId("SINV", db.salesInvoices.length + 142),
        customer: String(values.customer),
        postingDate: String(values.postingDate),
        dueDate: String(values.dueDate),
        grandTotal: total,
        outstandingAmount: total,
        status: "Draft",
        docstatus: "Draft",
        itemsCount: Number(values.itemsCount || 1),
        notes: String(values.notes || ""),
      });
      toast({ title: "Sales Invoice created", description: "Saved as Draft.", variant: "success" });
    } else if (tab === "purchase_invoices") {
      const total = Number(values.grandTotal);
      addRecord("purchaseInvoices", {
        id: generateId("PINV", db.purchaseInvoices.length + 98),
        supplier: String(values.supplier),
        billNo: String(values.billNo),
        postingDate: String(values.postingDate),
        dueDate: String(values.dueDate),
        grandTotal: total,
        outstandingAmount: total,
        status: "Draft",
        docstatus: "Draft",
      });
      toast({ title: "Purchase Invoice created", variant: "success" });
    } else if (tab === "journal_entries") {
      addRecord("journalEntries", {
        id: generateId("ACC-JV", db.journalEntries.length + 41),
        voucherType: values.voucherType as JournalEntry["voucherType"],
        postingDate: String(values.postingDate),
        debitAccount: String(values.debitAccount),
        creditAccount: String(values.creditAccount),
        totalAmount: Number(values.totalAmount),
        reference: String(values.reference),
        docstatus: "Draft",
      });
      toast({ title: "Journal Entry drafted", variant: "success" });
    } else if (tab === "payment_entries") {
      addRecord("paymentEntries", {
        id: generateId("ACC-PAY", db.paymentEntries.length + 211),
        paymentType: values.paymentType as PaymentEntry["paymentType"],
        partyType: values.partyType as PaymentEntry["partyType"],
        party: String(values.party),
        postingDate: todayISO(),
        paidAmount: Number(values.paidAmount),
        modeOfPayment: values.modeOfPayment as PaymentEntry["modeOfPayment"],
        referenceNo: String(values.referenceNo),
        docstatus: "Draft",
      });
      toast({ title: "Payment Entry drafted", variant: "success" });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Accounting"
        description="General Ledger, Chart of Accounts, Receivables, Payables, and Payments"
        actions={
          tab !== "accounts" ? (
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              New{" "}
              {tab === "sales_invoices"
                ? "Sales Invoice"
                : tab === "purchase_invoices"
                ? "Purchase Invoice"
                : tab === "journal_entries"
                ? "Journal Entry"
                : "Payment Entry"}
            </Button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Cash & Bank Balance" value={formatCurrency(cashBalance)} delta="6.4%" deltaPositive icon={<Wallet className="h-4 w-4" />} />
        <StatCard label="Receivables (AR)" value={formatCurrency(arTotal)} sublabel="Submitted unpaid invoices" icon={<Receipt className="h-4 w-4" />} />
        <StatCard label="Payables (AP)" value={formatCurrency(apTotal)} sublabel="Open supplier bills" icon={<FileText className="h-4 w-4" />} />
        <StatCard label="Payments Collected" value={formatCurrency(collected)} delta="12.1%" deltaPositive icon={<Landmark className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "sales_invoices", label: "Sales Invoices", count: db.salesInvoices.length },
          { id: "purchase_invoices", label: "Purchase Invoices", count: db.purchaseInvoices.length },
          { id: "accounts", label: "Chart of Accounts", count: db.accounts.length },
          { id: "journal_entries", label: "Journal Entries", count: db.journalEntries.length },
          { id: "payment_entries", label: "Payment Entries", count: db.paymentEntries.length },
        ]}
      />

      {tab === "sales_invoices" && (
        <DataTable
          data={db.salesInvoices}
          columns={siColumns}
          statusKey="status"
          exportFilename="sales-invoices"
          onRowClick={setSelectedInvoice}
          actions={(row) => (
            <>
              {row.docstatus === "Draft" && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    updateRecord("salesInvoices", row.id, { docstatus: "Submitted", status: "Unpaid" });
                    toast({ title: `${row.id} submitted`, variant: "success" });
                  }}
                >
                  Submit
                </Button>
              )}
              {(row.status === "Unpaid" || row.status === "Overdue") && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    updateRecord("salesInvoices", row.id, { status: "Paid", outstandingAmount: 0 });
                    toast({ title: `${row.id} marked Paid`, variant: "success" });
                  }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mark Paid
                </Button>
              )}
            </>
          )}
        />
      )}

      {tab === "purchase_invoices" && (
        <DataTable
          data={db.purchaseInvoices}
          columns={piColumns}
          statusKey="status"
          exportFilename="purchase-invoices"
          actions={(row) =>
            row.docstatus === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("purchaseInvoices", row.id, { docstatus: "Submitted", status: "Unpaid" });
                  toast({ title: `${row.id} submitted`, variant: "success" });
                }}
              >
                Submit
              </Button>
            ) : row.status !== "Paid" ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  updateRecord("purchaseInvoices", row.id, { status: "Paid", outstandingAmount: 0 });
                  toast({ title: `${row.id} marked Paid`, variant: "success" });
                }}
              >
                Mark Paid
              </Button>
            ) : null
          }
        />
      )}

      {tab === "accounts" && (
        <DataTable
          data={db.accounts}
          columns={accColumns}
          statusKey="rootType"
          exportFilename="chart-of-accounts"
          pageSize={15}
        />
      )}

      {tab === "journal_entries" && (
        <DataTable
          data={db.journalEntries}
          columns={jvColumns}
          statusKey="docstatus"
          exportFilename="journal-entries"
          actions={(row) =>
            row.docstatus === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("journalEntries", row.id, { docstatus: "Submitted" });
                  toast({ title: `${row.id} posted to GL`, variant: "success" });
                }}
              >
                Submit
              </Button>
            ) : null
          }
        />
      )}

      {tab === "payment_entries" && (
        <DataTable
          data={db.paymentEntries}
          columns={payColumns}
          statusKey="docstatus"
          exportFilename="payment-entries"
          actions={(row) =>
            row.docstatus === "Draft" ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateRecord("paymentEntries", row.id, { docstatus: "Submitted" });
                  toast({ title: `${row.id} submitted`, variant: "success" });
                }}
              >
                Submit
              </Button>
            ) : null
          }
        />
      )}

      <FormModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title={`Create ${
          tab === "sales_invoices"
            ? "Sales Invoice"
            : tab === "purchase_invoices"
            ? "Purchase Invoice"
            : tab === "journal_entries"
            ? "Journal Entry"
            : "Payment Entry"
        }`}
        subtitle="New records are created in Draft status following document approval workflow."
        fields={formFields}
        onSubmit={handleCreate}
      />

      {selectedInvoice && (
        <RecordDrawer
          open={Boolean(selectedInvoice)}
          onClose={() => setSelectedInvoice(null)}
          title={selectedInvoice.customer}
          docId={selectedInvoice.id}
          docType="Sales Invoice"
          status={selectedInvoice.status}
          docstatus={selectedInvoice.docstatus}
          companyName={db.company.name}
          fields={[
            { label: "Customer", value: selectedInvoice.customer },
            { label: "Posting Date", value: formatDate(selectedInvoice.postingDate) },
            { label: "Due Date", value: formatDate(selectedInvoice.dueDate) },
            { label: "Grand Total", value: formatCurrency(selectedInvoice.grandTotal) },
            { label: "Outstanding Amount", value: formatCurrency(selectedInvoice.outstandingAmount) },
            { label: "Line Items", value: `${selectedInvoice.itemsCount} items` },
            { label: "Notes", value: selectedInvoice.notes || "Standard Net 30 terms" },
          ]}
          onSubmit={() => {
            updateRecord("salesInvoices", selectedInvoice.id, { docstatus: "Submitted", status: "Unpaid" });
            setSelectedInvoice({ ...selectedInvoice, docstatus: "Submitted", status: "Unpaid" });
            toast({ title: `${selectedInvoice.id} submitted`, variant: "success" });
          }}
          onCancel={() => {
            updateRecord("salesInvoices", selectedInvoice.id, { docstatus: "Cancelled", status: "Cancelled", outstandingAmount: 0 });
            setSelectedInvoice({ ...selectedInvoice, docstatus: "Cancelled", status: "Cancelled", outstandingAmount: 0 });
            toast({ title: `${selectedInvoice.id} cancelled`, variant: "warning" });
          }}
          onDelete={() => {
            deleteRecord("salesInvoices", selectedInvoice.id);
            setSelectedInvoice(null);
            toast({ title: "Invoice deleted", variant: "info" });
          }}
        />
      )}
    </div>
  );
}
