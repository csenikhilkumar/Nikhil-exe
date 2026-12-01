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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setSubmitState({
          status: "sent",
          message: data.message || "Message transmitted successfully.",
        });
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (data.configured === false) {
        setSubmitState({
          status: "unconfigured",
          message:
            data.error ||
            "Email backend is not configured yet. Use mailto fallback or configure server environment variables.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message: data.error || "Unable to send message.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error reaching /api/contact.",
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

            <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-5">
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
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-[#2A302A] bg-[#141714] px-3 py-2 text-sm text-[#F0F2EB] placeholder:text-[#969D93]/50 focus:border-[#B7F77A] focus:outline-none"
                />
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
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full border border-[#2A302A] bg-[#141714] px-3 py-2 text-sm text-[#F0F2EB] placeholder:text-[#969D93]/50 focus:border-[#B7F77A] focus:outline-none"
                />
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
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message, opportunity details, or engineering question..."
                  className="w-full resize-y border border-[#2A302A] bg-[#141714] px-3 py-2 text-sm text-[#F0F2EB] placeholder:text-[#969D93]/50 focus:border-[#B7F77A] focus:outline-none"
                />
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
                    <span>MAILTO FALLBACK</span>
                  </a>
                )}
              </div>

              {/* Honest Delivery Feedback */}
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
                    <span>BACKEND CONFIGURATION REQUIRED</span>
                  </div>
                  <p className="leading-relaxed text-[#969D93]">
                    {submitState.message}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {mailtoHref ? (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 border border-[#B7F77A] bg-[#B7F77A] px-3 py-1.5 text-[11px] font-semibold text-[#0B0D0B]"
                      >
                        <span>OPEN IN MAIL CLIENT</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-[#969D93]">
                        Mailto fallback unavailable until{" "}
                        <code className="text-[#F0F2EB]">links.email</code> is
                        set in{" "}
                        <code className="text-[#F0F2EB]">
                          src/data/profile.ts
                        </code>
                        .
                      </span>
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
                <div className="flex items-start gap-2.5 border border-red-500/40 bg-red-500/10 p-3 font-mono-tech text-xs text-red-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitState.message}</span>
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

          <div className="border border-[#2A302A] bg-[#0B0D0B] p-4 font-mono-tech text-[11px] leading-relaxed text-[#969D93]">
            <div className="text-[#F0F2EB]">CONFIGURATION NOTE</div>
            <p className="mt-1.5">
              To enable direct form emails, set{" "}
              <code className="text-[#B7F77A]">RESEND_API_KEY</code> and{" "}
              <code className="text-[#B7F77A]">CONTACT_TO_EMAIL</code> (or{" "}
              <code className="text-[#B7F77A]">CONTACT_WEBHOOK_URL</code>) in
              your environment.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
