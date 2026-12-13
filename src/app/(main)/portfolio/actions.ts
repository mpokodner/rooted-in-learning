"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  PORTFOLIO_COOKIE,
  PORTFOLIO_COOKIE_MAX_AGE,
  isCorrectPassword,
  portfolioAccessToken,
} from "@/lib/portfolio";
import { getRatelimit } from "@/lib/ratelimit";

export type UnlockState = { error?: string };

export async function unlockPortfolio(
  _prev: UnlockState,
  formData: FormData
): Promise<UnlockState> {
  if (!process.env.PORTFOLIO_PASSWORD) {
    return { error: "This page isn't open to visitors yet." };
  }

  try {
    const h = await headers();
    const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const { success } = await getRatelimit().limit(`portfolio:${ip}`);
    if (!success) return { error: "Too many tries. Wait a minute and try again." };
  } catch {
    // Rate limiting is unavailable without Upstash env vars (local dev). Continue.
  }

  const attempt = String(formData.get("password") ?? "");
  if (!isCorrectPassword(attempt)) {
    return { error: "That password didn't work. Check with Michelle for the current one." };
  }

  const cookieStore = await cookies();
  cookieStore.set(PORTFOLIO_COOKIE, portfolioAccessToken()!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/portfolio",
    maxAge: PORTFOLIO_COOKIE_MAX_AGE,
  });

  redirect("/portfolio");
}
