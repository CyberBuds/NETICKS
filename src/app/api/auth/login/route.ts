import { NextResponse } from "next/server";
import { z } from "zod";
import {
  AUTH_MODE_COOKIE_NAME,
  DEMO_ADMIN_USER,
  DEMO_API_USER,
  SESSION_COOKIE_NAME,
  USER_COOKIE_NAME,
  isMockMode,
} from "@/lib/auth/session";

const sessionSchema = z.object({
  mode: z.literal("session"),
  email: z.string().min(3),
  password: z.string().min(1),
  siteUrl: z.string().optional(),
});

const apiKeySchema = z.object({
  mode: z.literal("api_key"),
  siteUrl: z.string().url("Please enter a valid backend Site URL"),
  apiKey: z.string().min(4),
  apiSecret: z.string().min(4),
});

const loginSchema = z.discriminatedUnion("mode", [sessionSchema, apiKeySchema]);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid login payload" },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const targetUrl = (
      input.siteUrl ||
      process.env.FRAPPE_URL ||
      "http://localhost:8000"
    ).replace(/\/+$/, "");

    // Live Frappe Backend mode
    if (!isMockMode()) {
      if (input.mode === "session") {
        const res = await fetch(`${targetUrl}/api/method/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ usr: input.email, pwd: input.password }),
        });

        if (!res.ok) {
          return NextResponse.json(
            { error: "Invalid Frappe username or password" },
            { status: 401 }
          );
        }

        const setCookie = res.headers.get("set-cookie") ?? "";
        const sidMatch = setCookie.match(/sid=([^;]+)/);
        const sid = sidMatch?.[1] ?? "";
        const data = await res.json();

        const user = {
          ...DEMO_ADMIN_USER,
          email: input.email,
          fullName: data.full_name || input.email,
          authMode: "session" as const,
        };

        const response = NextResponse.json({ ok: true, user, siteUrl: targetUrl });
        response.cookies.set(SESSION_COOKIE_NAME, sid, {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });
        response.cookies.set(AUTH_MODE_COOKIE_NAME, "session", {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });
        response.cookies.set(USER_COOKIE_NAME, JSON.stringify(user), {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });
        return response;
      }

      // API Key / Secret verification against Frappe
      const authHeader = `token ${input.apiKey}:${input.apiSecret}`;
      const res = await fetch(`${targetUrl}/api/method/frappe.auth.get_logged_user`, {
        headers: { Authorization: authHeader, Accept: "application/json" },
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Invalid API Key or API Secret" },
          { status: 401 }
        );
      }

      const data = await res.json();
      const user = {
        ...DEMO_API_USER,
        email: data.message || DEMO_API_USER.email,
        fullName: `API Key (${data.message || "service"})`,
        authMode: "api_key" as const,
      };
      const response = NextResponse.json({
        ok: true,
        user,
        siteUrl: targetUrl,
        apiKeyPreview: `${input.apiKey.slice(0, 4)}••••${input.apiKey.slice(-4)}`,
      });
      response.cookies.set(AUTH_MODE_COOKIE_NAME, "api_key", {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      response.cookies.set(USER_COOKIE_NAME, JSON.stringify(user), {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    }

    // Mock / Demo mode credential validation
    if (input.mode === "session") {
      const demoEmail = process.env.DEMO_USER_EMAIL || "admin@neticks.in";
      const demoPassword = process.env.DEMO_USER_PASSWORD || "Neticks@2026";
      const isGuestDemo = body?.guestDemo === true;

      if (
        !isGuestDemo &&
        (input.email.trim().toLowerCase() !== demoEmail.toLowerCase() ||
          input.password !== demoPassword)
      ) {
        return NextResponse.json(
          { error: "Invalid email or password. Please try again." },
          { status: 401 }
        );
      }

      const user = {
        ...DEMO_ADMIN_USER,
        email: isGuestDemo ? demoEmail : input.email.trim(),
        fullName: DEMO_ADMIN_USER.fullName,
        authMode: "session" as const,
      };
      const response = NextResponse.json({
        ok: true,
        mode: "mock",
        user,
        siteUrl: targetUrl,
      });
      response.cookies.set(SESSION_COOKIE_NAME, "mock-sid-demo-session", {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      response.cookies.set(AUTH_MODE_COOKIE_NAME, "session", {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      response.cookies.set(USER_COOKIE_NAME, JSON.stringify(user), {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    }

    const preview =
      input.apiKey.length >= 8
        ? `${input.apiKey.slice(0, 4)}••••${input.apiKey.slice(-4)}`
        : "demo••••key";

    const response = NextResponse.json({
      ok: true,
      mode: "mock",
      user: DEMO_API_USER,
      siteUrl: targetUrl,
      apiKeyPreview: preview,
    });
    response.cookies.set(AUTH_MODE_COOKIE_NAME, "api_key", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    response.cookies.set(USER_COOKIE_NAME, JSON.stringify(DEMO_API_USER), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Authentication error" },
      { status: 500 }
    );
  }
}
