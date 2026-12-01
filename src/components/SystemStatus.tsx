"use client";

import { useEffect, useState } from "react";
import { Command, FileText, MapPin, Terminal as TerminalIcon } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface SystemStatusProps {
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  activeWindowTitle?: string | null;
}

export function SystemStatus({
  onOpenCommandPalette,
  onOpenResume,
  onOpenTerminal,
  activeWindowTitle,
}: SystemStatusProps) {
  const [istTime, setIstTime] = useState<string>("--:--:-- IST");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };

    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="relative z-30 flex h-11 w-full shrink-0 items-center justify-between border-b border-[#2A302A] bg-[#0B0D0B]/95 px-3 sm:px-5 font-mono-tech text-[11px] text-[#969D93]">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 text-[#F0F2EB]">
          <span className="h-2 w-2 bg-[#B7F77A]" aria-hidden="true" />
          <span className="font-semibold tracking-wider">{PROFILE.handle}</span>
          <span className="hidden sm:inline text-[#969D93]">
            {PROFILE.version}
          </span>
        </div>

        <span className="hidden lg:inline text-[#2A302A]">|</span>

        <div className="hidden lg:flex items-center gap-1.5 text-[#F0F2EB]">
          <span className="text-[#969D93]">STATUS:</span>
          <span className="text-[#B7F77A]">{PROFILE.status}</span>
        </div>

        {activeWindowTitle && (
          <>
            <span className="hidden xl:inline text-[#2A302A]">|</span>
            <span className="hidden xl:inline truncate text-[#969D93]">
              ACTIVE: <span className="text-[#F0F2EB]">{activeWindowTitle}</span>
            </span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden md:flex items-center gap-1.5 text-[#969D93]">
          <MapPin className="h-3 w-3 text-[#B7F77A]" />
          <span>{PROFILE.location}</span>
        </div>

        <span className="hidden md:inline text-[#2A302A]">|</span>

        <div
          className="hidden sm:block tabular-nums text-[#F0F2EB]"
          title="Current local time in Rajasthan, India (IST)"
        >
          {istTime}
        </div>

        <button
          type="button"
          onClick={onOpenTerminal}
          className="hidden md:inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#141714] px-2.5 py-1 text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
          title="Open Terminal"
        >
          <TerminalIcon className="h-3 w-3" />
          <span className="hidden lg:inline">TERMINAL</span>
        </button>

        <button
          type="button"
          onClick={onOpenResume}
          className="inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#141714] px-2.5 py-1 text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
          title="Resume"
        >
          <FileText className="h-3 w-3" />
          <span>RESUME</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#141714] px-2.5 py-1 text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
          title="Command Palette (Ctrl+K / Cmd+K)"
        >
          <Command className="h-3 w-3 text-[#B7F77A]" />
          <span className="hidden sm:inline">CMD</span>
          <kbd className="hidden sm:inline border border-[#2A302A] bg-[#0B0D0B] px-1 text-[10px] text-[#969D93]">
            ⌘K
          </kbd>
        </button>
      </div>
    </header>
  );
}
