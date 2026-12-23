import type { AuthMode, ErpUser } from "@/lib/types/erp";

export const SESSION_COOKIE_NAME = "frappe_erp_sid";
export const AUTH_MODE_COOKIE_NAME = "frappe_erp_auth_mode";
export const USER_COOKIE_NAME = "frappe_erp_user";

export interface SessionPayload {
  user: ErpUser;
  authMode: AuthMode;
  siteUrl: string;
  apiKeyPreview?: string;
}

export const DEMO_ADMIN_USER: ErpUser = {
  id: "USR-0001",
  email: "admin@neticks.in",
  fullName: "Elena Vance",
  role: "System Manager",
  department: "Executive",
  status: "Active",
  lastActive: "2026-12-23",
  authMode: "session",
};

export const DEMO_API_USER: ErpUser = {
  id: "USR-SVC-01",
  email: "erp-sync@neticks.in",
  fullName: "API Service Account",
  role: "System Manager",
  department: "IT & Integrations",
  status: "Active",
  lastActive: "2026-12-23",
  authMode: "api_key",
};

export function isMockMode(): boolean {
  return process.env.NEXT_PUBLIC_USE_MOCK !== "false";
}
