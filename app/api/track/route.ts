import { NextRequest, NextResponse } from "next/server";

interface TrackPayload {
  hostname?: string;
  pathname?: string;
  search?: string;
  referrer?: string;
  screen?: string;
  viewport?: string;
  language?: string;
  timezone?: string;
}

function parseUserAgent(ua: string) {
  let os = "Unknown OS";
  if (/windows/i.test(ua)) os = "Windows";
  else if (/macintosh|mac os x/i.test(ua)) os = "macOS";
  else if (/android/i.test(ua)) os = "Android";
  else if (/iphone|ipad|ipod/i.test(ua)) os = "iOS";
  else if (/linux/i.test(ua)) os = "Linux";

  let browser = "Unknown Browser";
  if (/edg/i.test(ua)) browser = "Edge";
  else if (/chrome|crios/i.test(ua)) browser = "Chrome";
  else if (/firefox|fxios/i.test(ua)) browser = "Firefox";
  else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = "Safari";
  else if (/opera|opr/i.test(ua)) browser = "Opera";

  const isBot = /bot|googlebot|crawler|spider|robot|crawling|lighthouse|headless/i.test(ua);

  return { os, browser, isBot };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(req: NextRequest) {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.warn("Telegram tracking: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing.");
      return NextResponse.json({ message: "Configuration pending" }, { status: 200 });
    }

    const body: TrackPayload = await req.json().catch(() => ({}));
    const userAgent = req.headers.get("user-agent") || "";
    const { os, browser, isBot } = parseUserAgent(userAgent);

    // Skip automated crawlers to avoid spam
    if (isBot) {
      return NextResponse.json({ message: "Bot ignored" }, { status: 200 });
    }

    // Determine client IP
    const forwarded = req.headers.get("x-forwarded-for");
    const realIp = req.headers.get("x-real-ip");
    const ip = forwarded ? forwarded.split(",")[0].trim() : realIp || "Unknown IP";

    const isLocalIp =
      ip === "::1" ||
      ip === "127.0.0.1" ||
      ip.startsWith("192.168.") ||
      ip.startsWith("10.") ||
      body.hostname === "localhost" ||
      body.hostname === "127.0.0.1" ||
      ip === "Unknown IP";

    // Skip localhost visits during development unless TRACK_LOCALHOST is explicitly enabled
    if (isLocalIp && process.env.TRACK_LOCALHOST !== "true") {
      return NextResponse.json({ message: "Localhost visit ignored" }, { status: 200 });
    }

    // Determine location (Vercel headers or fallback to IP-API)
    let city = req.headers.get("x-vercel-ip-city");
    let country = req.headers.get("x-vercel-ip-country");
    let region = req.headers.get("x-vercel-ip-country-region");
    let isp = "";
    let mapUrl = "";

    if (!isLocalIp) {
      try {
        const geoRes = await fetch(
          `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,country,city,regionName,isp,lat,lon`,
          { signal: AbortSignal.timeout(3000) }
        );
        if (geoRes.ok) {
          const geoData = await geoRes.json();
          if (geoData.status === "success") {
            city = city || geoData.city;
            country = country || geoData.country;
            region = region || geoData.regionName;
            isp = geoData.isp;
            if (geoData.lat && geoData.lon) {
              mapUrl = `https://maps.google.com/?q=${geoData.lat},${geoData.lon}`;
            }
          }
        }
      } catch {
        // Fallback if IP-API is unreachable
      }

      if (!mapUrl && ip && ip !== "Unknown IP") {
        mapUrl = `https://ipinfo.io/${encodeURIComponent(ip)}`;
      }
    }

    const locationText = [city, region, country].filter(Boolean).join(", ") || (isLocalIp ? "Localhost / Internal" : "Unknown Location");
    const timestamp = new Date().toLocaleString("en-US", {
      timeZone: body.timezone || "Asia/Dhaka",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const lines = [
      `🚀 <b>New Portfolio Visitor!</b>`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `📍 <b>Location:</b> ${escapeHtml(locationText)}`,
      `🌐 <b>IP:</b> <code>${escapeHtml(ip)}</code>${isp ? ` (${escapeHtml(isp)})` : ""}`,
      ...(mapUrl ? [`🗺️ <b>Map:</b> <a href="${mapUrl}">Open Location in Map</a>`] : []),
      `🔗 <b>Referrer:</b> ${escapeHtml(body.referrer || "Direct")}`,
      `📄 <b>Visited:</b> <code>${escapeHtml(body.pathname || "/")}${escapeHtml(body.search || "")}</code>`,
      `💻 <b>Device:</b> ${escapeHtml(os)} · ${escapeHtml(browser)} · ${escapeHtml(body.screen || "N/A")}`,
      `🗣️ <b>Language:</b> ${escapeHtml(body.language || "N/A")}`,
      `⏰ <b>Time:</b> ${escapeHtml(timestamp)} (${escapeHtml(body.timezone || "Asia/Dhaka")})`,
    ];

    const message = lines.join("\n");

    const telegramRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
        disable_web_page_preview: false,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!telegramRes.ok) {
      const errText = await telegramRes.text();
      console.error("Failed to send Telegram notification:", errText);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Tracking API Error:", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
