"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Cpu,
  FileText,
  FolderGit2,
  History,
  Home,
  LayoutGrid,
  Mail,
  Terminal,
  User,
  X,
} from "lucide-react";
import { HomeWorkspace } from "@/components/HomeWorkspace";
import { AboutWindow } from "@/components/windows/AboutWindow";
import { ProjectsWindow } from "@/components/windows/ProjectsWindow";
import { SkillsWindow } from "@/components/windows/SkillsWindow";
import { JourneyWindow } from "@/components/windows/JourneyWindow";
import { TerminalWindow } from "@/components/windows/TerminalWindow";
import { ContactWindow } from "@/components/windows/ContactWindow";
import type { NavSection, WindowId } from "@/types/os";

interface MobileNavigationProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

const PRIMARY_TABS: {
  id: NavSection;
  label: string;
  icon: typeof Home;
}[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "terminal", label: "Shell", icon: Terminal },
];

const SECONDARY_ITEMS: {
  id: WindowId;
  label: string;
  description: string;
  icon: typeof History;
}[] = [
  {
    id: "journey",
    label: "Engineering Log",
    description: "01–05 learning & engineering tracks",
    icon: History,
  },
  {
    id: "contact",
    label: "Message Composer",
    description: "Send a message & external links",
    icon: Mail,
  },
];

export function MobileNavigation({
  activeSection,
  onSelectSection,
  onOpenCommandPalette,
  onOpenResume,
}: MobileNavigationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [sheetOpen, setSheetOpen] = useState(false);

  const openModule = (id: NavSection) => {
    setSheetOpen(false);
    onSelectSection(id);
  };

  const renderContent = () => {
    switch (activeSection) {
      case "home":
        return (
          <HomeWorkspace
            onOpenWindow={(id) => openModule(id)}
            onOpenCommandPalette={onOpenCommandPalette}
          />
        );
      case "about":
        return <AboutWindow onOpenWindow={(id) => openModule(id)} />;
      case "projects":
        return <ProjectsWindow />;
      case "skills":
        return <SkillsWindow />;
      case "journey":
        return <JourneyWindow onOpenWindow={(id) => openModule(id)} />;
      case "terminal":
        return (
          <TerminalWindow
            onOpenWindow={(id) => openModule(id)}
            onOpenResume={onOpenResume}
          />
        );
      case "contact":
        return <ContactWindow />;
    }
  };

  const isSecondaryActive =
    activeSection === "journey" || activeSection === "contact";

  return (
    <div className="relative z-10 flex min-h-0 flex-1 flex-col md:hidden">
      {/* Active Module Sub-Bar when inside a non-home panel */}
      {activeSection !== "home" && (
        <div className="flex shrink-0 items-center justify-between border-b border-[#2A302A] bg-[#141714] px-4 py-2 font-mono-tech text-[11px]">
          <div className="flex items-center gap-2 text-[#F0F2EB]">
            <span className="h-1.5 w-1.5 bg-[#B7F77A]" />
            <span className="uppercase">{activeSection}</span>
          </div>
          <button
            type="button"
            onClick={() => openModule("home")}
            className="border border-[#2A302A] bg-[#0B0D0B] px-2.5 py-0.5 text-[10px] text-[#969D93] hover:text-[#F0F2EB]"
          >
            BACK TO HOME
          </button>
        </div>
      )}

      {/* Full-screen Panel Viewport */}
      <div className="min-h-0 flex-1 overflow-y-auto pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="min-h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Sheet Drawer for Journey, Contact, Resume */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Additional workspace modules"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => setSheetOpen(false)}
            className="fixed inset-0 z-40 flex items-end bg-black/70"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { y: "100%" }}
              animate={{ y: 0 }}
              exit={prefersReducedMotion ? undefined : { y: "100%" }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full border-t border-[#2A302A] bg-[#1B201B] p-4 pb-20"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#2A302A] pb-2.5 font-mono-tech text-xs">
                <span className="text-[#B7F77A]">SYSTEM MODULES</span>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close modules drawer"
                  className="p-1 text-[#969D93] hover:text-[#F0F2EB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2">
                {SECONDARY_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openModule(item.id)}
                      className={`flex w-full items-center gap-3 border p-3 text-left ${
                        active
                          ? "border-[#B7F77A] bg-[#141714]"
                          : "border-[#2A302A] bg-[#0B0D0B]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#B7F77A]" />
                      <div>
                        <div className="font-mono-tech text-xs font-medium text-[#F0F2EB]">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-[#969D93]">
                          {item.description}
                        </div>
                      </div>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onOpenResume();
                  }}
                  className="flex w-full items-center gap-3 border border-[#2A302A] bg-[#0B0D0B] p-3 text-left"
                >
                  <FileText className="h-4 w-4 shrink-0 text-[#B7F77A]" />
                  <div>
                    <div className="font-mono-tech text-xs font-medium text-[#F0F2EB]">
                      Resume
                    </div>
                    <div className="text-[11px] text-[#969D93]">
                      View PDF status &amp; configuration
                    </div>
                  </div>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Mobile Bottom Dock */}
      <nav
        aria-label="Mobile workspace dock"
        className="fixed right-0 bottom-0 left-0 z-50 grid h-16 grid-cols-6 border-t border-[#2A302A] bg-[#0B0D0B]"
      >
        {PRIMARY_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => openModule(tab.id)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 font-mono-tech text-[10px] transition-colors ${
                isActive ? "text-[#B7F77A]" : "text-[#969D93]"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-2 left-2 h-[2px] bg-[#B7F77A]"
                />
              )}
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setSheetOpen((prev) => !prev)}
          aria-expanded={sheetOpen}
          className={`relative flex flex-col items-center justify-center gap-1 font-mono-tech text-[10px] transition-colors ${
            sheetOpen || isSecondaryActive
              ? "text-[#B7F77A]"
              : "text-[#969D93]"
          }`}
        >
          {isSecondaryActive && (
            <span
              aria-hidden="true"
              className="absolute top-0 right-2 left-2 h-[2px] bg-[#B7F77A]"
            />
          )}
          <LayoutGrid className="h-4 w-4" />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
