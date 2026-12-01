import type { ContactFormInput } from "@/lib/schemas";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatIstTimestamp(): string {
  try {
    return (
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
        hour12: true,
      }).format(new Date()) + " IST"
    );
  } catch {
    return new Date().toISOString();
  }
}

export function buildIncomingContactEmail({
  name,
  email,
  message,
}: ContactFormInput): {
  subject: string;
  text: string;
  html: string;
} {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");
  const timestamp = formatIstTimestamp();
  const replySubject = encodeURIComponent(`Re: Your message on NIKHIL.EXE`);

  const subject = `[NIKHIL.EXE // INBOUND] ${name}`;

  const text = [
    "========================================",
    "NIKHIL.EXE // INCOMING DISPATCH",
    "========================================",
    `FROM:      ${name}`,
    `EMAIL:     ${email}`,
    `RECEIVED:  ${timestamp}`,
    "SOURCE:    CONTACT.compose",
    "----------------------------------------",
    "",
    message,
    "",
    "----------------------------------------",
    `Reply directly to: ${email}`,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeName} — NIKHIL.EXE Inbound</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0B0D0B;color:#F0F2EB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0B0D0B;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#141714;border:1px solid #2A302A;">
            <!-- Accent Top Strip -->
            <tr>
              <td style="height:3px;background-color:#B7F77A;font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Header Bar -->
            <tr>
              <td style="padding:18px 24px;border-bottom:1px solid #2A302A;background-color:#1B201B;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-family:'JetBrains Mono',Consolas,'Courier New',monospace;font-size:12px;letter-spacing:1.5px;color:#F0F2EB;font-weight:700;">
                      <span style="display:inline-block;width:8px;height:8px;background-color:#B7F77A;margin-right:8px;vertical-align:middle;"></span>
                      NIKHIL.EXE // INCOMING DISPATCH
                    </td>
                    <td align="right" style="font-family:'JetBrains Mono',Consolas,'Courier New',monospace;font-size:11px;color:#969D93;">
                      CONTACT.compose
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Metadata Block -->
            <tr>
              <td style="padding:20px 24px 8px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0B0D0B;border:1px solid #2A302A;font-family:'JetBrains Mono',Consolas,'Courier New',monospace;font-size:12px;">
                  <tr>
                    <td style="padding:10px 14px;border-bottom:1px solid #2A302A;color:#969D93;width:108px;">SENDER</td>
                    <td style="padding:10px 14px;border-bottom:1px solid #2A302A;color:#F0F2EB;font-weight:600;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 14px;border-bottom:1px solid #2A302A;color:#969D93;">EMAIL</td>
                    <td style="padding:10px 14px;border-bottom:1px solid #2A302A;">
                      <a href="mailto:${safeEmail}" style="color:#B7F77A;text-decoration:none;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 14px;color:#969D93;">RECEIVED</td>
                    <td style="padding:10px 14px;color:#F0F2EB;">${escapeHtml(timestamp)}</td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Payload -->
            <tr>
              <td style="padding:16px 24px 8px 24px;">
                <div style="font-family:'JetBrains Mono',Consolas,'Courier New',monospace;font-size:10px;letter-spacing:1.6px;color:#969D93;margin-bottom:8px;">
                  MESSAGE PAYLOAD
                </div>
                <div style="background-color:#0B0D0B;border:1px solid #2A302A;border-left:3px solid #B7F77A;padding:18px 16px;font-size:14px;line-height:1.65;color:#F0F2EB;">
                  ${safeMessage}
                </div>
              </td>
            </tr>

            <!-- Reply CTA -->
            <tr>
              <td style="padding:20px 24px 24px 24px;">
                <a href="mailto:${safeEmail}?subject=${replySubject}" style="display:inline-block;background-color:#B7F77A;color:#0B0D0B;font-family:'JetBrains Mono',Consolas,'Courier New',monospace;font-size:12px;font-weight:700;letter-spacing:0.8px;text-decoration:none;padding:11px 18px;">
                  REPLY TO ${safeName.toUpperCase()} &rarr;
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:14px 24px;border-top:1px solid #2A302A;background-color:#0B0D0B;font-family:'JetBrains Mono',Consolas,'Courier New',monospace;font-size:10px;color:#969D93;">
                DISPATCHED FROM NIKHIL.EXE PORTFOLIO ENVIRONMENT
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
