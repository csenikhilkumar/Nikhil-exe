"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AmbientGridCanvas } from "@/components/AmbientGridCanvas";
import { BootSequence } from "@/components/BootSequence";
import { SystemStatus } from "@/components/SystemStatus";
import { NavigationDock } from "@/components/NavigationDock";
import { HomeWorkspace } from "@/components/HomeWorkspace";
import { WindowFrame } from "@/components/WindowFrame";
import { CommandPalette } from "@/components/CommandPalette";
import { ResumeDialog } from "@/components/ResumeDialog";
import { MobileNavigation } from "@/components/MobileNavigation";
import { AboutWindow } from "@/components/windows/AboutWindow";
import { ProjectsWindow } from "@/components/windows/ProjectsWindow";
import { SkillsWindow } from "@/components/windows/SkillsWindow";
import { JourneyWindow } from "@/components/windows/JourneyWindow";
import { TerminalWindow } from "@/components/windows/TerminalWindow";
import { ContactWindow } from "@/components/windows/ContactWindow";
import type { NavSection, WindowId, WindowState } from "@/types/os";

const INITIAL_WINDOWS: Record<WindowId, WindowState> = {
  about: {
    id: "about",
    title: "About Nikhil Kumar",
    filename: "ABOUT_ME.md",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 56, y: 32 },
    size: { width: 820, height: 560 },
  },
  projects: {
    id: "projects",
    title: "Project Explorer",
    filename: "PROJECTS.ws",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 40, y: 24 },
    size: { width: 960, height: 610 },
  },
  skills: {
    id: "skills",
    title: "Technology Ecosystem",
    filename: "SKILLS.map",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 64, y: 28 },
    size: { width: 940, height: 600 },
  },
  journey: {
    id: "journey",
    title: "Engineering Log",
    filename: "ENGINEERING_LOG.log",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 84, y: 40 },
    size: { width: 860, height: 560 },
  },
  terminal: {
    id: "terminal",
    title: "Interactive Terminal",
    filename: "nikhil@portfolio:~",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 110, y: 54 },
    size: { width: 760, height: 490 },
  },
  contact: {
    id: "contact",
    title: "Message Composer",
    filename: "CONTACT.compose",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 96, y: 44 },
    size: { width: 840, height: 560 },
  },
};

export function PortfolioOS() {
  const [bootComplete, setBootComplete] = useState(false);
  const [windows, setWindows] =
    useState<Record<WindowId, WindowState>>(INITIAL_WINDOWS);
  const [focusedWindow, setFocusedWindow] = useState<WindowId | null>(null);
  const [mobileSection, setMobileSection] = useState<NavSection>("home");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const zCounterRef = useRef(20);
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const [workspaceBounds, setWorkspaceBounds] = useState({
    width: 1120,
    height: 700,
  });

  useEffect(() => {
    const el = workspaceRef.current;
    if (!el) return;

    const updateBounds = () => {
      setWorkspaceBounds({
        width: el.clientWidth,
        height: el.clientHeight,
      });
    };

    updateBounds();

    const observer = new ResizeObserver(updateBounds);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: false, zIndex: nextZ },
    }));
    setFocusedWindow(id);
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: true,
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
    setFocusedWindow(id);
    setMobileSection(id);
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMinimized: false },
    }));
    setFocusedWindow((prev) => (prev === id ? null : prev));
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
    setFocusedWindow((prev) => (prev === id ? null : prev));
  }, []);

  const toggleMaximizeWindow = useCallback((id: WindowId) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMaximized: !prev[id].isMaximized,
        zIndex: nextZ,
      },
    }));
    setFocusedWindow(id);
  }, []);

  const moveWindow = useCallback(
    (id: WindowId, position: { x: number; y: number }) => {
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], position },
      }));
    },
    []
  );

  const handleSelectSection = useCallback(
    (section: NavSection) => {
      setMobileSection(section);

      if (section === "home") {
        // Minimize all open desktop windows to reveal the Home workspace
        setWindows((prev) => {
          const next = { ...prev };
          for (const key of Object.keys(next) as WindowId[]) {
            if (next[key].isOpen) {
              next[key] = { ...next[key], isMinimized: true };
            }
          }
          return next;
        });
        setFocusedWindow(null);
        return;
      }

      openWindow(section);
    },
    [openWindow]
  );

  const openWindowsList = useMemo(
    () => (Object.values(windows) as WindowState[]).filter((w) => w.isOpen),
    [windows]
  );

  const activeDesktopSection: NavSection = useMemo<NavSection>(() => {
    if (
      focusedWindow &&
      windows[focusedWindow]?.isOpen &&
      !windows[focusedWindow]?.isMinimized
    ) {
      return focusedWindow;
    }
    const visible = openWindowsList
      .filter((w) => !w.isMinimized)
      .sort((a, b) => b.zIndex - a.zIndex);
    return visible.length > 0 ? visible[0].id : "home";
  }, [focusedWindow, openWindowsList, windows]);

  const activeWindowTitle =
    activeDesktopSection !== "home"
      ? windows[activeDesktopSection].filename
      : null;

  const renderWindowContent = (id: WindowId) => {
    switch (id) {
      case "about":
        return <AboutWindow onOpenWindow={openWindow} />;
      case "projects":
        return <ProjectsWindow />;
      case "skills":
        return <SkillsWindow />;
      case "journey":
        return <JourneyWindow onOpenWindow={openWindow} />;
      case "terminal":
        return (
          <TerminalWindow
            onOpenWindow={openWindow}
            onOpenResume={() => setResumeOpen(true)}
          />
        );
      case "contact":
        return <ContactWindow />;
    }
  };

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#0B0D0B] text-[#F0F2EB]">
      <AmbientGridCanvas />

      {!bootComplete && (
        <BootSequence onComplete={() => setBootComplete(true)} />
      )}

      <SystemStatus
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenTerminal={() => openWindow("terminal")}
        activeWindowTitle={activeWindowTitle}
      />

      <div className="relative z-10 flex min-h-0 flex-1">
        {/* Desktop Navigation Dock */}
        <NavigationDock
          activeSection={activeDesktopSection}
          windows={windows}
          onSelectSection={handleSelectSection}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

        {/* Desktop Interactive Workspace */}
        <main
          ref={workspaceRef}
          aria-label="Desktop engineering workspace"
          className="relative hidden min-h-0 flex-1 overflow-hidden md:flex md:flex-col"
        >
          <div className="min-h-0 flex-1 overflow-y-auto">
            <HomeWorkspace
              onOpenWindow={openWindow}
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
            />
          </div>

          {/* Floating Windows Layer */}
          <AnimatePresence>
            {openWindowsList.map((winState) => (
              <WindowFrame
                key={winState.id}
                windowState={winState}
                isFocused={activeDesktopSection === winState.id}
                workspaceBounds={workspaceBounds}
                onFocus={focusWindow}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onToggleMaximize={toggleMaximizeWindow}
                onMove={moveWindow}
              >
                {renderWindowContent(winState.id)}
              </WindowFrame>
            ))}
          </AnimatePresence>

          {/* Minimized / Open Window Task Strip */}
          {openWindowsList.length > 0 && (
            <div className="relative z-30 flex h-9 shrink-0 items-center justify-between border-t border-[#2A302A] bg-[#0B0D0B]/95 px-4 font-mono-tech text-[11px]">
              <div className="flex items-center gap-2 overflow-x-auto">
                <span className="text-[#969D93]">WINDOWS:</span>
                {openWindowsList.map((win) => {
                  const isActive =
                    !win.isMinimized && activeDesktopSection === win.id;
                  return (
                    <button
                      key={win.id}
                      type="button"
                      onClick={() =>
                        isActive ? minimizeWindow(win.id) : openWindow(win.id)
                      }
                      className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 transition-colors ${
                        isActive
                          ? "border-[#B7F77A] bg-[#1B201B] text-[#B7F77A]"
                          : "border-[#2A302A] bg-[#141714] text-[#969D93] hover:text-[#F0F2EB]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 ${
                          win.isMinimized ? "bg-[#969D93]" : "bg-[#B7F77A]"
                        }`}
                      />
                      <span>{win.filename}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleSelectSection("home")}
                className="shrink-0 text-[#969D93] hover:text-[#B7F77A]"
              >
                SHOW DESKTOP
              </button>
            </div>
          )}
        </main>

        {/* Dedicated Mobile Experience */}
        <MobileNavigation
          activeSection={mobileSection}
          onSelectSection={handleSelectSection}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
      </div>

      {/* Global Overlays */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectSection={handleSelectSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeDialog
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onOpenWindow={openWindow}
      />
    </div>
  );
}
