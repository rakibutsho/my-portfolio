import { NextRequest, NextResponse } from "next/server";
import {
  checkLoginRateLimit,
  clearAdminSessionCookie,
  clearFailedLogins,
  getAdminConfig,
  isAdminAuthenticated,
  recordFailedLogin,
  setAdminSessionCookie,
  verifyPassword,
} from "@/lib/admin-auth";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

export async function GET() {
  const config = getAdminConfig();
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    disabled: config.disabled,
    requiresPassword: config.requiresPassword,
    storageMode: config.storageMode,
  });
}

export async function POST(req: NextRequest) {
  const config = getAdminConfig();
  if (config.disabled) {
    return NextResponse.json(
      {
        error:
          "Admin studio is locked. Set ADMIN_PASSWORD (8+ characters) in .env.local or Vercel environment variables.",
      },
      { status: 403 }
    );
  }

  const ip = getClientIp(req);
  const limit = checkLoginRateLimit(ip);
  if (!limit.allowed) {
    const mins = Math.max(1, Math.ceil(limit.retryAfterSeconds / 60));
    return NextResponse.json(
      { error: `Too many failed attempts. Try again in ${mins} minute(s).` },
      { status: 429 }
    );
  }

  const body = (await req.json().catch(() => ({}))) as { password?: string };
  if (!body.password || !verifyPassword(body.password)) {
    recordFailedLogin(ip);
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  clearFailedLogins(ip);
  await setAdminSessionCookie();
  return NextResponse.json({ authenticated: true });
}

export async function DELETE() {
  await clearAdminSessionCookie();
  return NextResponse.json({ authenticated: false });
}
