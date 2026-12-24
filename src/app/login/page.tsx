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
    <div className="relative min-h-screen overflow-hidden bg-[#f6f4fc] flex flex-col lg:flex-row">
      {/* Full-canvas layered obsidian + sweeping pink/purple ribbon backdrop (Desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block overflow-hidden">
        {/* Soft lavender-white right background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 84% 16%, #ffffff 0%, #f6f3fd 54%, #ece5fc 100%)",
          }}
        />

        {/* Soft diffused purple-pink glow beneath the right floating card */}
        <div
          className="absolute -bottom-24 right-[10%] h-[360px] w-[540px] rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(147,51,234,0.42) 0%, rgba(236,72,153,0.22) 50%, transparent 78%)",
          }}
        />

        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="ntk-obsidian" x1="0" y1="0" x2="760" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f0f15" />
              <stop offset="70%" stopColor="#121118" />
              <stop offset="100%" stopColor="#181224" />
            </linearGradient>
            <linearGradient id="ntk-ribbon-pink" x1="560" y1="0" x2="880" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ec3878" />
              <stop offset="35%" stopColor="#c026d3" />
              <stop offset="75%" stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#3b0764" />
            </linearGradient>
            <linearGradient id="ntk-ribbon-violet" x1="680" y1="0" x2="1040" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="45%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
            <linearGradient id="ntk-lavender-crescent" x1="760" y1="0" x2="1020" y2="860" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f8f6ff" />
              <stop offset="65%" stopColor="#f2ecfe" />
              <stop offset="100%" stopColor="#e5d9fb" />
            </linearGradient>
            <linearGradient id="ntk-bottom-glow" x1="560" y1="900" x2="1440" y2="620" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a833c7" stopOpacity="0.65" />
              <stop offset="45%" stopColor="#7c3aed" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0.15" />
            </linearGradient>
            <pattern id="ntk-grid" width="44" height="44" patternUnits="userSpaceOnUse">
              <path
                d="M 44 0 L 0 0 0 44"
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* 1. Soft bottom-right flowing purple ambient wave */}
          <path
            d="M 600 900 C 860 760, 1140 770, 1440 600 L 1440 900 Z"
            fill="url(#ntk-bottom-glow)"
          />

          {/* 2. Dark obsidian base extending beneath the pink/violet ribbons */}
          <path
            d="M 0 0 L 820 0 L 940 900 L 0 900 Z"
            fill="url(#ntk-obsidian)"
          />

          {/* 3. Vibrant pink-magenta sweeping ribbon (smooth top-to-bottom curve) */}
          <path
            d="M 555 0 L 720 0 C 660 155, 675 335, 735 510 C 790 670, 865 805, 965 900 L 775 900 C 725 785, 665 630, 620 465 C 575 295, 550 140, 555 0 Z"
            fill="url(#ntk-ribbon-pink)"
          />

          {/* 4. Secondary soft violet ribbon seamlessly flanking the pink band */}
          <path
            d="M 690 0 L 940 0 C 875 155, 795 325, 830 495 C 875 675, 975 805, 1185 900 L 905 900 C 815 780, 740 625, 700 455 C 660 285, 655 135, 690 0 Z"
            fill="url(#ntk-ribbon-violet)"
          />

          {/* 5. Crisp smooth lavender-white crescent sweeping gracefully behind the white card */}
          <path
            d="M 885 0 L 1440 0 L 1440 725 C 1275 845, 1020 875, 880 730 C 745 590, 725 350, 790 165 C 818 85, 850 32, 885 0 Z"
            fill="url(#ntk-lavender-crescent)"
          />

          {/* 6. Crisp high-contrast obsidian left diagonal panel */}
          <path
            d="M 0 0 L 570 0 C 598 155, 635 315, 695 475 C 755 635, 815 775, 865 900 L 0 900 Z"
            fill="url(#ntk-obsidian)"
          />

          {/* 7. Subtle architectural grid on obsidian hero only */}
          <path
            d="M 0 0 L 570 0 C 598 155, 635 315, 695 475 C 755 635, 815 775, 865 900 L 0 900 Z"
            fill="url(#ntk-grid)"
          />

          {/* 8. Continuous delicate pink-violet seam along the obsidian curve */}
          <path
            d="M 570 0 C 598 155, 635 315, 695 475 C 755 635, 815 775, 865 900"
            stroke="#f472b6"
            strokeWidth="1.25"
            strokeOpacity="0.32"
            fill="none"
          />
        </svg>
      </div>

      {/* Left Brand Showcase Panel */}
      <section className="relative z-10 flex flex-col justify-between bg-[#0f0f15] lg:bg-transparent px-7 py-9 sm:px-11 lg:w-[50%] xl:w-[52%] lg:px-14 lg:py-11 text-white">
        {/* Top Logo Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <NeticksMark size="lg" className="h-14 -ml-2" />
            <div className="leading-tight">
              <p className="text-2xl font-extrabold tracking-[0.05em] text-white whitespace-nowrap">
                {BRAND.productName}
                <sup className="ml-0.5 text-[11px] font-medium text-slate-300 align-super">®</sup>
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
        <div className="my-10 lg:my-0 max-w-[490px] space-y-5">
          {/* Gradient-outlined badge */}
          <div className="inline-flex rounded-full p-[1px] bg-gradient-to-r from-[#ff4b86]/75 via-[#c039e6]/75 to-[#7c3aed]/75">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#161221] px-4 py-1.5 text-xs font-medium text-slate-100">
              <Sparkles className="h-3.5 w-3.5 text-[#f472b6]" />
              {BRAND.subtitle}
            </div>
          </div>

          {/* Gradient Hero Heading */}
          <h1
            className="text-4xl sm:text-5xl xl:text-[52px] font-bold tracking-tight leading-[1.08] bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(95deg, #ff5492 0%, #e062d9 48%, #a78bfa 100%)",
            }}
          >
            {BRAND.tagline}
          </h1>

          <p className="text-[14.5px] leading-relaxed text-slate-200/90 max-w-[450px]">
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
          <div className="grid grid-cols-3 gap-3 pt-4 max-w-[430px]">
            {[
              { value: "11", label: "Business Modules" },
              { value: "75+", label: "Ready Views" },
              { value: "100%", label: "Unified Data" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-pink-400/35 bg-[#15121d]/85 px-3.5 py-3.5 backdrop-blur-sm shadow-[0_8px_24px_-12px_rgba(236,72,153,0.35)]"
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
        <div className="hidden lg:block max-w-[520px]">
          <div
            className="mb-4 h-px w-full opacity-70"
            style={{
              background:
                "linear-gradient(90deg, #ff4b86 0%, #c039e6 55%, rgba(124,58,237,0.12) 100%)",
            }}
          />
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>
              A product by <strong className="text-white font-semibold">CyberBuds</strong>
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
      <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-10 lg:w-[50%] xl:w-[48%]">
        {/* Top-Right Website Pill */}
        <a
          href={BRAND.websiteUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden lg:inline-flex absolute right-8 top-7 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-sm transition-colors hover:border-purple-300 hover:text-purple-700"
        >
          <Globe className="h-3.5 w-3.5 text-slate-500" />
          {BRAND.website}
        </a>

        {/* Floating White Card */}
        <div className="w-full max-w-[430px] rounded-[28px] border border-white bg-white p-8 sm:p-10 shadow-[0_30px_70px_-20px_rgba(91,33,182,0.2)] animate-page-in">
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
