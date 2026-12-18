import { NextResponse } from "next/server";
import {
  getOwnerAnalyticsSnapshot,
  resetAnalyticsStats,
} from "@/lib/analytics-store";
import { isOwnerAuthenticated } from "@/lib/owner-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const authed = await isOwnerAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const snapshot = await getOwnerAnalyticsSnapshot();
  return NextResponse.json(snapshot);
}

export async function DELETE() {
  const authed = await isOwnerAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await resetAnalyticsStats();
  const snapshot = await getOwnerAnalyticsSnapshot();
  return NextResponse.json(snapshot);
}
