import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  AUTH_MODE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  isMockMode,
} from "@/lib/auth/session";

/**
 * Server-side Frappe REST Proxy.
 * Handles both authentication strategies seamlessly:
 *  - User Session Cookie (`Cookie: sid=<value>`)
 *  - Service Account API Key / Secret (`Authorization: token <key>:<secret>`)
 */
async function proxyRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const targetPath = path.join("/");

  if (isMockMode()) {
    return NextResponse.json(
      {
        mock: true,
        message:
          "Frontend is running in mock prototype mode. Set NEXT_PUBLIC_USE_MOCK=false and FRAPPE_URL in .env.local to proxy live requests.",
        targetPath,
      },
      { status: 200 }
    );
  }

  const baseUrl = (process.env.FRAPPE_URL || "").replace(/\/+$/, "");
  if (!baseUrl) {
    return NextResponse.json(
      { error: "FRAPPE_URL is not configured on the server" },
      { status: 500 }
    );
  }

  const jar = await cookies();
  const authMode = jar.get(AUTH_MODE_COOKIE_NAME)?.value ?? "session";
  const sid = jar.get(SESSION_COOKIE_NAME)?.value;

  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": req.headers.get("content-type") || "application/json",
  };

  if (
    authMode === "api_key" &&
    process.env.FRAPPE_API_KEY &&
    process.env.FRAPPE_API_SECRET
  ) {
    headers.Authorization = `token ${process.env.FRAPPE_API_KEY}:${process.env.FRAPPE_API_SECRET}`;
  } else if (sid) {
    headers.Cookie = `sid=${sid}`;
  } else if (process.env.FRAPPE_API_KEY && process.env.FRAPPE_API_SECRET) {
    headers.Authorization = `token ${process.env.FRAPPE_API_KEY}:${process.env.FRAPPE_API_SECRET}`;
  }

  const url = new URL(`${baseUrl}/${targetPath}`);
  req.nextUrl.searchParams.forEach((val, key) => url.searchParams.set(key, val));

  const body =
    req.method === "GET" || req.method === "HEAD" ? undefined : await req.text();

  try {
    const upstream = await fetch(url.toString(), {
      method: req.method,
      headers,
      body,
    });
    const text = await upstream.text();
    return new NextResponse(text, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") || "application/json",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Frappe upstream unreachable" },
      { status: 502 }
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
