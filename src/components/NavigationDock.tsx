"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  User,
  FolderGit2,
  Cpu,
  History,
  Mail,
  Terminal,
  Search,
} from "lucide-react";
import type { NavSection, WindowId, WindowState } from "@/types/os";

interface NavigationDockProps {
  activeSection: NavSection;
  windows: Record<WindowId, WindowState>;
  onSelectSection: (section: NavSection) => void;
  onOpenCommandPalette: () => void;
}

const PRIMARY_ITEMS: {
  id: NavSection;
  label: string;
  shortcut: string;
  icon: typeof Home;
}[] = [
  { id: "home", label: "Home", shortcut: "00", icon: Home },
  { id: "about", label: "About", shortcut: "01", icon: User },
  { id: "projects", label: "Projects", shortcut: "02", icon: FolderGit2 },
  { id: "skills", label: "Skills", shortcut: "03", icon: Cpu },
  { id: "journey", label: "Journey", shortcut: "04", icon: History },
  { id: "contact", label: "Contact", shortcut: "05", icon: Mail },
];

export function NavigationDock({
  activeSection,
  windows,
  onSelectSection,
  onOpenCommandPalette,
}: NavigationDockProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const renderDockButton = (
    id: NavSection,
    label: string,
    shortcut: string,
    Icon: typeof Home
  ) => {
    const isWindow = id !== "home";
    const winState = isWindow ? windows[id as WindowId] : null;
    const isActive =
      activeSection === id ||
      (isWindow && Boolean(winState?.isOpen && !winState?.isMinimized));
    const isMinimized = Boolean(winState?.isOpen && winState?.isMinimized);

    return (
      <div
        key={id}
        className="relative flex items-center"
        onMouseEnter={() => setHoveredItem(id)}
        onMouseLeave={() => setHoveredItem(null)}
      >
        <motion.button
          type="button"
          onClick={() => onSelectSection(id)}
          aria-label={label}
          aria-pressed={isActive}
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.14 }}
          className={`relative flex h-10 w-10 items-center justify-center border transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A] ${
            activeSection === id
              ? "border-[#B7F77A] bg-[#1B201B] text-[#B7F77A]"
              : isActive
                ? "border-[#2A302A] bg-[#141714] text-[#F0F2EB] hover:border-[#B7F77A]/60"
                : "border-transparent bg-transparent text-[#969D93] hover:border-[#2A302A] hover:bg-[#141714] hover:text-[#F0F2EB]"
          }`}
        >
          {/* Left active accent indicator */}
          {activeSection === id && (
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-1.5 bottom-1.5 w-[2px] bg-[#B7F77A]"
            />
          )}

          <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />

          {/* Open / minimized state dot */}
          {isWindow && winState?.isOpen && (
            <span
              aria-hidden="true"
              className={`absolute right-1 bottom-1 h-1.5 w-1.5 ${
                isMinimized ? "bg-[#969D93]" : "bg-[#B7F77A]"
              }`}
            />
          )}
        </motion.button>

        {/* Tooltip */}
        {hoveredItem === id && (
          <div
            role="tooltip"
            className="pointer-events-none absolute left-13 z-50 flex items-center gap-2 whitespace-nowrap border border-[#2A302A] bg-[#1B201B] px-2.5 py-1 font-mono-tech text-[11px] text-[#F0F2EB] shadow-lg"
          >
            <span className="text-[#969D93]">[{shortcut}]</span>
            <span>{label}</span>
            {isMinimized && (
              <span className="text-[10px] text-[#969D93]">(MIN)</span>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <nav
      aria-label="Primary workspace navigation"
      className="relative z-30 hidden md:flex w-14 shrink-0 flex-col items-center justify-between border-r border-[#2A302A] bg-[#0B0D0B]/95 py-4"
    >
      <div className="flex flex-col items-center gap-2">
        {PRIMARY_ITEMS.map((item) =>
          renderDockButton(item.id, item.label, item.shortcut, item.icon)
        )}
      </div>

      <div className="flex flex-col items-center gap-2 border-t border-[#2A302A] pt-3">
        {renderDockButton("terminal", "Terminal", "SH", Terminal)}

        <div
          className="relative flex items-center"
          onMouseEnter={() => setHoveredItem("palette")}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <motion.button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Command Palette"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="flex h-10 w-10 items-center justify-center border border-transparent text-[#969D93] transition-colors hover:border-[#2A302A] hover:bg-[#141714] hover:text-[#B7F77A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
          >
            <Search className="h-[17px] w-[17px]" strokeWidth={1.75} />
          </motion.button>
          {hoveredItem === "palette" && (
            <div
              role="tooltip"
              className="pointer-events-none absolute left-13 z-50 flex items-center gap-2 whitespace-nowrap border border-[#2A302A] bg-[#1B201B] px-2.5 py-1 font-mono-tech text-[11px] text-[#F0F2EB] shadow-lg"
            >
              <span>Command Palette</span>
              <span className="text-[#B7F77A]">Ctrl+K</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
