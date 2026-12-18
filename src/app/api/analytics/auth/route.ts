import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  isOwnerAuthenticated,
  SESSION_COOKIE_NAME,
  verifyOwnerPasscode,
} from "@/lib/owner-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isOwnerAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      passcode?: string;
    };
    const passcode = typeof body.passcode === "string" ? body.passcode : "";

    if (!passcode || !verifyOwnerPasscode(passcode)) {
      return NextResponse.json(
        { error: "Invalid passcode." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Authentication error." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
