"use client";

import React from "react";
import { CheckCircle2, Printer, Trash2, XCircle } from "lucide-react";
import { Drawer } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NeticksFullLogo } from "@/components/shared/neticks-logo";
import type { DocStatus } from "@/lib/types/erp";

export interface DetailField {
  label: string;
  value: React.ReactNode;
}

export function RecordDrawer({
  open,
  onClose,
  title,
  docId,
  docType,
  status,
  docstatus,
  fields,
  companyName,
  onSubmit,
  onCancel,
  onDelete,
  extraActions,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  docId: string;
  docType: string;
  status?: string;
  docstatus?: DocStatus;
  fields: DetailField[];
  companyName?: string;
  onSubmit?: () => void;
  onCancel?: () => void;
  onDelete?: () => void;
  extraActions?: React.ReactNode;
}) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={title}
      subtitle={`${docType} • ${docId}`}
      footer={
        <>
          <div className="flex items-center gap-2">
            {onDelete && (
              <Button variant="ghost" size="sm" onClick={onDelete} className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50">
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5" />
              Print
            </Button>
          </div>
          <div className="flex items-center gap-2">
            {extraActions}
            {onCancel && docstatus === "Submitted" && (
              <Button variant="outline" size="sm" onClick={onCancel} className="text-rose-600">
                <XCircle className="h-3.5 w-3.5" />
                Cancel
              </Button>
            )}
            {onSubmit && docstatus === "Draft" && (
              <Button size="sm" onClick={onSubmit}>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Submit
              </Button>
            )}
          </div>
        </>
      }
    >
      {/* Printable document header */}
      <div className="mb-5 flex items-start justify-between border-b border-[var(--border)] pb-4">
        <div>
          <NeticksFullLogo className="mb-2 h-8 dark:rounded-md dark:bg-white dark:px-2 dark:py-0.5" />
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
            {companyName || "NETICKS — A product by Citrine Technologies"}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[var(--foreground)]">{docType}</h3>
          <p className="font-mono text-xs text-[var(--muted)]">{docId}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {status && <Badge dot>{status}</Badge>}
          {docstatus && (
            <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
              Docstatus: {docstatus}
            </span>
          )}
        </div>
      </div>

      {/* Field grid */}
      <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.label}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]/35 px-3.5 py-2.5"
          >
            <dt className="text-[11px] font-medium text-[var(--muted)]">{field.label}</dt>
            <dd className="mt-0.5 text-sm font-medium text-[var(--foreground)]">
              {field.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Frappe-style activity trail */}
      <div className="mt-6 border-t border-[var(--border)] pt-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Document Activity
        </h4>
        <ul className="mt-3 space-y-2.5 text-xs text-[var(--muted)]">
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
            <span>
              Document <strong className="text-[var(--foreground)]">{docId}</strong> opened for review
            </span>
          </li>
          {docstatus === "Submitted" && (
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Submitted to general ledger & downstream workflows</span>
            </li>
          )}
          {docstatus === "Cancelled" && (
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>Document cancelled and reversed</span>
            </li>
          )}
        </ul>
      </div>
    </Drawer>
  );
}
