"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { NeticksMark } from "@/components/shared/neticks-logo";
import { BRAND } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useAuth } from "@/lib/store/auth-store";
import { useToast } from "@/lib/store/toast-store";

const HIGHLIGHTS = [
  { icon: BarChart3, label: "Live KPI dashboards & reports across every department" },
  { icon: ShieldCheck, label: "Role-based access, approvals & full audit history" },
  { icon: CheckCircle2, label: "Accounting, CRM, Stock, HR, Manufacturing & Projects" },
];

export default function LoginPage() {
  const router = useRouter();
  const { loginWithSession } = useAuth();
  const { toast } = useToast();

  const [email, setEmail] = useState("admin@neticks.in");
  const [password, setPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const performSignIn = async (userEmail: string, userPassword: string, isDemo = false) => {
    if (isDemo) setDemoLoading(true);
    else setLoading(true);

    const res = await loginWithSession({
      email: userEmail,
      password: userPassword || "demo-password",
    });

    if (isDemo) setDemoLoading(false);
    else setLoading(false);

    if (!res.ok) {
      toast({
        title: "Unable to sign in",
        description: res.error || "Please check your credentials and try again.",
        variant: "error",
      });
      return;
    }

    toast({
      title: `Welcome to ${BRAND.productName}`,
      description: BRAND.tagline,
      variant: "success",
    });
    router.push("/dashboard");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performSignIn(email, password);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[var(--background)]">
      {/* Left Brand Showcase Panel */}
      <div className="relative hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white">
        {/* Subtle Ambient Glows */}
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, #2563eb 0%, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-28 right-0 h-[440px] w-[440px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #4f46e5 0%, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        {/* Brand Top */}
        <div className="relative flex items-center gap-3.5">
          <NeticksMark size="lg" className="shadow-lg shadow-blue-900/40" />
          <div className="leading-tight">
            <p className="text-xl font-extrabold tracking-[0.14em] text-white">
              {BRAND.productName}
            </p>
            <p className="text-xs font-medium text-slate-400">
              {BRAND.attribution}
            </p>
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-blue-200 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            {BRAND.subtitle}
          </div>

          <h1 className="text-4xl xl:text-5xl font-bold tracking-tight leading-[1.12] text-white">
            {BRAND.tagline}
          </h1>

          <p className="text-[15px] leading-relaxed text-slate-300 max-w-lg">
            Unify finance, sales, procurement, inventory, manufacturing, HR, projects,
            and customer support inside one fast, intuitive platform built for modern teams.
          </p>

          <ul className="space-y-3 pt-2">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm text-slate-200">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-300">
                  <Icon className="h-4 w-4" />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>

          {/* Subtle Metric Preview Strip */}
          <div className="grid grid-cols-3 gap-3 pt-4 max-w-md">
            {[
              { value: "11", label: "Business Modules" },
              { value: "75+", label: "Ready Views" },
              { value: "100%", label: "Unified Data" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-sm"
              >
                <p className="text-xl font-bold tabular-nums text-white">{stat.value}</p>
                <p className="text-[11px] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative flex items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-400">
          <span>{BRAND.attribution}</span>
          <a
            href={BRAND.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <Globe className="h-3.5 w-3.5" />
            {BRAND.website}
          </a>
        </div>
      </div>

      {/* Right Clean Sign-In Panel */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between p-6 sm:p-10 lg:p-12">
        {/* Top Mobile Brand Header */}
        <div className="flex items-center justify-between lg:justify-end">
          <div className="flex items-center gap-2.5 lg:hidden">
            <NeticksMark size="sm" />
            <div className="leading-tight">
              <p className="text-sm font-extrabold tracking-[0.12em]">
                {BRAND.productName}
              </p>
              <p className="text-[10px] text-[var(--muted)]">{BRAND.tagline}</p>
            </div>
          </div>
          <a
            href={BRAND.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <Globe className="h-3 w-3" />
            {BRAND.website}
          </a>
        </div>

        {/* Centered Auth Card */}
        <div className="mx-auto w-full max-w-[400px] py-10 space-y-7 animate-page-in">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Welcome back
            </h2>
            <p className="text-sm text-[var(--muted)]">
              Sign in to access your {BRAND.productName} workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="login-email" className="text-xs font-medium">
                Work Email
              </Label>
              <div className="relative mt-1">
                <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--muted)]" />
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  className="h-10.5 pl-9.5 rounded-lg"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="login-password" className="text-xs font-medium">
                  Password
                </Label>
                <button
                  type="button"
                  onClick={() =>
                    toast({
                      title: "Demo Account Ready",
                      description: "Click 'Explore Demo Workspace' below to sign in instantly.",
                      variant: "info",
                    })
                  }
                  className="text-xs font-medium text-[var(--primary)] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative mt-1">
                <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--muted)]" />
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  className="h-10.5 pl-9.5 pr-10 rounded-lg"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-2.5 rounded p-1 text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[var(--muted)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-[var(--primary)]"
              />
              Keep me signed in on this device
            </label>

            <Button
              type="submit"
              size="lg"
              className="w-full h-11 rounded-lg font-semibold shadow-sm"
              disabled={loading || demoLoading}
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </Button>
          </form>

          {/* Subtle Divider */}
          <div className="relative flex items-center py-0.5">
            <div className="flex-1 border-t border-[var(--border)]" />
            <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
              or
            </span>
            <div className="flex-1 border-t border-[var(--border)]" />
          </div>

          {/* One-Click Client Demo Entry */}
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full h-11 rounded-lg font-medium hover:border-[var(--primary)]/50 hover:bg-[var(--accent)]/50"
            disabled={loading || demoLoading}
            onClick={() => void performSignIn("admin@neticks.in", "demo-password", true)}
          >
            <Sparkles className="h-4 w-4 text-[var(--primary)]" />
            {demoLoading ? "Launching demo..." : "Explore Demo Workspace"}
          </Button>
        </div>

        {/* Bottom Copyright */}
        <p className="text-center text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} <strong className="text-[var(--foreground)]">{BRAND.productName}</strong> • {BRAND.attribution}
        </p>
      </div>
    </div>
  );
}
