import { NextRequest, NextResponse } from "next/server";
import { recordContactMessage } from "@/lib/analytics-store";

export const dynamic = "force-dynamic";

const GOOGLE_FORM_ACTION_URL =
  process.env.GOOGLE_FORM_ACTION_URL ||
  "https://docs.google.com/forms/d/e/1FAIpQLSdJO2KB9lWwnWCXVDmkDXgkBSL_WMMgzxWUFZWw1WH0w7LWlA/formResponse";

const GOOGLE_FORM_FIELDS = {
  name: "entry.1084876397",
  email: "entry.1896927311",
  subject: "entry.1445692298",
  message: "entry.1649703433",
} as const;

async function submitToGoogleForm(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  const formBody = new URLSearchParams({
    [GOOGLE_FORM_FIELDS.name]: payload.name,
    [GOOGLE_FORM_FIELDS.email]: payload.email,
    [GOOGLE_FORM_FIELDS.subject]: payload.subject,
    [GOOGLE_FORM_FIELDS.message]: payload.message,
    fvv: "1",
    pageHistory: "0",
    submit: "Submit",
  });

  const res = await fetch(GOOGLE_FORM_ACTION_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formBody.toString(),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });

  return res.ok;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject =
      typeof body.subject === "string" && body.subject.trim()
        ? body.subject.trim()
        : "General Inquiry";
    const message =
      typeof body.message === "string" && body.message.trim()
        ? body.message.trim()
        : "Inquiry submitted (Name & Email provided).";

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email address are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const deliveredToForm = await submitToGoogleForm({
      name,
      email,
      subject,
      message,
    });

    if (!deliveredToForm) {
      return NextResponse.json(
        { error: "Unable to deliver message to form right now." },
        { status: 502 }
      );
    }

    // Also record a copy in the Owner Vault inbox
    await recordContactMessage({ name, email, subject, message }).catch(
      () => null
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to deliver message right now." },
      { status: 500 }
    );
  }
}
