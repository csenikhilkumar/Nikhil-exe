import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Name, email, and message are all required.",
      },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, configured: true, error: "Please provide a valid email." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (resendKey && contactToEmail) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL ||
            "NIKHIL.EXE <onboarding@resend.dev>",
          to: [contactToEmail],
          reply_to: email,
          subject: `[NIKHIL.EXE] Message from ${name}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        let cleanMessage = errorText;
        try {
          const parsed = JSON.parse(errorText) as { message?: string };
          if (parsed.message) cleanMessage = parsed.message;
        } catch {
          // Keep raw response text if non-JSON
        }
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            error: `Email delivery provider returned ${response.status}: ${cleanMessage}`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message: "Message delivered via configured email backend.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "Failed to reach configured email delivery provider.",
        },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "NIKHIL.EXE",
          name,
          email,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            error: `Webhook endpoint returned ${response.status}.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message: "Message delivered via configured webhook.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "Failed to reach configured webhook endpoint.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      configured: false,
      error:
        "Email backend is not configured. Configure RESEND_API_KEY + CONTACT_TO_EMAIL (or CONTACT_WEBHOOK_URL) on the server, or set links.email in src/data/profile.ts for mailto fallback.",
    },
    { status: 503 }
  );
}
