"use client";

import { useRef, useState } from "react";
import type { ReactNode, PointerEvent as ReactPointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Maximize2, Minimize2, Minus, X } from "lucide-react";
import type { WindowId, WindowState } from "@/types/os";

interface WindowFrameProps {
  windowState: WindowState;
  isFocused: boolean;
  workspaceBounds: { width: number; height: number };
  onFocus: (id: WindowId) => void;
  onClose: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onToggleMaximize: (id: WindowId) => void;
  onMove: (id: WindowId, position: { x: number; y: number }) => void;
  children: ReactNode;
}

export function WindowFrame({
  windowState,
  isFocused,
  workspaceBounds,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}: WindowFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{
    startX: number;
    startY: number;
    winX: number;
    winY: number;
  } | null>(null);

  if (!windowState.isOpen || windowState.isMinimized) {
    return null;
  }

  const handleTitlebarPointerDown = (
    e: ReactPointerEvent<HTMLDivElement>
  ) => {
    // Do not drag if clicking window control buttons or when maximized
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus(windowState.id);
    if (windowState.isMaximized) return;

    e.preventDefault();
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    setIsDragging(true);

    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      winX: windowState.position.x,
      winY: windowState.position.y,
    };
  };

  const handleTitlebarPointerMove = (
    e: ReactPointerEvent<HTMLDivElement>
  ) => {
    if (!isDragging || !dragOriginRef.current || windowState.isMaximized) {
      return;
    }

    const dx = e.clientX - dragOriginRef.current.startX;
    const dy = e.clientY - dragOriginRef.current.startY;

    const maxX = Math.max(24, workspaceBounds.width - 220);
    const maxY = Math.max(24, workspaceBounds.height - 80);

    const nextX = Math.min(Math.max(12, dragOriginRef.current.winX + dx), maxX);
    const nextY = Math.min(Math.max(12, dragOriginRef.current.winY + dy), maxY);

    onMove(windowState.id, { x: nextX, y: nextY });
  };

  const handleTitlebarPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  const width = windowState.isMaximized
    ? Math.max(320, workspaceBounds.width - 24)
    : Math.min(windowState.size.width, Math.max(340, workspaceBounds.width - 24));

  const height = windowState.isMaximized
    ? Math.max(320, workspaceBounds.height - 24)
    : Math.min(
        windowState.size.height,
        Math.max(320, workspaceBounds.height - 24)
      );

  const left = windowState.isMaximized
    ? 12
    : Math.min(
        windowState.position.x,
        Math.max(12, workspaceBounds.width - width - 12)
      );

  const top = windowState.isMaximized
    ? 12
    : Math.min(
        windowState.position.y,
        Math.max(12, workspaceBounds.height - height - 12)
      );

  return (
    <motion.section
      role="dialog"
      aria-label={windowState.title}
      tabIndex={-1}
      onPointerDown={() => onFocus(windowState.id)}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 6 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      style={{
        zIndex: windowState.zIndex,
        width,
        height,
        left,
        top,
      }}
      className={`absolute flex flex-col overflow-hidden border bg-[#1B201B] shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-[border-color] ${
        isFocused ? "border-[#B7F77A]/55" : "border-[#2A302A]"
      }`}
    >
      {/* Titlebar */}
      <div
        onPointerDown={handleTitlebarPointerDown}
        onPointerMove={handleTitlebarPointerMove}
        onPointerUp={handleTitlebarPointerUp}
        onDoubleClick={() => onToggleMaximize(windowState.id)}
        className={`flex h-10 shrink-0 select-none items-center justify-between border-b border-[#2A302A] bg-[#141714] px-3 ${
          windowState.isMaximized
            ? "cursor-default"
            : isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 ${
              isFocused ? "bg-[#B7F77A]" : "bg-[#2A302A]"
            }`}
          />
          <span className="truncate font-mono-tech text-xs font-medium tracking-wider text-[#F0F2EB]">
            {windowState.filename}
          </span>
          <span className="hidden sm:inline font-mono-tech text-[10px] text-[#969D93]">
            — {windowState.title}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onMinimize(windowState.id)}
            aria-label={`Minimize ${windowState.title}`}
            className="flex h-6 w-6 items-center justify-center border border-transparent text-[#969D93] transition-colors hover:border-[#2A302A] hover:bg-[#1B201B] hover:text-[#F0F2EB] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onToggleMaximize(windowState.id)}
            aria-label={
              windowState.isMaximized
                ? `Restore ${windowState.title}`
                : `Maximize ${windowState.title}`
            }
            className="flex h-6 w-6 items-center justify-center border border-transparent text-[#969D93] transition-colors hover:border-[#2A302A] hover:bg-[#1B201B] hover:text-[#F0F2EB] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
          >
            {windowState.isMaximized ? (
              <Minimize2 className="h-3 w-3" />
            ) : (
              <Maximize2 className="h-3 w-3" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onClose(windowState.id)}
            aria-label={`Close ${windowState.title}`}
            className="flex h-6 w-6 items-center justify-center border border-transparent text-[#969D93] transition-colors hover:border-[#2A302A] hover:bg-[#2A1C1C] hover:text-[#F0F2EB] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div
        className={`min-h-0 flex-1 bg-[#141714]/60 ${
          windowState.id === "terminal" ? "overflow-hidden" : "overflow-y-auto"
        }`}
      >
        {children}
      </div>
    </motion.section>
  );
}
