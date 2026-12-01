"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  FileText,
  FolderGit2,
  History,
  Home,
  Mail,
  Search,
  Terminal,
  User,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { NavSection } from "@/types/os";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  keywords: string[];
  icon: typeof Home;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (section: NavSection) => void;
  onOpenResume: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onSelectSection,
  onOpenResume,
}: CommandPaletteProps) {
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "about",
        label: "About — ABOUT_ME.md",
        hint: "Window",
        keywords: ["about", "bio", "education", "profile", "bikaner"],
        icon: User,
        action: () => onSelectSection("about"),
      },
      {
        id: "projects",
        label: "Projects — Project Explorer",
        hint: "Window",
        keywords: ["projects", "interview", "roadmap", "solana", "web3", "ai"],
        icon: FolderGit2,
        action: () => onSelectSection("projects"),
      },
      {
        id: "skills",
        label: "Skills — Tech Constellation",
        hint: "Window",
        keywords: [
          "skills",
          "stack",
          "react",
          "node",
          "docker",
          "kafka",
          "solana",
        ],
        icon: Cpu,
        action: () => onSelectSection("skills"),
      },
      {
        id: "journey",
        label: "Journey — Engineering Log",
        hint: "Window",
        keywords: ["journey", "log", "engineering", "timeline", "mission"],
        icon: History,
        action: () => onSelectSection("journey"),
      },
      {
        id: "terminal",
        label: "Terminal — nikhil@portfolio:~$",
        hint: "Shell",
        keywords: ["terminal", "shell", "cli", "bash", "commands"],
        icon: Terminal,
        action: () => onSelectSection("terminal"),
      },
      {
        id: "contact",
        label: "Contact — Message Composer",
        hint: "Window",
        keywords: ["contact", "message", "email", "hire", "reach"],
        icon: Mail,
        action: () => onSelectSection("contact"),
      },
      {
        id: "home",
        label: "Home — Desktop Workspace",
        hint: "View",
        keywords: ["home", "desktop", "overview", "reset"],
        icon: Home,
        action: () => onSelectSection("home"),
      },
      {
        id: "resume",
        label: "Resume — PDF & Status",
        hint: "Action",
        keywords: ["resume", "cv", "pdf", "download"],
        icon: FileText,
        action: () => onOpenResume(),
      },
      {
        id: "github",
        label: "GitHub — @csenikhilkumar",
        hint: "External",
        keywords: ["github", "git", "code", "repos"],
        icon: ExternalLink,
        action: () => {
          window.open(PROFILE.links.github, "_blank", "noopener,noreferrer");
        },
      },
    ],
    [onOpenResume, onSelectSection]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    );
  }, [items, query]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(selectedIndex, filtered.length - 1);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  const executeItem = (item: CommandItem) => {
    onClose();
    setQuery("");
    setSelectedIndex(0);
    item.action();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Global command palette"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.12 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 sm:pt-24"
        >
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: -6, scale: 0.98 }
            }
            transition={{ duration: 0.14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-[#2A302A] bg-[#1B201B] shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#2A302A] bg-[#141714] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[#B7F77A]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.preventDefault();
                    onClose();
                    return;
                  }
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    if (filtered.length > 0) {
                      setSelectedIndex((prev) => (prev + 1) % filtered.length);
                    }
                    return;
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    if (filtered.length > 0) {
                      setSelectedIndex(
                        (prev) => (prev - 1 + filtered.length) % filtered.length
                      );
                    }
                    return;
                  }
                  if (e.key === "Enter" && filtered[safeIndex]) {
                    e.preventDefault();
                    executeItem(filtered[safeIndex]);
                  }
                }}
                placeholder="Type a command or search (about, projects, skills, terminal...)"
                aria-label="Search commands"
                className="w-full bg-transparent font-mono-tech text-xs text-[#F0F2EB] placeholder:text-[#969D93] focus:outline-none sm:text-sm"
              />
              <kbd className="border border-[#2A302A] bg-[#0B0D0B] px-1.5 py-0.5 font-mono-tech text-[10px] text-[#969D93]">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono-tech text-xs text-[#969D93]">
                  No commands matching &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul role="listbox" aria-label="Available commands">
                  {filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const isSelected = idx === safeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => executeItem(item)}
                          className={`flex w-full items-center justify-between gap-3 border px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? "border-[#B7F77A]/60 bg-[#141714] text-[#F0F2EB]"
                              : "border-transparent text-[#969D93] hover:text-[#F0F2EB]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isSelected ? "text-[#B7F77A]" : "text-[#969D93]"
                              }`}
                            />
                            <span className="truncate font-mono-tech text-xs">
                              {item.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="border border-[#2A302A] bg-[#0B0D0B] px-1.5 py-0.5 font-mono-tech text-[10px] text-[#969D93]">
                              {item.hint}
                            </span>
                            {isSelected && (
                              <ArrowRight className="h-3.5 w-3.5 text-[#B7F77A]" />
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#2A302A] bg-[#141714] px-4 py-2 font-mono-tech text-[10px] text-[#969D93]">
              <span>↑↓ NAVIGATE · ↵ EXECUTE</span>
              <span>NIKHIL.EXE COMMAND PALETTE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
