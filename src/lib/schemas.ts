import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string({ error: "Please enter your email address." })
    .trim()
    .max(160, "Email must be 160 characters or fewer.")
    .pipe(z.email({ error: "Please enter a valid email address." })),
  message: z
    .string({ error: "Please enter a message." })
    .trim()
    .min(5, "Message must be at least 5 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const contactFieldErrorsSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  message: z.string().optional(),
});

export type ContactFieldErrors = z.infer<typeof contactFieldErrorsSchema>;

export const contactApiResponseSchema = z.object({
  ok: z.boolean(),
  configured: z.boolean().optional(),
  message: z.string().optional(),
  error: z.string().optional(),
  fieldErrors: contactFieldErrorsSchema.optional(),
});

export type ContactApiResponse = z.infer<typeof contactApiResponseSchema>;

export const resendErrorSchema = z.object({
  statusCode: z.number().optional(),
  name: z.string().optional(),
  message: z.string().optional(),
});

export const contactEnvSchema = z.object({
  RESEND_API_KEY: z.string().trim().min(1).optional(),
  CONTACT_TO_EMAIL: z
    .string()
    .trim()
    .pipe(z.email())
    .optional(),
  CONTACT_FROM_EMAIL: z.string().trim().min(1).optional(),
  CONTACT_WEBHOOK_URL: z.string().trim().pipe(z.url()).optional(),
});

export const terminalInputSchema = z
  .string()
  .trim()
  .max(200, "Command exceeds 200 character limit.");

export function extractContactFieldErrors(
  error: z.ZodError<ContactFormInput>
): ContactFieldErrors {
  const fieldErrors: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (
      (key === "name" || key === "email" || key === "message") &&
      !fieldErrors[key]
    ) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

export function formatResendError(status: number, rawBody: string): string {
  try {
    const parsedJson = JSON.parse(rawBody);
    const parsed = resendErrorSchema.safeParse(parsedJson);
    if (parsed.success && parsed.data.message) {
      if (status === 403) {
        return "Email service recipient is not yet verified for direct delivery. Please use EMAIL DIRECTLY or copy your message below.";
      }
      if (status === 429) {
        return "Too many messages sent right now. Please try again in a moment or use EMAIL DIRECTLY.";
      }
      return parsed.data.message;
    }
  } catch {
    // Non-JSON response from upstream provider
  }

  if (status === 401 || status === 403) {
    return "Email delivery is temporarily unavailable due to provider permissions. Please use EMAIL DIRECTLY.";
  }
  return "Email delivery provider encountered an error. Please try EMAIL DIRECTLY instead.";
}
