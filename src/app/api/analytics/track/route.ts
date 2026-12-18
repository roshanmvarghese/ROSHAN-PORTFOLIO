import { NextRequest, NextResponse } from "next/server";
import { recordVisit } from "@/lib/analytics-store";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      path?: string;
      referrer?: string;
    };

    const visitPath = typeof body.path === "string" ? body.path : "/";
    // Do not count owner vault views in visitor traffic
    if (visitPath.startsWith("/vault")) {
      return NextResponse.json({ ok: true });
    }

    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip =
      forwardedFor?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    const userAgent = req.headers.get("user-agent") || "Unknown";
    const city = req.headers.get("x-vercel-ip-city");
    const country = req.headers.get("x-vercel-ip-country");
    const location =
      city && country
        ? `${decodeURIComponent(city)}, ${country}`
        : country || "Local / Direct";

    await recordVisit({
      ip,
      userAgent,
      path: visitPath.slice(0, 120),
      referrer: typeof body.referrer === "string" ? body.referrer : "",
      location,
    });

    // Return nothing sensitive — zero visitor metrics exposed publicly
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
