"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { ENGINEERING_LOG } from "@/data/journey";
import type { WindowId } from "@/types/os";

interface JourneyWindowProps {
  onOpenWindow?: (id: WindowId) => void;
}

export function JourneyWindow({ onOpenWindow }: JourneyWindowProps) {
  const [selectedId, setSelectedId] = useState<string>(ENGINEERING_LOG[0].id);
  const activeEntry =
    ENGINEERING_LOG.find((entry) => entry.id === selectedId) ??
    ENGINEERING_LOG[0];

  return (
    <div className="p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#2A302A] pb-3 font-mono-tech text-[11px] text-[#969D93]">
        <div>
          <span className="text-[#B7F77A]">~/system</span>/ENGINEERING_LOG.log
        </div>
        <span>{ENGINEERING_LOG.length} RECORDED TRACKS</span>
      </div>

      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#F0F2EB]">
          ENGINEERING LOG
        </h2>
        <p className="mt-1 text-sm text-[#969D93]">
          Core engineering focus areas and ongoing technical progression.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Log Stream */}
        <div className="relative space-y-2 lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-[19px] w-[1px] bg-[#2A302A]"
          />

          {ENGINEERING_LOG.map((entry) => {
            const isSelected = entry.id === activeEntry.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedId(entry.id)}
                className={`relative flex w-full items-start gap-4 border p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A] ${
                  isSelected
                    ? "border-[#B7F77A] bg-[#1B201B]"
                    : "border-[#2A302A] bg-[#0B0D0B] hover:border-[#424B42]"
                }`}
              >
                <span
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center border font-mono-tech text-[11px] font-semibold ${
                    isSelected
                      ? "border-[#B7F77A] bg-[#B7F77A] text-[#0B0D0B]"
                      : "border-[#2A302A] bg-[#141714] text-[#969D93]"
                  }`}
                >
                  {entry.index}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-semibold tracking-wider text-[#F0F2EB]">
                      [{entry.index}] {entry.title}
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isSelected
                          ? "translate-x-0.5 text-[#B7F77A]"
                          : "text-[#969D93]"
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#969D93]">
                    {entry.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Log Inspector */}
        <div className="lg:col-span-6">
          <div className="border border-[#2A302A] bg-[#0B0D0B] p-5">
            <div className="flex items-center justify-between border-b border-[#2A302A] pb-3 font-mono-tech text-[11px]">
              <span className="text-[#B7F77A]">
                ENTRY [{activeEntry.index}]
              </span>
              <span className="text-[#969D93]">LOG INSPECTOR</span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-[#F0F2EB]">
              {activeEntry.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#969D93]">
              {activeEntry.summary}
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]">
                SYSTEM NOTES
              </div>
              <ul className="space-y-2.5">
                {activeEntry.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F0F2EB]/90"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B7F77A]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#2A302A] pt-4">
              <div className="mb-2.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]">
                FOCUS AREAS
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeEntry.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-[#2A302A] bg-[#141714] px-2.5 py-1 font-mono-tech text-[11px] text-[#F0F2EB]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {onOpenWindow && activeEntry.relatedWindow && (
              <div className="mt-6 border-t border-[#2A302A] pt-4">
                <button
                  type="button"
                  onClick={() => onOpenWindow(activeEntry.relatedWindow!)}
                  className="inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#141714] px-3 py-2 font-mono-tech text-xs text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A]"
                >
                  <span>
                    OPEN {activeEntry.relatedWindow.toUpperCase()} MODULE
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
