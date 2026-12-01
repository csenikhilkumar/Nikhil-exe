"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";

interface BootSequenceProps {
  onComplete: () => void;
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(
    prefersReducedMotion ? PROFILE.bootSequence.length : 1
  );
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      const t = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(t);
    }

    const timers: number[] = [];
    PROFILE.bootSequence.forEach((_, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => {
          setVisibleCount(idx + 1);
        }, idx * 280)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setExiting(true);
      }, PROFILE.bootSequence.length * 280 + 220)
    );

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, PROFILE.bootSequence.length * 280 + 460)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onComplete, prefersReducedMotion]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          role="dialog"
          aria-label="System initialization"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0D0B] p-6 sm:p-10"
        >
          <div className="flex items-center justify-between border-b border-[#2A302A] pb-4 font-mono-tech text-xs tracking-wider text-[#969D93]">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 bg-[#B7F77A]" />
              <span className="text-[#F0F2EB]">{PROFILE.handle}</span>
              <span>/</span>
              <span>{PROFILE.version}</span>
            </div>
            <button
              type="button"
              onClick={onComplete}
              className="border border-[#2A302A] bg-[#141714] px-3 py-1 font-mono-tech text-[11px] tracking-widest text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
            >
              SKIP [ESC]
            </button>
          </div>

          <div className="mx-auto w-full max-w-xl">
            <div className="border border-[#2A302A] bg-[#141714] p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-widest text-[#969D93]">
                <span>BOOT.SEQ</span>
                <span>{PROFILE.location}</span>
              </div>

              <div className="space-y-2.5 font-mono-tech text-xs sm:text-sm">
                {PROFILE.bootSequence
                  .slice(0, visibleCount)
                  .map((line, index) => {
                    const isFinal = index === PROFILE.bootSequence.length - 1;
                    return (
                      <motion.div
                        key={line}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.16 }}
                        className="flex items-center gap-3"
                      >
                        <span
                          className={
                            isFinal ? "text-[#B7F77A]" : "text-[#969D93]"
                          }
                        >
                          [{String(index + 1).padStart(2, "0")}]
                        </span>
                        <span
                          className={
                            isFinal
                              ? "font-medium text-[#B7F77A]"
                              : "text-[#F0F2EB]"
                          }
                        >
                          {line}
                        </span>
                      </motion.div>
                    );
                  })}
              </div>

              <div className="mt-6 h-[2px] w-full bg-[#2A302A]">
                <motion.div
                  className="h-full bg-[#B7F77A]"
                  initial={{ width: "12%" }}
                  animate={{
                    width: `${Math.round(
                      (visibleCount / PROFILE.bootSequence.length) * 100
                    )}%`,
                  }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#969D93]">
            <span>{PROFILE.name}</span>
            <span>PRESS ESC TO SKIP</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
