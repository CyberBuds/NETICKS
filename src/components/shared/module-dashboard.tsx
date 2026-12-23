"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ERP_NAV_ITEMS } from "@/components/layout/nav-config";
import { formatCurrency } from "@/lib/utils";

export interface DashboardKpi {
  label: string;
  value: string | number;
  delta?: string;
  deltaPositive?: boolean;
  sublabel?: string;
  icon?: React.ReactNode;
}

export interface ChartDatum {
  name: string;
  value?: number;
  secondary?: number;
  color?: string;
  [key: string]: string | number | undefined;
}

export interface ModuleChartConfig {
  title: string;
  description: string;
  type: "bar" | "stacked-bar" | "horizontal-bar" | "donut";
  data: ChartDatum[];
  primaryKey?: string;
  primaryLabel?: string;
  primaryColor?: string;
  secondaryKey?: string;
  secondaryLabel?: string;
  secondaryColor?: string;
  format?: "currency" | "percent" | "number" | "hours";
}

export interface RecentRow {
  id: string;
  primary: string;
  secondary: string;
  meta: string;
  value?: string;
  status: string;
  href: string;
}

const CHART_PALETTE = [
  "#1d4ed8",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#6366f1",
  "#ec4899",
];

function formatTooltipVal(val: number, fmt?: ModuleChartConfig["format"]): string {
  if (fmt === "currency") return formatCurrency(val);
  if (fmt === "percent") return `${val}%`;
  if (fmt === "hours") return `${val} hrs`;
  return String(val);
}

function DashboardChartCard({ config }: { config: ModuleChartConfig }) {
  const fmt = config.format ?? "number";
  const primaryColor = config.primaryColor ?? "#1d4ed8";
  const secondaryColor = config.secondaryColor ?? "#94a3b8";

  return (
    <Card className="overflow-hidden">
      <CardHeader className="py-3.5">
        <CardTitle>{config.title}</CardTitle>
        <CardDescription>{config.description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        {config.type === "donut" ? (
          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <div className="h-[210px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={config.data}
                    dataKey={config.primaryKey ?? "value"}
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {config.data.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color ?? CHART_PALETTE[idx % CHART_PALETTE.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v: number) => formatTooltipVal(v, fmt)}
                    contentStyle={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 text-xs">
              {config.data.map((entry, idx) => (
                <div
                  key={entry.name}
                  className="flex items-center justify-between gap-2 rounded-md px-2 py-1 hover:bg-[var(--surface-muted)]/60"
                >
                  <span className="flex items-center gap-2 text-[var(--muted)] truncate">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor:
                          entry.color ?? CHART_PALETTE[idx % CHART_PALETTE.length],
                      }}
                    />
                    <span className="truncate">{entry.name}</span>
                  </span>
                  <span className="font-semibold tabular-nums text-[var(--foreground)]">
                    {formatTooltipVal(Number(entry[config.primaryKey ?? "value"] ?? 0), fmt)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-[235px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={config.data}
                layout={config.type === "horizontal-bar" ? "vertical" : "horizontal"}
                margin={{ top: 6, right: 12, left: 0, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  vertical={config.type === "horizontal-bar"}
                  horizontal={config.type !== "horizontal-bar"}
                />
                {config.type === "horizontal-bar" ? (
                  <>
                    <XAxis
                      type="number"
                      tick={{ fill: "var(--muted)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) =>
                        fmt === "currency"
                          ? `$${Math.round(v / 1000)}k`
                          : fmt === "percent"
                          ? `${v}%`
                          : String(v)
                      }
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={110}
                      tick={{ fill: "var(--muted)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                  </>
                ) : (
                  <>
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "var(--muted)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "var(--muted)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) =>
                        fmt === "currency"
                          ? `$${Math.round(v / 1000)}k`
                          : fmt === "percent"
                          ? `${v}%`
                          : String(v)
                      }
                    />
                  </>
                )}
                <Tooltip
                  formatter={(v: number) => formatTooltipVal(v, fmt)}
                  contentStyle={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                {config.secondaryKey && (
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                )}
                <Bar
                  dataKey={config.primaryKey ?? "value"}
                  name={config.primaryLabel ?? config.title}
                  fill={primaryColor}
                  stackId={config.type === "stacked-bar" ? "a" : undefined}
                  radius={
                    config.type === "horizontal-bar"
                      ? [0, 5, 5, 0]
                      : config.secondaryKey && config.type === "stacked-bar"
                      ? [0, 0, 0, 0]
                      : [5, 5, 0, 0]
                  }
                />
                {config.secondaryKey && (
                  <Bar
                    dataKey={config.secondaryKey}
                    name={config.secondaryLabel ?? "Secondary"}
                    fill={secondaryColor}
                    stackId={config.type === "stacked-bar" ? "a" : undefined}
                    radius={[5, 5, 0, 0]}
                  />
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function ModuleDashboardTemplate({
  moduleId,
  title,
  description,
  primaryAction,
  kpis,
  charts,
  submenuCounts,
  recentTitle,
  recentSubtitle,
  recentHref,
  recentRows,
}: {
  moduleId: string;
  title: string;
  description: string;
  primaryAction?: { label: string; href: string };
  kpis: DashboardKpi[];
  charts: [ModuleChartConfig, ModuleChartConfig];
  submenuCounts?: Record<string, number>;
  recentTitle: string;
  recentSubtitle: string;
  recentHref: string;
  recentRows: RecentRow[];
}) {
  const navModule = ERP_NAV_ITEMS.find((m) => m.id === moduleId);
  const submenus = navModule?.children ?? [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title={`${title} Dashboard`}
        description={description}
        badge={
          <Badge tone="blue">{submenus.length} submenu pages</Badge>
        }
        actions={
          primaryAction ? (
            <Link href={primaryAction.href}>
              <Button size="sm">
                <Plus className="h-4 w-4" />
                {primaryAction.label}
              </Button>
            </Link>
          ) : undefined
        }
      />

      {/* Clean KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <DashboardChartCard config={charts[0]} />
        <DashboardChartCard config={charts[1]} />
      </div>

      {/* Submenu Directory + Recent Records */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Submenu Navigation Grid */}
        <Card className="xl:col-span-2">
          <CardHeader className="py-3.5">
            <CardTitle>{title} Menu &amp; Submenus</CardTitle>
            <CardDescription>Open any dedicated page inside this module</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {submenus.map((item) => {
                const count = submenuCounts?.[item.slug];
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--accent)]/30"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13px] font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)]">
                        {item.label}
                      </span>
                      {count !== undefined && (
                        <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-[10px] font-semibold tabular-nums text-[var(--muted)] group-hover:bg-[var(--accent)] group-hover:text-[var(--primary)]">
                          {count}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] text-[var(--muted)]">
                      {item.description}
                    </p>
                    <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-[var(--primary)] opacity-80 group-hover:opacity-100">
                      Open <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Highlights */}
        <Card>
          <CardHeader className="flex-row items-center justify-between py-3.5">
            <div>
              <CardTitle>{recentTitle}</CardTitle>
              <CardDescription>{recentSubtitle}</CardDescription>
            </div>
            <Link
              href={recentHref}
              className="text-xs font-medium text-[var(--primary)] hover:underline whitespace-nowrap"
            >
              View all
            </Link>
          </CardHeader>
          <CardContent className="p-3 space-y-2">
            {recentRows.length === 0 ? (
              <p className="py-6 text-center text-xs text-[var(--muted)]">
                No recent records yet.
              </p>
            ) : (
              recentRows.map((row) => (
                <Link
                  key={row.id}
                  href={row.href}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] px-3 py-2.5 transition-colors hover:bg-[var(--surface-muted)]/60"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[var(--foreground)]">
                      {row.primary}
                    </p>
                    <p className="truncate text-[11px] text-[var(--muted)]">
                      {row.secondary} • {row.meta}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    {row.value && (
                      <span className="text-xs font-semibold tabular-nums text-[var(--foreground)]">
                        {row.value}
                      </span>
                    )}
                    <Badge dot>{row.status}</Badge>
                  </div>
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
