"use client";

import { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowUpRight, Download, FileText, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { WindowId } from "@/types/os";

interface ResumeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWindow: (id: WindowId) => void;
}

export function ResumeDialog({
  isOpen,
  onClose,
  onOpenWindow,
}: ResumeDialogProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume viewer and download"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.98, y: 6 }
            }
            transition={{ duration: 0.14 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] w-full max-w-3xl flex-col border border-[#2A302A] bg-[#1B201B] shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[#2A302A] bg-[#141714] px-4 py-3">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#F0F2EB]">
                <FileText className="h-3.5 w-3.5 text-[#B7F77A]" />
                <span>NIKHIL_KUMAR_RESUME.pdf</span>
              </div>

              <div className="flex items-center gap-2">
                {PROFILE.resume.pdfPath && (
                  <>
                    <a
                      href={PROFILE.resume.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#0B0D0B] px-2.5 py-1 font-mono-tech text-[11px] text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A]"
                    >
                      <span>OPEN TAB</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={PROFILE.resume.pdfPath}
                      download="Nikhil_Kumar_Resume.pdf"
                      className="inline-flex items-center gap-1.5 border border-[#B7F77A] bg-[#B7F77A] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#0B0D0B] transition-colors hover:bg-[#c8f999]"
                    >
                      <Download className="h-3 w-3" />
                      <span>DOWNLOAD PDF</span>
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume dialog"
                  className="ml-1 flex h-7 w-7 items-center justify-center text-[#969D93] hover:text-[#F0F2EB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
              {PROFILE.resume.pdfPath ? (
                <div className="h-[68dvh] w-full border border-[#2A302A] bg-[#0B0D0B]">
                  <iframe
                    src={PROFILE.resume.pdfPath}
                    title="Nikhil Kumar Resume PDF"
                    className="h-full w-full"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start gap-3 border border-[#2A302A] bg-[#0B0D0B] p-4">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F77A]" />
                    <div className="space-y-1.5 font-mono-tech text-xs">
                      <div className="font-semibold text-[#F0F2EB]">
                        RESUME PDF NOT YET ATTACHED
                      </div>
                      <p className="leading-relaxed text-[#969D93]">
                        No fabricated resume download is generated. Place your
                        PDF at{" "}
                        <code className="text-[#F0F2EB]">
                          {PROFILE.resume.expectedPublicPath}
                        </code>{" "}
                        and set{" "}
                        <code className="text-[#F0F2EB]">
                          resume.pdfPath: &quot;/resume.pdf&quot;
                        </code>{" "}
                        in{" "}
                        <code className="text-[#F0F2EB]">
                          src/data/profile.ts
                        </code>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenWindow("about");
                      }}
                      className="border border-[#B7F77A] bg-[#B7F77A]/10 px-3.5 py-2 font-mono-tech text-xs text-[#B7F77A] hover:bg-[#B7F77A] hover:text-[#0B0D0B]"
                    >
                      VIEW ABOUT_ME.md
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenWindow("projects");
                      }}
                      className="border border-[#2A302A] bg-[#141714] px-3.5 py-2 font-mono-tech text-xs text-[#F0F2EB] hover:border-[#B7F77A]"
                    >
                      VIEW PROJECTS
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
