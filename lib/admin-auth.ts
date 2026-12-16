import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "portfolio_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const RATE_LIMIT_WINDOW_MS = 1000 * 60 * 15; // 15 minutes
const MAX_FAILED_ATTEMPTS = 5;

export type AdminStorageMode = "local" | "github" | "disabled";

const failedAttempts = new Map<string, { count: number; resetAt: number }>();

function getSigningSecret(): string {
  const base = process.env.ADMIN_SESSION_SECRET?.trim() || process.env.ADMIN_PASSWORD?.trim() || "";
  return crypto.createHash("sha256").update(`portfolio-admin-v2:${base}`).digest("hex");
}

function signPayload(payload: string): string {
  return crypto.createHmac("sha256", getSigningSecret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function createSessionToken(): string {
  const exp = String(Date.now() + SESSION_TTL_MS);
  const sig = signPayload(exp);
  return `${exp}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [expStr, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = signPayload(expStr);
  return safeEqual(sig, expectedSig);
}

export function getAdminConfig() {
  const isDev = process.env.NODE_ENV === "development";
  const password = process.env.ADMIN_PASSWORD?.trim() || "";
  const hasStrongPassword = password.length >= 8;
  const hasGitHub = Boolean(
    process.env.GITHUB_TOKEN?.trim() && process.env.GITHUB_REPO?.trim()
  );

  // Never allow unauthenticated access in either development or production.
  if (!hasStrongPassword) {
    return {
      isDev,
      disabled: true,
      requiresPassword: true,
      storageMode: "disabled" as AdminStorageMode,
    };
  }

  const storageMode: AdminStorageMode = hasGitHub
    ? "github"
    : isDev
      ? "local"
      : "disabled";

  return {
    isDev,
    disabled: false,
    requiresPassword: true,
    storageMode,
  };
}

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    if (entry) failedAttempts.delete(ip);
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedLogin(ip: string) {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearFailedLogins(ip: string) {
  failedAttempts.delete(ip);
}

export function verifyPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD?.trim();
  if (!expected || expected.length < 8) return false;
  return safeEqual(input, expected);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const config = getAdminConfig();
  if (config.disabled) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;

  return verifySessionToken(token);
}

export async function setAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
