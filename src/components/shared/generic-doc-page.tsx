"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Layers, Plus } from "lucide-react";
import { useErp, type ArrayCollectionKey } from "@/lib/store/erp-store";
import { useToast } from "@/lib/store/toast-store";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { FormModal } from "@/components/shared/form-modal";
import { RecordDrawer } from "@/components/shared/record-drawer";
import { ERP_NAV_ITEMS } from "@/components/layout/nav-config";
import type { SubmenuPageSpec } from "@/lib/registry/pages";
import { formatCurrency, formatDate, formatNumber, generateId, todayISO } from "@/lib/utils";
import type { DocStatus } from "@/lib/types/erp";

type GenericRow = { id: string; [key: string]: unknown };

export function GenericDocPage({ spec }: { spec: SubmenuPageSpec }) {
  const {
    db,
    extended,
    addRecord,
    updateRecord,
    deleteRecord,
    addExtended,
    updateExtended,
    deleteExtended,
  } = useErp();
  const { toast } = useToast();

  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<GenericRow | null>(null);

  const rows: GenericRow[] = useMemo(() => {
    if (spec.source === "core") {
      return ((db as unknown as Record<string, GenericRow[]>)[spec.collection] ?? []);
    }
    return ((extended[spec.collection] ?? []) as unknown as GenericRow[]);
  }, [db, extended, spec.collection, spec.source]);

  const parentModule = ERP_NAV_ITEMS.find((m) => m.id === spec.module);

  const sumValue = useMemo(() => {
    if (!spec.sumKey) return 0;
    return rows.reduce((acc, r) => acc + Number(r[spec.sumKey!] ?? 0), 0);
  }, [rows, spec.sumKey]);

  const draftCount = rows.filter(
    (r) => r.status === "Draft" || r.docstatus === "Draft"
  ).length;
  const activeCount = rows.filter((r) =>
    ["Active", "Open", "Submitted", "Enabled", "In Process", "In Progress", "Paid", "Approved"].includes(
      String(r.status ?? r.docstatus ?? "")
    )
  ).length;

  const columns: ColumnDef<GenericRow>[] = spec.columns.map((c) => ({
    key: c.key,
    label: c.label,
    align: c.align,
    render: (row) => {
      const val = row[c.key];
      if (val === undefined || val === null || val === "") return "—";
      switch (c.format) {
        case "currency":
          return formatCurrency(Number(val));
        case "date":
          return formatDate(String(val));
        case "badge":
          return <Badge dot>{String(val)}</Badge>;
        case "mono":
          return (
            <span className="font-mono font-medium text-[var(--primary)]">
              {String(val)}
            </span>
          );
        case "percent":
          return `${Number(val)}%`;
        case "hours":
          return `${Number(val)}h`;
        case "number":
          return formatNumber(Number(val));
        default:
          return (
            <span className={c.key === "name" || c.key === "title" || c.key === "subject" || c.key === "customer" || c.key === "fullName" ? "font-medium" : ""}>
              {String(val)}
            </span>
          );
      }
    },
  }));

  const handlePatch = (id: string, patch: Record<string, unknown>) => {
    if (spec.source === "core") {
      updateRecord(
        spec.collection as ArrayCollectionKey,
        id,
        patch as never
      );
    } else {
      updateExtended(spec.collection, id, patch as never);
    }
  };

  const handleDelete = (id: string) => {
    if (spec.source === "core") {
      deleteRecord(spec.collection as ArrayCollectionKey, id);
    } else {
      deleteExtended(spec.collection, id);
    }
    setSelected(null);
    toast({ title: `${spec.docType} ${id} deleted`, variant: "info" });
  };

  const handleCreate = (values: Record<string, string | number>) => {
    const newId = generateId(spec.idPrefix, rows.length + 100);
    const hasDocstatus = rows.some((r) => "docstatus" in r);
    const record: GenericRow = {
      id: newId,
      postingDate: todayISO(),
      transactionDate: todayISO(),
      dateOfJoining: todayISO(),
      claimDate: todayISO(),
      createdAt: todayISO(),
      raisedOn: todayISO(),
      status: hasDocstatus ? "Draft" : "Open",
      ...(hasDocstatus ? { docstatus: "Draft" } : {}),
      outstandingAmount:
        values.grandTotal !== undefined ? Number(values.grandTotal) : 0,
      percentDelivered: 0,
      percentBilled: 0,
      percentReceived: 0,
      qtyProduced: 0,
      currentValue:
        values.grossPurchaseAmount !== undefined
          ? Number(values.grossPurchaseAmount)
          : undefined,
      lifetimeValue: 0,
      outstanding: 0,
      actual: 0,
      variance: values.budget !== undefined ? Number(values.budget) : 0,
      achieved: 0,
      customers: 0,
      assetsCount: 0,
      employees: 0,
      itemsCount: values.itemsCount ?? 1,
      ...values,
    };

    if (spec.source === "core") {
      addRecord(spec.collection as ArrayCollectionKey, record as never);
    } else {
      addExtended(spec.collection, record as never);
    }
    toast({
      title: `${spec.docType} created`,
      description: `Record ${newId} saved.`,
      variant: "success",
    });
  };

  const formatMetric = () => {
    if (!spec.sumKey) return activeCount;
    if (
      ["headcount", "hours"].includes(spec.sumKey)
    ) {
      return spec.sumKey === "hours"
        ? `${sumValue.toFixed(1)} hrs`
        : formatNumber(sumValue);
    }
    return formatCurrency(sumValue);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={spec.title}
        description={spec.description}
        badge={
          <Badge tone="slate">{spec.docType}</Badge>
        }
        actions={
          <>
            {parentModule && (
              <Link href={parentModule.href}>
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {parentModule.label}
                </Button>
              </Link>
            )}
            {!spec.readOnly && spec.formFields && spec.formFields.length > 0 && (
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="h-4 w-4" />
                New {spec.docType}
              </Button>
            )}
          </>
        }
      />

      {/* Submenu sibling navigation strip */}
      {parentModule && parentModule.children.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-print">
          {parentModule.children.map((child) => {
            const isCurrent = child.slug === spec.slug;
            return (
              <Link
                key={child.href}
                href={child.href}
                className={`rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  isCurrent
                    ? "border-[var(--primary)] bg-[var(--accent)] text-[var(--primary)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                {child.label}
              </Link>
            );
          })}
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label={`Total ${spec.title}`}
          value={rows.length}
          sublabel={`${spec.docType} records`}
          icon={<Layers className="h-4 w-4" />}
        />
        <StatCard
          label={spec.sumLabel || "Active / Open"}
          value={formatMetric()}
          sublabel={spec.sumKey ? "Across all listed records" : "Currently active entries"}
        />
        <StatCard
          label="Draft / Pending"
          value={draftCount}
          deltaPositive={draftCount === 0}
          sublabel={spec.readOnly ? "Read-only audit view" : "Awaiting submission or review"}
        />
      </div>

      {/* Main DataTable */}
      <DataTable
        data={rows}
        columns={columns}
        statusKey={spec.statusKey as keyof GenericRow | undefined}
        exportFilename={`${spec.module}-${spec.slug}`}
        onRowClick={(r) => setSelected(r)}
        actions={
          spec.workflowAction || rows.some((r) => r.docstatus === "Draft")
            ? (row) => (
                <>
                  {row.docstatus === "Draft" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        handlePatch(row.id, {
                          docstatus: "Submitted",
                          ...(row.status === "Draft" ? { status: "Submitted" } : {}),
                        });
                        toast({ title: `${row.id} submitted`, variant: "success" });
                      }}
                    >
                      Submit
                    </Button>
                  )}
                  {spec.workflowAction &&
                    spec.workflowAction.whenStatus.includes(String(row.status ?? "")) && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          handlePatch(row.id, spec.workflowAction!.patch);
                          toast({
                            title: spec.workflowAction!.toast,
                            description: row.id,
                            variant: "success",
                          });
                        }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {spec.workflowAction.label}
                      </Button>
                    )}
                </>
              )
            : undefined
        }
      />

      {/* Create Form Modal */}
      {spec.formFields && (
        <FormModal
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          title={`New ${spec.docType}`}
          subtitle={`Add a record to ${spec.title}`}
          fields={spec.formFields.map((f) =>
            f.type === "date" && !f.defaultValue ? { ...f, defaultValue: todayISO() } : f
          )}
          onSubmit={handleCreate}
        />
      )}

      {/* Detail / Print / Workflow Drawer */}
      {selected && (
        <RecordDrawer
          open={Boolean(selected)}
          onClose={() => setSelected(null)}
          title={String(
            selected.name ??
              selected.title ??
              selected.subject ??
              selected.fullName ??
              selected.customer ??
              selected.supplier ??
              selected.assetName ??
              selected.productionItem ??
              selected.id
          )}
          docId={selected.id}
          docType={spec.docType}
          status={selected.status ? String(selected.status) : undefined}
          docstatus={selected.docstatus as DocStatus | undefined}
          companyName={db.company.name}
          fields={spec.columns.map((c) => {
            const v = selected[c.key];
            return {
              label: c.label,
              value:
                v === undefined || v === null || v === ""
                  ? "—"
                  : c.format === "currency"
                  ? formatCurrency(Number(v))
                  : c.format === "date"
                  ? formatDate(String(v))
                  : c.format === "percent"
                  ? `${Number(v)}%`
                  : c.format === "hours"
                  ? `${Number(v)} hrs`
                  : String(v),
            };
          })}
          onSubmit={
            !spec.readOnly && selected.docstatus === "Draft"
              ? () => {
                  handlePatch(selected.id, {
                    docstatus: "Submitted",
                    ...(selected.status === "Draft" ? { status: "Submitted" } : {}),
                  });
                  setSelected({ ...selected, docstatus: "Submitted" });
                  toast({ title: `${selected.id} submitted`, variant: "success" });
                }
              : undefined
          }
          onCancel={
            !spec.readOnly && selected.docstatus === "Submitted"
              ? () => {
                  handlePatch(selected.id, {
                    docstatus: "Cancelled",
                    status: "Cancelled",
                  });
                  setSelected({
                    ...selected,
                    docstatus: "Cancelled",
                    status: "Cancelled",
                  });
                  toast({ title: `${selected.id} cancelled`, variant: "warning" });
                }
              : undefined
          }
          onDelete={!spec.readOnly ? () => handleDelete(selected.id) : undefined}
        />
      )}
    </div>
  );
}
