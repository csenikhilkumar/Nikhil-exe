export type WindowId =
  | "about"
  | "projects"
  | "skills"
  | "journey"
  | "terminal"
  | "contact";

export type NavSection = "home" | WindowId;

export interface WindowState {
  id: WindowId;
  title: string;
  filename: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface TerminalEntry {
  id: string;
  command?: string;
  lines: TerminalLine[];
  timestamp: string;
}

export interface TerminalLine {
  text: string;
  tone?: "default" | "accent" | "muted" | "heading" | "error" | "link";
  href?: string;
}
