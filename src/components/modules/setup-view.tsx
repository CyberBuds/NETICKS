"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  KeyRound,
  RefreshCw,
  Save,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useErp } from "@/lib/store/erp-store";
import { useAuth } from "@/lib/store/auth-store";
import { useToast } from "@/lib/store/toast-store";
import { PageHeader } from "@/components/ui/page-header";
import { Tabs } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import type { AuthMode, ErpUser } from "@/lib/types/erp";

export function SetupView({ initialTab = "frappe_api" }: { initialTab?: string } = {}) {
  const { db, updateCompany, updateFrappeConfig, resetDemoData } = useErp();
  const { user, authMode, switchDemoUser } = useAuth();
  const { toast } = useToast();
  const [tab, setTab] = useState(initialTab);

  const [companyDraft, setCompanyDraft] = useState(db.company);
  const [apiDraft, setApiDraft] = useState(db.frappeConfig);

  const handleSaveCompany = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompany(companyDraft);
    toast({ title: "Company profile updated", variant: "success" });
  };

  const handleSaveApi = (e: React.FormEvent) => {
    e.preventDefault();
    updateFrappeConfig({
      ...apiDraft,
      lastTested: new Date().toISOString(),
      lastStatus: apiDraft.useMock ? "mock" : "connected",
    });
    toast({
      title: "Frappe integration settings saved",
      description: apiDraft.useMock
        ? "Running in local mock prototype mode."
        : `Configured for ${apiDraft.siteUrl} (${apiDraft.authMode}).`,
      variant: "success",
    });
  };

  const userCols: ColumnDef<ErpUser>[] = [
    { key: "fullName", label: "Full Name", render: (r) => <span className="font-medium">{r.fullName}</span> },
    { key: "email", label: "Email" },
    { key: "role", label: "Role", render: (r) => <Badge tone="blue">{r.role}</Badge> },
    { key: "department", label: "Department" },
    { key: "status", label: "Status", render: (r) => <Badge dot>{r.status}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Setup & Settings"
        description="Company profile, user roles, dual-mode backend authentication, and sandbox controls"
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              resetDemoData();
              toast({
                title: "Sandbox data reset",
                description: "All modules and submenu pages restored to initial seed data.",
                variant: "info",
              });
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset Mock Data
          </Button>
        }
      />

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: "frappe_api", label: "Backend Connector & Auth" },
          { id: "company", label: "Company Profile" },
          { id: "users", label: "Users & Roles", count: db.users.length },
        ]}
      />

      {tab === "frappe_api" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-4 w-4 text-[var(--primary)]" />
                REST Backend Connection
              </CardTitle>
              <CardDescription>
                Switch seamlessly between local sandbox data and a live NETICKS REST backend proxied through{" "}
                <code className="font-mono">/api/frappe/[...path]</code>.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveApi} className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]/40 p-3.5">
                  <div>
                    <p className="text-sm font-medium text-[var(--foreground)]">
                      Use Mock Prototype Mode
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      Keep disabled only when <code className="font-mono">FRAPPE_URL</code> is set in{" "}
                      <code className="font-mono">.env.local</code>.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={apiDraft.useMock}
                    onChange={(e) => setApiDraft({ ...apiDraft, useMock: e.target.checked })}
                    className="h-4 w-4 accent-[var(--primary)] cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="cfg-site-url">Backend Site URL</Label>
                    <Input
                      id="cfg-site-url"
                      value={apiDraft.siteUrl}
                      onChange={(e) => setApiDraft({ ...apiDraft, siteUrl: e.target.value })}
                      placeholder="https://app.neticks.in"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cfg-auth-mode">Default Auth Mode</Label>
                    <Select
                      id="cfg-auth-mode"
                      value={apiDraft.authMode}
                      onChange={(e) =>
                        setApiDraft({ ...apiDraft, authMode: e.target.value as AuthMode })
                      }
                    >
                      <option value="session">Session Cookie (User Login)</option>
                      <option value="api_key">API Key / Secret (Service Account)</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="cfg-api-key">API Key (Optional)</Label>
                    <Input
                      id="cfg-api-key"
                      className="font-mono text-xs"
                      value={apiDraft.apiKey}
                      onChange={(e) => setApiDraft({ ...apiDraft, apiKey: e.target.value })}
                      placeholder="Enter API Key"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cfg-api-secret">API Secret (Optional)</Label>
                    <Input
                      id="cfg-api-secret"
                      type="password"
                      className="font-mono text-xs"
                      value={apiDraft.apiSecret}
                      onChange={(e) => setApiDraft({ ...apiDraft, apiSecret: e.target.value })}
                      placeholder="Enter API Secret"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Link href="/login">
                    <Button variant="outline" size="sm">
                      <KeyRound className="h-3.5 w-3.5" />
                      Open Dual-Mode Login
                    </Button>
                  </Link>
                  <Button type="submit" size="sm">
                    <Save className="h-3.5 w-3.5" />
                    Save Connection Settings
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Session Summary</CardTitle>
              <CardDescription>Current browser authentication state</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-[var(--border)]">
                <span className="text-[var(--muted)]">Signed in as</span>
                <span className="font-medium">{user.fullName}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[var(--border)]">
                <span className="text-[var(--muted)]">Auth Method</span>
                <Badge tone={authMode === "api_key" ? "purple" : "blue"}>
                  {authMode === "api_key" ? (
                    <KeyRound className="h-3 w-3" />
                  ) : (
                    <ShieldCheck className="h-3 w-3" />
                  )}
                  {authMode === "api_key" ? "API Key" : "Session Cookie"}
                </Badge>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[var(--border)]">
                <span className="text-[var(--muted)]">Data Source</span>
                <Badge tone={db.frappeConfig.useMock ? "amber" : "green"} dot>
                  {db.frappeConfig.useMock ? "Mock Mode" : "Live Proxy"}
                </Badge>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
                <p className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Backend API Routes Ready
                </p>
                <p className="mt-1 opacity-90">
                  Routes <code className="font-mono">/api/auth/login</code>,{" "}
                  <code className="font-mono">/api/auth/me</code>, and{" "}
                  <code className="font-mono">/api/frappe/[...path]</code> are wired and ready for live NETICKS instances.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {tab === "company" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[var(--primary)]" />
              Company Master
            </CardTitle>
            <CardDescription>Displayed on printable invoices, orders, and reports</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveCompany} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label>Company Name</Label>
                <Input value={companyDraft.name} onChange={(e) => setCompanyDraft({ ...companyDraft, name: e.target.value })} />
              </div>
              <div>
                <Label>Abbreviation</Label>
                <Input value={companyDraft.abbr} onChange={(e) => setCompanyDraft({ ...companyDraft, abbr: e.target.value })} />
              </div>
              <div>
                <Label>Default Currency</Label>
                <Select value={companyDraft.defaultCurrency} onChange={(e) => setCompanyDraft({ ...companyDraft, defaultCurrency: e.target.value })}>
                  <option value="USD">USD — US Dollar</option>
                  <option value="EUR">EUR — Euro</option>
                  <option value="GBP">GBP — British Pound</option>
                  <option value="INR">INR — Indian Rupee</option>
                </Select>
              </div>
              <div>
                <Label>Tax ID / EIN</Label>
                <Input value={companyDraft.taxId} onChange={(e) => setCompanyDraft({ ...companyDraft, taxId: e.target.value })} />
              </div>
              <div>
                <Label>Fiscal Year Start</Label>
                <Input type="date" value={companyDraft.fiscalYearStart} onChange={(e) => setCompanyDraft({ ...companyDraft, fiscalYearStart: e.target.value })} />
              </div>
              <div>
                <Label>Fiscal Year End</Label>
                <Input type="date" value={companyDraft.fiscalYearEnd} onChange={(e) => setCompanyDraft({ ...companyDraft, fiscalYearEnd: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <Label>Registered Address</Label>
                <Textarea rows={2} value={companyDraft.address} onChange={(e) => setCompanyDraft({ ...companyDraft, address: e.target.value })} />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <Button type="submit" size="sm">
                  <Save className="h-3.5 w-3.5" />
                  Save Company Profile
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {tab === "users" && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <Users className="h-3.5 w-3.5" />
            Click &ldquo;Impersonate&rdquo; to preview the desk as any demo user role.
          </div>
          <DataTable
            data={db.users}
            columns={userCols}
            exportFilename="erp-users"
            actions={(row) => (
              <Button
                size="sm"
                variant={row.email === user.email ? "secondary" : "outline"}
                disabled={row.email === user.email}
                onClick={() => {
                  switchDemoUser(row);
                  toast({ title: `Switched user to ${row.fullName}`, description: `Role: ${row.role}`, variant: "info" });
                }}
              >
                {row.email === user.email ? "Active" : "Impersonate"}
              </Button>
            )}
          />
        </div>
      )}
    </div>
  );
}
