"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Check,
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
    <div className="relative min-h-screen overflow-hidden bg-[#f4f1fb] flex flex-col lg:flex-row">
      {/* Full-canvas layered dark obsidian + flowing pink/purple wave backdrop (Desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {/* Right subtle soft lavender base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 82% 20%, #ffffff 0%, #f3effd 55%, #eae3fb 100%)",
          }}
        />

        {/* Subtle right bottom purple ambient glow behind floating card */}
        <div
          className="absolute -bottom-32 left-[35%] h-[520px] w-[520px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(236,72,153,0.22) 45%, transparent 72%)",
          }}
        />

        {/* Deep obsidian left hero half + faint grid */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="wave-pink-purple" x1="560" y1="0" x2="920" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d93b78" />
              <stop offset="45%" stopColor="#a834c8" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
            <linearGradient id="wave-violet-soft" x1="720" y1="0" x2="1080" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#2e1065" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="wave-lavender" x1="700" y1="0" x2="1120" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5f3ff" />
              <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0.65" />
            </linearGradient>
            <pattern id="dark-grid" width="44" height="44" patternUnits="userSpaceOnUse">
              <path
                d="M 44 0 L 0 0 0 44"
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
              />
            </pattern>
            <linearGradient id="hero-obsidian" x1="0" y1="0" x2="860" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f0f15" />
              <stop offset="65%" stopColor="#121118" />
              <stop offset="100%" stopColor="#181224" />
            </linearGradient>
          </defs>

          {/* Back lavender ribbon */}
          <path
            d="M 650 0 C 890 120, 740 310, 860 520 C 960 695, 1140 770, 1210 900 L 0 900 L 0 0 Z"
            fill="url(#wave-lavender)"
          />

          {/* Soft violet wave */}
          <path
            d="M 620 0 C 855 110, 700 320, 815 540 C 905 710, 1085 785, 1165 900 L 0 900 L 0 0 Z"
            fill="url(#wave-violet-soft)"
          />

          {/* Vibrant pink-to-purple mid wave */}
          <path
            d="M 595 0 C 785 115, 645 340, 760 560 C 845 725, 1005 795, 1060 900 L 0 900 L 0 0 Z"
            fill="url(#wave-pink-purple)"
          />

          {/* Deep dark charcoal diagonal sweep */}
          <path
            d="M 0 0 L 580 0 C 660 190, 735 390, 825 605 C 885 745, 950 830, 985 900 L 0 900 Z"
            fill="url(#hero-obsidian)"
          />

          {/* Faint architectural grid overlay on dark side */}
          <path
            d="M 0 0 L 580 0 C 660 190, 735 390, 825 605 C 885 745, 950 830, 985 900 L 0 900 Z"
            fill="url(#dark-grid)"
          />
        </svg>
      </div>

      {/* Left Brand Showcase Panel */}
      <section className="relative z-10 flex flex-col justify-between bg-[#0f0f15] lg:bg-transparent px-7 py-9 sm:px-11 lg:w-[54%] xl:w-[55%] lg:px-14 lg:py-11 text-white">
        {/* Top Logo Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <NeticksMark size="lg" />
            <div className="leading-tight">
              <p className="text-xl sm:text-2xl font-extrabold tracking-[0.06em] text-white flex items-start">
                {BRAND.productName}
                <sup className="ml-0.5 text-[10px] font-semibold text-slate-300">®</sup>
              </p>
              <p className="text-xs font-medium text-slate-300">
                {BRAND.attribution}
              </p>
            </div>
          </div>

          <a
            href={BRAND.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex lg:hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200"
          >
            <Globe className="h-3 w-3" />
            {BRAND.website}
          </a>
        </div>

        {/* Hero Copy */}
        <div className="my-10 lg:my-0 max-w-lg space-y-5">
          {/* Gradient-outlined badge */}
          <div className="inline-flex rounded-full p-[1px] bg-gradient-to-r from-[#ff4b86]/70 via-[#c039e6]/70 to-[#7c3aed]/70">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#161221] px-4 py-1.5 text-xs font-medium text-slate-100">
              <Sparkles className="h-3.5 w-3.5 text-[#f472b6]" />
              {BRAND.subtitle}
            </div>
          </div>

          {/* Gradient Hero Heading */}
          <h1
            className="text-4xl sm:text-5xl xl:text-[54px] font-bold tracking-tight leading-[1.08] bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(95deg, #ff5492 0%, #e062d9 48%, #a78bfa 100%)",
            }}
          >
            {BRAND.tagline}
          </h1>

          <p className="text-[15px] leading-relaxed text-slate-200/90 max-w-[460px]">
            Unify finance, sales, procurement, inventory, manufacturing, HR, projects,
            and customer support inside one fast, intuitive platform built for modern teams.
          </p>

          {/* Feature Checklist */}
          <ul className="space-y-3 pt-2">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3.5 text-sm text-slate-100">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-pink-400/50 bg-pink-500/[0.08] text-pink-300 shadow-[0_0_16px_-4px_rgba(236,72,153,0.45)]">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>

          {/* 3 Metric Cards */}
          <div className="grid grid-cols-3 gap-3 pt-4 max-w-md">
            {[
              { value: "11", label: "Business Modules" },
              { value: "75+", label: "Ready Views" },
              { value: "100%", label: "Unified Data" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-pink-400/35 bg-[#15121d]/80 px-3.5 py-3.5 backdrop-blur-sm shadow-[0_8px_24px_-12px_rgba(236,72,153,0.35)]"
              >
                <p className="text-xl sm:text-2xl font-bold tabular-nums text-white leading-none">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11px] text-slate-300 truncate">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Left Footer with gradient hairline */}
        <div className="hidden lg:block max-w-xl">
          <div
            className="mb-4 h-px w-full opacity-60"
            style={{
              background:
                "linear-gradient(90deg, #ff4b86 0%, #c039e6 50%, rgba(124,58,237,0.15) 100%)",
            }}
          />
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>
              {BRAND.attribution.replace("CyberBuds", "")}
              <strong className="text-white font-semibold">CyberBuds</strong>
            </span>
            <a
              href={BRAND.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Globe className="h-3.5 w-3.5" />
              {BRAND.website}
            </a>
          </div>
        </div>
      </section>

      {/* Right Floating Sign-In Card */}
      <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-10 lg:w-[46%] xl:w-[45%]">
        {/* Top-Right Website Pill */}
        <a
          href={BRAND.websiteUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden lg:inline-flex absolute right-8 top-7 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-sm transition-colors hover:border-purple-300 hover:text-purple-700"
        >
          <Globe className="h-3.5 w-3.5 text-slate-500" />
          {BRAND.website}
        </a>

        {/* Floating White Card */}
        <div className="w-full max-w-[440px] rounded-[28px] border border-white/80 bg-white/95 p-8 sm:p-10 shadow-[0_28px_70px_-20px_rgba(91,33,182,0.18)] backdrop-blur-md animate-page-in">
          <div className="space-y-1.5">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              Welcome back
            </h2>
            <p className="text-sm text-slate-500">
              Sign in to access your {BRAND.productName} workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Work Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11.5 w-full rounded-xl border border-slate-200 bg-white pl-10.5 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-purple-500 focus:outline-none focus:ring-3 focus:ring-purple-500/15"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    toast({
                      title: "Demo Account Ready",
                      description: "Click 'Explore Demo Workspace' below to sign in instantly.",
                      variant: "info",
                    })
                  }
                  className="text-xs font-semibold text-[#9333ea] hover:text-[#7e22ce] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11.5 w-full rounded-xl border border-slate-200 bg-white pl-10.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-purple-500 focus:outline-none focus:ring-3 focus:ring-purple-500/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-2.5 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Custom pink-purple gradient checkbox */}
            <label className="flex items-center gap-2.5 pt-0.5 text-xs font-medium text-slate-600 cursor-pointer select-none">
              <button
                type="button"
                role="checkbox"
                aria-checked={remember}
                onClick={() => setRemember((r) => !r)}
                className={`flex h-4.5 w-4.5 items-center justify-center rounded-md transition-all cursor-pointer ${
                  remember
                    ? "bg-gradient-to-br from-[#ef3b7d] to-[#9333ea] text-white shadow-xs"
                    : "border border-slate-300 bg-white"
                }`}
              >
                {remember && <Check className="h-3 w-3 stroke-[3]" />}
              </button>
              <span>Keep me signed in on this device</span>
            </label>

            {/* Primary Gradient Sign In Button */}
            <button
              type="submit"
              disabled={loading || demoLoading}
              className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(192,38,211,0.65)] transition-all hover:brightness-105 hover:shadow-[0_16px_32px_-10px_rgba(192,38,211,0.8)] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              style={{
                background:
                  "linear-gradient(90deg, #ee3a7d 0%, #a833c7 52%, #6b21a8 100%)",
              }}
            >
              <span>{loading ? "Signing in..." : "Sign in"}</span>
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              OR
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Secondary Demo Workspace Button */}
          <button
            type="button"
            disabled={loading || demoLoading}
            onClick={() => void performSignIn("admin@neticks.in", "demo-password", true)}
            className="inline-flex h-11.5 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-purple-300 hover:bg-purple-50/50 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#d946ef]" />
            <span>{demoLoading ? "Launching demo..." : "Explore Demo Workspace"}</span>
          </button>

          {/* Card Footer */}
          <p className="mt-7 text-center text-[11px] text-slate-500">
            © {new Date().getFullYear()}{" "}
            <strong className="font-bold text-slate-800">{BRAND.productName}</strong>
            {" • "}
            {BRAND.attribution}
          </p>
        </div>
      </section>
    </div>
  );
}
