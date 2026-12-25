"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { AuthMode, ErpUser } from "@/lib/types/erp";
import { DEMO_ADMIN_USER } from "@/lib/auth/session";

const AUTH_STORAGE_KEY = "neticks_erp_auth_state_v3";

interface AuthState {
  user: ErpUser;
  authMode: AuthMode;
  siteUrl: string;
  apiKeyPreview?: string;
  isAuthenticated: boolean;
  authChecked: boolean;
}

interface LoginSessionInput {
  email: string;
  password: string;
  siteUrl?: string;
  guestDemo?: boolean;
}

interface LoginApiKeyInput {
  siteUrl: string;
  apiKey: string;
  apiSecret: string;
}

interface AuthContextValue extends AuthState {
  loginWithSession: (input: LoginSessionInput) => Promise<{ ok: boolean; error?: string }>;
  loginWithApiKey: (input: LoginApiKeyInput) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  switchDemoUser: (user: ErpUser) => void;
}

const DEFAULT_AUTH: AuthState = {
  user: DEMO_ADMIN_USER,
  authMode: "session",
  siteUrl: "https://app.neticks.in",
  isAuthenticated: false,
  authChecked: false,
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>(DEFAULT_AUTH);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AuthState>;
        if (parsed?.user?.email && parsed.isAuthenticated) {
          setState({
            ...DEFAULT_AUTH,
            ...parsed,
            isAuthenticated: true,
            authChecked: true,
          });
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }
    setState((prev) => ({ ...prev, authChecked: true }));
  }, []);

  const persist = useCallback((next: AuthState) => {
    const withChecked = { ...next, authChecked: true };
    setState(withChecked);
    try {
      if (withChecked.isAuthenticated) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(withChecked));
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const loginWithSession = useCallback(
    async ({ email, password, siteUrl, guestDemo }: LoginSessionInput) => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "session",
            email,
            password,
            siteUrl: siteUrl || state.siteUrl,
            guestDemo: Boolean(guestDemo),
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || "Sign in failed" };
        }
        persist({
          user: data.user,
          authMode: "session",
          siteUrl: data.siteUrl || siteUrl || state.siteUrl,
          isAuthenticated: true,
          authChecked: true,
        });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : "Network error" };
      }
    },
    [persist, state.siteUrl]
  );

  const loginWithApiKey = useCallback(
    async ({ siteUrl, apiKey, apiSecret }: LoginApiKeyInput) => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "api_key",
            siteUrl,
            apiKey,
            apiSecret,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || "API Key authentication failed" };
        }
        persist({
          user: data.user,
          authMode: "api_key",
          siteUrl: data.siteUrl || siteUrl,
          apiKeyPreview: data.apiKeyPreview,
          isAuthenticated: true,
          authChecked: true,
        });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : "Network error" };
      }
    },
    [persist]
  );

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore network errors in mock mode
    }
    persist({
      ...DEFAULT_AUTH,
      isAuthenticated: false,
      authChecked: true,
    });
  }, [persist]);

  const switchDemoUser = useCallback(
    (user: ErpUser) => {
      persist({
        ...state,
        user,
        authMode: "session",
        isAuthenticated: true,
        authChecked: true,
      });
    },
    [persist, state]
  );

  return (
    <AuthContext.Provider
      value={{
        ...state,
        loginWithSession,
        loginWithApiKey,
        logout,
        switchDemoUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
