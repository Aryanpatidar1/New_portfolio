import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const TARGET_EMAIL = "aryanpatidar467952@gmail.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  delivery: "resend" | "formsubmit" | "stored";
}

async function saveInquiryLocally(entry: StoredInquiry) {
  try {
    const dir = path.join(process.cwd(), "data");
    const file = path.join(dir, "inquiries.json");
    await mkdir(dir, { recursive: true });
    let existing: StoredInquiry[] = [];
    try {
      const raw = await readFile(file, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.unshift(entry);
    await writeFile(file, JSON.stringify(existing, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter a project or subject." },
      { status: 400 }
    );
  }
  if (message.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Please write a brief message (at least 5 characters)." },
      { status: 400 }
    );
  }

  let delivery: "resend" | "formsubmit" | "stored" = "stored";
  let activationRequired = false;

  // 1) Use Resend if configured in environment variables
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
          to: [TARGET_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });
      if (resendRes.ok) {
        delivery = "resend";
      }
    } catch {
      // Fallback below
    }
  }

  // 2) Otherwise send via FormSubmit AJAX directly to Aryan's Gmail (zero API key needed)
  if (delivery === "stored") {
    try {
      const origin =
        req.headers.get("origin") ?? "https://new-portfolio-six-sigma-67.vercel.app";
      const fsRes = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: origin,
        },
        body: JSON.stringify({
          name,
          email,
          _subject: `Portfolio Inquiry: ${subject}`,
          _replyto: email,
          _template: "table",
          subject,
          message,
        }),
      });

      if (fsRes.ok) {
        const fsJson = (await fsRes.json().catch(() => null)) as {
          success?: boolean | string;
          message?: string;
        } | null;

        if (fsJson?.success === true || fsJson?.success === "true") {
          delivery = "formsubmit";
        } else if (
          typeof fsJson?.message === "string" &&
          fsJson.message.toLowerCase().includes("activat")
        ) {
          delivery = "formsubmit";
          activationRequired = true;
        }
      }
    } catch {
      // Fallback to local inbox save below
    }
  }

  // Always archive locally when filesystem is writable (local dev / self-hosted)
  const inquiry: StoredInquiry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    email,
    subject,
    message,
    createdAt: new Date().toISOString(),
    delivery,
  };
  const savedLocally = await saveInquiryLocally(inquiry);

  if (delivery === "stored" && !savedLocally) {
    return NextResponse.json(
      {
        ok: false,
        error: `Could not send message right now. Please email directly at ${TARGET_EMAIL}.`,
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    delivery,
    activationRequired,
    message: activationRequired
      ? `Message saved! A one-time activation link has been sent to ${TARGET_EMAIL} — confirm it once to start receiving instant email notifications.`
      : delivery === "stored"
        ? `Your message has been received and saved successfully. Aryan will respond to ${email} soon!`
        : `Message sent successfully! Aryan will reply to ${email} shortly.`,
  });
}
