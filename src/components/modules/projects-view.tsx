"use client";

import React, { useState } from "react";
import { CheckSquare, Clock, FolderKanban, KanbanSquare, List, Plus } from "lucide-react";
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
import type { Project, Task, Timesheet } from "@/lib/types/erp";

const KANBAN_LANES: Task["status"][] = ["Open", "Working", "Pending Review", "Completed"];

export function ProjectsView() {
  const { db, addRecord, updateRecord } = useErp();
  const { toast } = useToast();
  const [tab, setTab] = useState("tasks");
  const [taskView, setTaskView] = useState<"kanban" | "list">("kanban");
  const [createOpen, setCreateOpen] = useState(false);

  const openProjects = db.projects.filter((p) => p.status === "Open").length;
  const totalBudget = db.projects.reduce((s, p) => s + p.budget, 0);
  const loggedHours = db.timesheets.reduce((s, t) => s + t.hours, 0);

  const projectCols: ColumnDef<Project>[] = [
    { key: "id", label: "ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "projectName", label: "Project", render: (r) => <span className="font-medium">{r.projectName}</span> },
    { key: "customer", label: "Customer" },
    { key: "projectManager", label: "Manager" },
    {
      key: "progress",
      label: "Progress",
      render: (r) => (
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-16 rounded-full bg-[var(--surface-muted)] overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#ee3a7d] via-[#a833c7] to-[#6b21a8] rounded-full" style={{ width: `${r.progress}%` }} />
          </div>
          <span className="tabular-nums text-[11px]">{r.progress}%</span>
        </div>
      ),
    },
    { key: "budget", label: "Budget", align: "right", render: (r) => formatCurrency(r.budget) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const taskCols: ColumnDef<Task>[] = [
    { key: "id", label: "Task ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "subject", label: "Subject", render: (r) => <span className="font-medium">{r.subject}</span> },
    { key: "project", label: "Project" },
    { key: "assignee", label: "Assignee" },
    { key: "priority", label: "Priority", render: (r) => <Badge>{r.priority}</Badge> },
    { key: "dueDate", label: "Due", render: (r) => formatDate(r.dueDate) },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const tsCols: ColumnDef<Timesheet>[] = [
    { key: "id", label: "ID", render: (r) => <span className="font-mono text-[var(--primary)]">{r.id}</span> },
    { key: "employeeName", label: "Employee", render: (r) => <span className="font-medium">{r.employeeName}</span> },
    { key: "project", label: "Project" },
    { key: "activityType", label: "Activity" },
    { key: "date", label: "Date", render: (r) => formatDate(r.date) },
    { key: "hours", label: "Hours", align: "right", render: (r) => <span className="font-semibold tabular-nums">{r.hours}h</span> },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  const fields: FormFieldConfig[] =
    tab === "tasks"
      ? [
          { name: "subject", label: "Task Subject", type: "text", required: true, fullWidth: true },
          { name: "project", label: "Project", type: "select", options: db.projects.map((p) => p.projectName) },
          { name: "assignee", label: "Assignee", type: "select", options: db.employees.map((e) => e.fullName) },
          { name: "priority", label: "Priority", type: "select", options: ["Urgent", "High", "Medium", "Low"] },
          { name: "dueDate", label: "Due Date", type: "date", defaultValue: todayISO() },
          { name: "hoursEst", label: "Estimated Hours", type: "number", defaultValue: 8 },
        ]
      : [
          { name: "projectName", label: "Project Name", type: "text", required: true },
          { name: "customer", label: "Customer", type: "select", options: ["Internal", ...db.customers.map((c) => c.name)] },
          { name: "projectManager", label: "Manager", type: "select", options: db.employees.map((e) => e.fullName) },
          { name: "budget", label: "Budget (USD)", type: "number", required: true },
          { name: "expectedEndDate", label: "Target End Date", type: "date", defaultValue: todayISO() },
        ];

  const handleCreate = (v: Record<string, string | number>) => {
    if (tab === "tasks") {
      addRecord("tasks", {
        id: `TASK-${String(db.tasks.length + 212).padStart(4, "0")}`,
        subject: String(v.subject),
        project: String(v.project),
        assignee: String(v.assignee),
        priority: v.priority as Task["priority"],
        status: "Open",
        dueDate: String(v.dueDate),
        hoursEst: Number(v.hoursEst || 4),
      });
    } else {
      addRecord("projects", {
        id: generateId("PROJ", db.projects.length + 41),
        projectName: String(v.projectName),
        customer: String(v.customer),
        projectManager: String(v.projectManager),
        status: "Open",
        priority: "Medium",
        progress: 0,
        budget: Number(v.budget),
        spent: 0,
        expectedEndDate: String(v.expectedEndDate),
      });
    }
    toast({ title: "Project item created", variant: "success" });
  };

  const advanceLane = (task: Task) => {
    const idx = KANBAN_LANES.indexOf(task.status);
    const next = KANBAN_LANES[(idx + 1) % KANBAN_LANES.length];
    updateRecord("tasks", task.id, { status: next });
    toast({ title: `${task.id} moved to ${next}`, variant: "info" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects & Tasks"
        description="Project tracking, interactive task Kanban board, and billable timesheets"
        actions={
          <div className="flex items-center gap-2">
            {tab === "tasks" && (
              <div className="flex rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5">
                <button
                  type="button"
                  onClick={() => setTaskView("kanban")}
                  className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium cursor-pointer ${
                    taskView === "kanban" ? "bg-[var(--accent)] text-[var(--primary)]" : "text-[var(--muted)]"
                  }`}
                >
                  <KanbanSquare className="h-3.5 w-3.5" />
                  Board
                </button>
                <button
                  type="button"
                  onClick={() => setTaskView("list")}
                  className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium cursor-pointer ${
                    taskView === "list" ? "bg-[var(--accent)] text-[var(--primary)]" : "text-[var(--muted)]"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  List
                </button>
              </div>
            )}
            {tab !== "timesheets" && (
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="h-4 w-4" />
                New {tab === "tasks" ? "Task" : "Project"}
              </Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Projects" value={openProjects} icon={<FolderKanban className="h-4 w-4" />} />
        <StatCard label="Combined Budget" value={formatCurrency(totalBudget)} icon={<CheckSquare className="h-4 w-4" />} />
        <StatCard label="Open Tasks" value={db.tasks.filter((t) => t.status !== "Completed").length} icon={<KanbanSquare className="h-4 w-4" />} />
        <StatCard label="Timesheet Hours" value={`${loggedHours.toFixed(1)} hrs`} icon={<Clock className="h-4 w-4" />} />
      </div>

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "tasks", label: "Tasks", count: db.tasks.length },
          { id: "projects", label: "Projects", count: db.projects.length },
          { id: "timesheets", label: "Timesheets", count: db.timesheets.length },
        ]}
      />

      {tab === "tasks" && taskView === "kanban" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {KANBAN_LANES.map((lane) => {
            const laneTasks = db.tasks.filter((t) => t.status === lane);
            return (
              <div
                key={lane}
                className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/40 p-3 min-h-[340px]"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="text-xs font-semibold text-[var(--foreground)]">{lane}</span>
                  <Badge tone="slate">{laneTasks.length}</Badge>
                </div>
                <div className="space-y-2.5 flex-1">
                  {laneTasks.map((task) => (
                    <Card key={task.id} className="shadow-xs">
                      <CardContent className="p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-[var(--muted)]">{task.id}</span>
                          <Badge>{task.priority}</Badge>
                        </div>
                        <p className="text-xs font-semibold text-[var(--foreground)] leading-snug">
                          {task.subject}
                        </p>
                        <p className="text-[11px] text-[var(--muted)] truncate">{task.project}</p>
                        <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] text-[11px]">
                          <span className="text-[var(--muted)]">{task.assignee}</span>
                          <button
                            type="button"
                            onClick={() => advanceLane(task)}
                            className="font-medium text-[var(--primary)] hover:underline cursor-pointer"
                          >
                            {lane === "Completed" ? "Reopen" : "Move →"}
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "tasks" && taskView === "list" && (
        <DataTable data={db.tasks} columns={taskCols} statusKey="status" exportFilename="tasks" />
      )}
      {tab === "projects" && (
        <DataTable data={db.projects} columns={projectCols} statusKey="status" exportFilename="projects" />
      )}
      {tab === "timesheets" && (
        <DataTable data={db.timesheets} columns={tsCols} statusKey="status" exportFilename="timesheets" />
      )}

      <FormModal open={createOpen} onClose={() => setCreateOpen(false)} title={`New ${tab === "tasks" ? "Task" : "Project"}`} fields={fields} onSubmit={handleCreate} />
    </div>
  );
}
