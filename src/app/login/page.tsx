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
    <div className="relative min-h-dvh lg:h-dvh overflow-x-hidden lg:overflow-hidden bg-[#f5f2fc] flex flex-col lg:flex-row">
      {/* Full-canvas exact organic wave backdrop matching NETICKS mockup (Desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block overflow-hidden">
        {/* Soft lavender-white right background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 92% 10%, #ffffff 0%, #f5f1fe 52%, #e9e0fb 100%)",
          }}
        />

        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            {/* Dark obsidian charcoal gradient for left hero */}
            <linearGradient id="m-obsidian" x1="0" y1="0" x2="720" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f0f14" />
              <stop offset="72%" stopColor="#121118" />
              <stop offset="100%" stopColor="#191323" />
            </linearGradient>

            {/* Subtle dark architectural grid */}
            <pattern id="m-grid" width="46" height="46" patternUnits="userSpaceOnUse">
              <path
                d="M 46 0 L 0 0 0 46"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            </pattern>

            {/* Top-center rose/magenta lobe gradient */}
            <linearGradient id="m-top-pink" x1="590" y1="0" x2="770" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d13b72" />
              <stop offset="55%" stopColor="#9b2f76" />
              <stop offset="100%" stopColor="#3f1a47" />
            </linearGradient>

            {/* Top-center periwinkle/violet lobe hugging white crescent */}
            <linearGradient id="m-top-violet" x1="690" y1="0" x2="900" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="40%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#5b21b6" />
            </linearGradient>

            {/* Bottom sweeping plum-to-pink wave seamlessly fading right */}
            <linearGradient id="m-bottom-wave" x1="650" y1="880" x2="1400" y2="740" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c9387a" stopOpacity="0.72" />
              <stop offset="32%" stopColor="#7e22ce" stopOpacity="0.65" />
              <stop offset="68%" stopColor="#a78bfa" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#ede9fe" stopOpacity="0" />
            </linearGradient>

            {/* Bottom-right pale lilac ambient glow */}
            <linearGradient id="m-bottom-right" x1="900" y1="900" x2="1440" y2="620" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#c4b5fd" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#ede9fe" stopOpacity="0.1" />
            </linearGradient>

            {/* Soft white-lavender body behind the floating card */}
            <linearGradient id="m-white-wave" x1="780" y1="80" x2="1120" y2="820" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f9f7ff" />
              <stop offset="58%" stopColor="#f2ecfe" />
              <stop offset="100%" stopColor="#e8defb" />
            </linearGradient>
          </defs>

          {/* 1. Bottom-right pale violet sweeping glow */}
          <path
            d="M 880 900 C 1060 760, 1260 690, 1440 580 L 1440 900 Z"
            fill="url(#m-bottom-right)"
          />

          {/* 2. Dark obsidian background base (clipped well inside left half so it never pokes under the card) */}
          <path
            d="M 0 0 L 820 0 L 880 900 L 0 900 Z"
            fill="url(#m-obsidian)"
          />

          {/* 3. Top-center warm rose/magenta curved lobe (peeks at top between obsidian & violet) */}
          <path
            d="M 580 0 L 820 0 C 790 120, 770 260, 785 400 L 660 400 C 640 240, 620 110, 580 0 Z"
            fill="url(#m-top-pink)"
          />

          {/* 4. Top-center soft violet ribbon curving smoothly down-left behind the lavender wave */}
          <path
            d="M 685 0 L 960 0 L 920 900 L 720 900 C 670 720, 640 520, 665 320 C 685 170, 725 65, 760 0 Z"
            fill="url(#m-top-violet)"
          />

          {/* 5. Dark obsidian sweeping left-to-bottom organic edge */}
          <path
            d="M 0 0 L 598 0 C 625 90, 668 185, 725 275 C 825 435, 900 620, 945 900 L 0 900 Z"
            fill="url(#m-obsidian)"
          />

          {/* 6. Grid pattern strictly inside obsidian hero */}
          <path
            d="M 0 0 L 598 0 C 625 90, 668 185, 725 275 C 825 435, 900 620, 945 900 L 0 900 Z"
            fill="url(#m-grid)"
          />

          {/* 7. Huge rounded white-lavender organic wave embracing the entire right floating card */}
          <path
            d="M 920 0 L 1440 0 L 1440 900 L 915 900 C 875 760, 815 540, 790 365 C 760 190, 775 75, 920 0 Z"
            fill="url(#m-white-wave)"
          />

          {/* 8. Soft continuous pink-to-plum bottom mist wave sweeping smoothly right under the card */}
          <path
            d="M 620 900 C 760 805, 960 765, 1440 645 L 1440 900 Z"
            fill="url(#m-bottom-wave)"
          />
        </svg>
      </div>

      {/* Left Brand Showcase Panel */}
      <section className="relative z-10 flex flex-col justify-between bg-[#0f0f14] lg:bg-transparent px-7 py-6 sm:px-11 lg:w-[56%] xl:w-[56%] lg:px-11 xl:px-14 lg:py-6 xl:py-9 text-white">
        {/* Top Logo Row */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5">
            <NeticksMark size="lg" className="h-[46px] xl:h-[52px] -ml-2.5" />
            <div className="leading-[1.08]">
              <p className="text-[23px] xl:text-[26px] font-extrabold tracking-[0.04em] text-white whitespace-nowrap">
                {BRAND.productName}
                <sup className="ml-0.5 text-[11px] font-semibold text-slate-200 align-super">®</sup>
              </p>
              <p className="text-[11.5px] xl:text-[12.5px] font-medium text-slate-200/90 mt-0.5">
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
        <div className="my-6 lg:my-0 max-w-[540px] space-y-3.5 xl:space-y-5">
          {/* Gradient-outlined badge */}
          <div className="inline-flex rounded-full p-[1px] bg-gradient-to-r from-[#ff4b86]/75 via-[#c039e6]/70 to-[#7c3aed]/75">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#17121f] px-3.5 py-1 xl:px-4 xl:py-1.5 text-[11.5px] xl:text-[12.5px] font-medium text-slate-100">
              <Sparkles className="h-3.5 w-3.5 text-[#f472b6]" />
              {BRAND.subtitle}
            </div>
          </div>

          {/* Gradient Hero Heading */}
          <h1
            className="text-3xl sm:text-4xl xl:text-[52px] font-bold tracking-tight leading-[1.06] bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(95deg, #ff5492 0%, #e062d9 46%, #a78bfa 100%)",
            }}
          >
            {BRAND.tagline}
          </h1>

          <p className="text-[13.5px] xl:text-[15px] leading-relaxed text-slate-200/90 max-w-[495px]">
            Unify finance, sales, procurement, inventory, manufacturing, HR, projects,
            and customer support inside one fast, intuitive platform built for modern teams.
          </p>

          {/* Feature Checklist */}
          <ul className="space-y-2 xl:space-y-3 pt-0.5 xl:pt-1.5">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-[13px] xl:text-[14.5px] text-slate-100">
                <span className="flex h-8 w-8 xl:h-9 xl:w-9 shrink-0 items-center justify-center rounded-xl border border-pink-400/55 bg-pink-500/[0.08] text-pink-300 shadow-[0_0_16px_-4px_rgba(236,72,153,0.45)]">
                  <Icon className="h-4 w-4 xl:h-4.5 xl:w-4.5" />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>

          {/* 3 Metric Cards */}
          <div className="grid grid-cols-3 gap-3 pt-2 xl:pt-4 max-w-[520px]">
            {[
              { value: "11", label: "Business Modules" },
              { value: "75+", label: "Ready Views" },
              { value: "100%", label: "Unified Data" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-pink-400/40 bg-[#14111c]/80 px-3.5 py-2.5 xl:px-4 xl:py-3.5 backdrop-blur-sm shadow-[0_8px_24px_-12px_rgba(236,72,153,0.35)]"
              >
                <p className="text-xl xl:text-2xl font-bold tabular-nums text-white leading-none">
                  {stat.value}
                </p>
                <p className="mt-1 xl:mt-1.5 text-[11px] xl:text-xs text-slate-300 truncate">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Left Footer with full gradient hairline */}
        <div className="hidden lg:block max-w-[700px] shrink-0">
          <div
            className="mb-3 h-px w-full opacity-75"
            style={{
              background:
                "linear-gradient(90deg, #ff4b86 0%, #c039e6 55%, rgba(168,85,247,0.3) 100%)",
            }}
          />
          <div className="flex items-center justify-between text-[12.5px] text-slate-300">
            <span>
              A product by <strong className="text-white font-semibold">Citrine Technologies</strong>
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

      {/* Right Floating Sign-In Card — fits cleanly within 100dvh */}
      <section className="relative z-10 flex flex-1 flex-col items-center lg:items-end justify-center px-5 py-6 sm:px-10 lg:pr-10 xl:pr-12 lg:pl-2 lg:py-4 lg:w-[44%] xl:w-[44%]">
        {/* Top-Right Website Pill */}
        <a
          href={BRAND.websiteUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden lg:inline-flex absolute right-8 xl:right-12 top-5 xl:top-7 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-sm transition-colors hover:border-purple-300 hover:text-purple-700"
        >
          <Globe className="h-3.5 w-3.5 text-slate-500" />
          {BRAND.website}
        </a>

        {/* Floating White Card */}
        <div className="w-full max-w-[490px] lg:mt-6 rounded-[24px] xl:rounded-[28px] border border-white bg-white px-7 py-6 sm:px-9 sm:py-7 xl:px-11 xl:py-9 shadow-[0_32px_80px_-24px_rgba(91,33,182,0.18)] animate-page-in">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-[28px] xl:text-[32px] font-bold tracking-tight text-slate-950">
              Welcome back
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Sign in to access your {BRAND.productName} workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 xl:mt-7 space-y-3.5 xl:space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Work Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-3 xl:top-3.5 h-4 w-4 xl:h-4.5 xl:w-4.5 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-10.5 xl:h-11.5 w-full rounded-xl border border-slate-200 bg-white pl-10.5 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-purple-500 focus:outline-none focus:ring-3 focus:ring-purple-500/15"
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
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
                <Lock className="pointer-events-none absolute left-3.5 top-3 xl:top-3.5 h-4 w-4 xl:h-4.5 xl:w-4.5 text-slate-400" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-10.5 xl:h-11.5 w-full rounded-xl border border-slate-200 bg-white pl-10.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-purple-500 focus:outline-none focus:ring-3 focus:ring-purple-500/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-2 xl:top-2.5 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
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
              className="mt-1 inline-flex h-11 xl:h-12 w-full items-center justify-center gap-2 rounded-xl text-sm xl:text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(192,38,211,0.65)] transition-all hover:brightness-105 hover:shadow-[0_16px_32px_-10px_rgba(192,38,211,0.8)] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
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
          <div className="my-4 xl:my-5 flex items-center gap-3">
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
            className="inline-flex h-10.5 xl:h-11.5 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-purple-300 hover:bg-purple-50/50 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#d946ef]" />
            <span>{demoLoading ? "Launching demo..." : "Explore Demo Workspace"}</span>
          </button>

          {/* Card Footer */}
          <p className="mt-5 xl:mt-6 text-center text-[11px] text-slate-500">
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
