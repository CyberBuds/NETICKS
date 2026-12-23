import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  AUTH_MODE_COOKIE_NAME,
  DEMO_ADMIN_USER,
  USER_COOKIE_NAME,
  isMockMode,
} from "@/lib/auth/session";

export async function GET() {
  const jar = await cookies();
  const rawUser = jar.get(USER_COOKIE_NAME)?.value;
  const authMode = jar.get(AUTH_MODE_COOKIE_NAME)?.value ?? "session";

  if (rawUser) {
    try {
      return NextResponse.json({
        authenticated: true,
        mockMode: isMockMode(),
        authMode,
        user: JSON.parse(rawUser),
      });
    } catch {
      // Fallback below
    }
  }

  return NextResponse.json({
    authenticated: isMockMode(),
    mockMode: isMockMode(),
    authMode,
    user: DEMO_ADMIN_USER,
  });
}
