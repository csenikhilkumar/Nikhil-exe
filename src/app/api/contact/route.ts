import { NextRequest, NextResponse } from "next/server";
import { buildIncomingContactEmail } from "@/lib/emailTemplate";
import {
  contactEnvSchema,
  contactFormSchema,
  extractContactFieldErrors,
  formatResendError,
} from "@/lib/schemas";

export async function POST(request: NextRequest) {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: "Invalid request payload. Please check your form inputs and try again.",
      },
      { status: 400 }
    );
  }

  const parsedInput = contactFormSchema.safeParse(rawBody);
  if (!parsedInput.success) {
    const fieldErrors = extractContactFieldErrors(parsedInput.error);
    const firstMessage =
      parsedInput.error.issues[0]?.message ||
      "Please check the highlighted fields and try again.";
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error: firstMessage,
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, message } = parsedInput.data;

  const envResult = contactEnvSchema.safeParse({
    RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL || undefined,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL || undefined,
    CONTACT_WEBHOOK_URL: process.env.CONTACT_WEBHOOK_URL || undefined,
  });

  const env = envResult.success ? envResult.data : {};

  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    const emailPayload = buildIncomingContactEmail({ name, email, message });

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            env.CONTACT_FROM_EMAIL || "NIKHIL.EXE <onboarding@resend.dev>",
          to: [env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: emailPayload.subject,
          html: emailPayload.html,
          text: emailPayload.text,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            error: formatResendError(response.status, errorText),
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message: "Message sent successfully. Nikhil will get back to you soon.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error:
            "Unable to reach the email delivery service right now. Please try EMAIL DIRECTLY.",
        },
        { status: 502 }
      );
    }
  }

  if (env.CONTACT_WEBHOOK_URL) {
    try {
      const response = await fetch(env.CONTACT_WEBHOOK_URL, {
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
            error:
              "Message relay returned an unexpected error. Please try EMAIL DIRECTLY.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        configured: true,
        message: "Message sent successfully.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "Unable to reach the configured message endpoint.",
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
        "Direct form delivery is not configured yet. Please use EMAIL DIRECTLY or copy your message below.",
    },
    { status: 503 }
  );
}
