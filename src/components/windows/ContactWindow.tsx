"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  GitBranch,
  Globe,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  contactApiResponseSchema,
  contactFormSchema,
  extractContactFieldErrors,
  type ContactFieldErrors,
} from "@/lib/schemas";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

export function ContactWindow() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });
  const [copiedDraft, setCopiedDraft] = useState(false);

  const buildMailtoHref = () => {
    if (!PROFILE.links.email) return null;
    const subject = encodeURIComponent(
      `[NIKHIL.EXE] Message from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    return `mailto:${PROFILE.links.email}?subject=${subject}&body=${body}`;
  };

  const clearFieldError = (field: keyof ContactFieldErrors) => {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validation = contactFormSchema.safeParse({ name, email, message });
    if (!validation.success) {
      setFieldErrors(extractContactFieldErrors(validation.error));
      setSubmitState({
        status: "error",
        message:
          validation.error.issues[0]?.message ||
          "Please fix the highlighted fields before sending.",
      });
      return;
    }

    setFieldErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      let jsonBody: unknown = null;
      try {
        jsonBody = await response.json();
      } catch {
        setSubmitState({
          status: "error",
          message:
            "Unexpected server response. Please try EMAIL DIRECTLY instead.",
        });
        return;
      }

      const parsedResponse = contactApiResponseSchema.safeParse(jsonBody);
      if (!parsedResponse.success) {
        setSubmitState({
          status: "error",
          message:
            "Unable to process the response right now. Please try EMAIL DIRECTLY.",
        });
        return;
      }

      const data = parsedResponse.data;

      if (response.ok && data.ok) {
        setSubmitState({
          status: "sent",
          message: data.message || "Message delivered successfully.",
        });
        setName("");
        setEmail("");
        setMessage("");
        setFieldErrors({});
        return;
      }

      if (data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      if (data.configured === false) {
        setSubmitState({
          status: "unconfigured",
          message:
            data.error ||
            "Direct form delivery is not available right now. Please use EMAIL DIRECTLY.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message: data.error || "Unable to send message right now.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please check your connection or use EMAIL DIRECTLY.",
      });
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: Nikhil Kumar\nFrom: ${name} (${email})\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const mailtoHref = buildMailtoHref();

  return (
    <div className="p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#2A302A] pb-3 font-mono-tech text-[11px] text-[#969D93]">
        <div>
          <span className="text-[#B7F77A]">~/comms</span>/MESSAGE_COMPOSER
        </div>
        <span>DIRECT DISPATCH</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Message Composer */}
        <div className="lg:col-span-7">
          <div className="border border-[#2A302A] bg-[#0B0D0B]">
            <div className="flex items-center justify-between border-b border-[#2A302A] bg-[#141714] px-4 py-2.5 font-mono-tech text-[11px]">
              <span className="text-[#F0F2EB]">NEW_MESSAGE.compose</span>
              <span className="text-[#969D93]">POST /api/contact</span>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 p-4 sm:p-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]"
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError("name");
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className={`w-full border bg-[#141714] px-3 py-2 text-sm text-[#F0F2EB] placeholder:text-[#969D93]/50 focus:outline-none ${
                    fieldErrors.name
                      ? "border-red-500/60 focus:border-red-400"
                      : "border-[#2A302A] focus:border-[#B7F77A]"
                  }`}
                />
                {fieldErrors.name && (
                  <p className="mt-1 font-mono-tech text-[11px] text-red-300">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  placeholder="you@domain.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={`w-full border bg-[#141714] px-3 py-2 text-sm text-[#F0F2EB] placeholder:text-[#969D93]/50 focus:outline-none ${
                    fieldErrors.email
                      ? "border-red-500/60 focus:border-red-400"
                      : "border-[#2A302A] focus:border-[#B7F77A]"
                  }`}
                />
                {fieldErrors.email && (
                  <p className="mt-1 font-mono-tech text-[11px] text-red-300">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearFieldError("message");
                  }}
                  placeholder="Write your message, opportunity details, or engineering question..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className={`w-full resize-y border bg-[#141714] px-3 py-2 text-sm text-[#F0F2EB] placeholder:text-[#969D93]/50 focus:outline-none ${
                    fieldErrors.message
                      ? "border-red-500/60 focus:border-red-400"
                      : "border-[#2A302A] focus:border-[#B7F77A]"
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1 font-mono-tech text-[11px] text-red-300">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="inline-flex items-center gap-2 border border-[#B7F77A] bg-[#B7F77A] px-4 py-2 font-mono-tech text-xs font-semibold tracking-wider text-[#0B0D0B] transition-colors hover:bg-[#c8f999] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {submitState.status === "submitting"
                      ? "DISPATCHING..."
                      : "Send Message"}
                  </span>
                </button>

                {mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#141714] px-3.5 py-2 font-mono-tech text-xs text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>EMAIL DIRECTLY</span>
                  </a>
                )}
              </div>

              {/* Clean Delivery Feedback */}
              {submitState.status === "sent" && (
                <div className="flex items-start gap-2.5 border border-[#B7F77A]/60 bg-[#B7F77A]/10 p-3 font-mono-tech text-xs text-[#B7F77A]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === "unconfigured" && (
                <div className="space-y-2.5 border border-[#2A302A] bg-[#141714] p-3.5 font-mono-tech text-xs">
                  <div className="flex items-start gap-2 text-[#F0F2EB]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F77A]" />
                    <span>DIRECT EMAIL FALLBACK</span>
                  </div>
                  <p className="leading-relaxed text-[#969D93]">
                    {submitState.message}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 border border-[#B7F77A] bg-[#B7F77A] px-3 py-1.5 text-[11px] font-semibold text-[#0B0D0B]"
                      >
                        <span>OPEN IN MAIL CLIENT</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#0B0D0B] px-3 py-1.5 text-[11px] text-[#F0F2EB] hover:border-[#B7F77A]"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3 w-3 text-[#B7F77A]" />
                          <span>DRAFT COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>COPY MESSAGE DRAFT</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {submitState.status === "error" && (
                <div className="space-y-2 border border-red-500/40 bg-red-500/10 p-3 font-mono-tech text-xs text-red-200">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                    <span className="leading-relaxed">{submitState.message}</span>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right: External Channels */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="border border-[#2A302A] bg-[#0B0D0B] p-4 sm:p-5">
            <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#969D93]">
              VERIFIED CHANNELS
            </h2>

            <div className="mt-4 space-y-3">
              {/* GitHub */}
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#2A302A] bg-[#141714] p-3.5 transition-colors hover:border-[#B7F77A]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GitBranch className="h-4 w-4 shrink-0 text-[#B7F77A]" />
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[11px] text-[#969D93]">
                      GITHUB
                    </div>
                    <div className="truncate font-mono-tech text-xs text-[#F0F2EB]">
                      {PROFILE.links.github}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#969D93]" />
              </a>

              {/* LinkedIn */}
              {PROFILE.links.linkedin ? (
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#2A302A] bg-[#141714] p-3.5 transition-colors hover:border-[#B7F77A]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Globe className="h-4 w-4 shrink-0 text-[#B7F77A]" />
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[11px] text-[#969D93]">
                        LINKEDIN
                      </div>
                      <div className="truncate font-mono-tech text-xs text-[#F0F2EB]">
                        {PROFILE.links.linkedin}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#969D93]" />
                </a>
              ) : (
                <div className="flex items-center gap-3 border border-dashed border-[#2A302A] bg-[#141714]/50 p-3.5">
                  <Globe className="h-4 w-4 shrink-0 text-[#969D93]" />
                  <div>
                    <div className="font-mono-tech text-[11px] text-[#969D93]">
                      LINKEDIN
                    </div>
                    <div className="font-mono-tech text-xs text-[#969D93]">
                      Placeholder — configure in src/data/profile.ts
                    </div>
                  </div>
                </div>
              )}

              {/* Email */}
              {PROFILE.links.email ? (
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="flex items-center justify-between border border-[#2A302A] bg-[#141714] p-3.5 transition-colors hover:border-[#B7F77A]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-[#B7F77A]" />
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[11px] text-[#969D93]">
                        EMAIL
                      </div>
                      <div className="truncate font-mono-tech text-xs text-[#F0F2EB]">
                        {PROFILE.links.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#969D93]" />
                </a>
              ) : (
                <div className="flex items-center gap-3 border border-dashed border-[#2A302A] bg-[#141714]/50 p-3.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#969D93]" />
                  <div>
                    <div className="font-mono-tech text-[11px] text-[#969D93]">
                      EMAIL
                    </div>
                    <div className="font-mono-tech text-xs text-[#969D93]">
                      Placeholder — configure in src/data/profile.ts
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
