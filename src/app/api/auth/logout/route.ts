import { NextResponse } from "next/server";
import {
  AUTH_MODE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  USER_COOKIE_NAME,
} from "@/lib/auth/session";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE_NAME);
  res.cookies.delete(AUTH_MODE_COOKIE_NAME);
  res.cookies.delete(USER_COOKIE_NAME);
  return res;
}
