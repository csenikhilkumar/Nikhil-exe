"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES, SKILLS } from "@/data/skills";
import { ENGINEERING_LOG } from "@/data/journey";
import { terminalInputSchema } from "@/lib/schemas";
import type { TerminalEntry, TerminalLine, WindowId } from "@/types/os";

interface TerminalWindowProps {
  onOpenWindow?: (id: WindowId) => void;
  onOpenResume?: () => void;
}

const SUPPORTED_COMMANDS = [
  "help",
  "about",
  "experience",
  "education",
  "skills",
  "projects",
  "contact",
  "github",
  "linkedin",
  "clear",
  "whoami",
  "ls",
  "date",
  "open",
  "resume",
  "pwd",
  "uname",
  "cat",
] as const;

const COMMAND_ALIASES: Record<string, string> = {
  skill: "skills",
  tech: "skills",
  stack: "skills",
  project: "projects",
  work: "experience",
  exp: "experience",
  internship: "experience",
  edu: "education",
  college: "education",
  cert: "education",
  certs: "education",
  certifications: "education",
  email: "contact",
  mail: "contact",
  phone: "contact",
  cls: "clear",
  dir: "ls",
  "?": "help",
  man: "help",
  commands: "help",
  cv: "resume",
};

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "experience",
  "skills",
  "projects",
  "contact",
  "resume",
  "clear",
];

const OPEN_TARGETS: WindowId[] = [
  "about",
  "projects",
  "skills",
  "journey",
  "contact",
];

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

function suggestCommand(unknown: string): string | null {
  let best: string | null = null;
  let bestDist = Infinity;
  for (const cmd of SUPPORTED_COMMANDS) {
    if (cmd.startsWith(unknown) || unknown.startsWith(cmd)) {
      return cmd;
    }
    const dist = levenshtein(unknown, cmd);
    if (dist < bestDist) {
      bestDist = dist;
      best = cmd;
    }
  }
  return bestDist <= 2 ? best : null;
}

function nowStamp(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: PROFILE.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "00:00:00";
  }
}

export function TerminalWindow({
  onOpenWindow,
  onOpenResume,
}: TerminalWindowProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: "boot-welcome",
      timestamp: "--:--:--",
      lines: [
        {
          text: `${PROFILE.handle} TERMINAL SHELL (${PROFILE.version})`,
          tone: "accent",
        },
        {
          text: 'Type "help" or click any command chip below. Press Tab for autocomplete.',
          tone: "muted",
        },
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const entryCounterRef = useRef<number>(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
  }, [entries]);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const evaluateCommand = (rawCommand: string): TerminalLine[] | "CLEAR" => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return [];

    const parts = trimmed.split(/\s+/);
    const rawCmd = parts[0].toLowerCase();
    const cmd = COMMAND_ALIASES[rawCmd] ?? rawCmd;
    const arg = parts[1]?.toLowerCase();
    const rest = parts.slice(1).join(" ");

    switch (cmd) {
      case "clear":
        return "CLEAR";

      case "help":
        return [
          { text: "AVAILABLE COMMANDS:", tone: "heading" },
          { text: "  whoami      Developer identity summary" },
          { text: "  about       Personal background, experience & education" },
          { text: "  experience  Work experience (Seldom India)" },
          { text: "  education   B.Tech CSE, CGPA, coursework & certs" },
          { text: "  skills      Grouped technical capabilities" },
          { text: "  projects    Portfolio projects & GitHub links" },
          { text: "  contact     Email, GitHub, LinkedIn & phone" },
          { text: "  github      Open GitHub profile link" },
          { text: "  linkedin    Open LinkedIn profile link" },
          { text: "  ls          List workspace modules & files" },
          { text: "  cat <file>  Inspect ABOUT_ME.md or ENGINEERING_LOG.log" },
          { text: "  date        Current local time (IST)" },
          {
            text: "  open <mod>  Open window (about|projects|skills|journey|contact)",
          },
          { text: "  resume      Open resume PDF viewer" },
          { text: "  clear       Clear terminal output" },
        ];

      case "whoami":
        return [
          { text: "Nikhil Kumar", tone: "accent" },
          { text: "Full-stack developer" },
          { text: "Backend engineering enthusiast" },
          { text: "Web3 explorer" },
        ];

      case "about":
        return [
          { text: "ABOUT_ME.md", tone: "heading" },
          ...PROFILE.about.paragraphs.map((p) => ({ text: p })),
          { text: "" },
          {
            text: `Experience: ${PROFILE.about.experience[0].role} @ ${PROFILE.about.experience[0].company} (${PROFILE.about.experience[0].period})`,
            tone: "accent",
          },
          {
            text: `Education: ${PROFILE.about.education.degree} (${PROFILE.about.education.field}) — ${PROFILE.about.education.institution}`,
            tone: "accent",
          },
          { text: `Status: ${PROFILE.about.careerStatus}`, tone: "muted" },
        ];

      case "experience":
        return [
          { text: "PROFESSIONAL EXPERIENCE:", tone: "heading" },
          ...PROFILE.about.experience.flatMap((exp) => [
            {
              text: `${exp.role} | ${exp.company}, ${exp.location} (${exp.period})`,
              tone: "accent" as const,
            },
            ...exp.highlights.map((h) => ({ text: `  • ${h}` })),
          ]),
        ];

      case "education":
        return [
          { text: "EDUCATION & CERTIFICATIONS:", tone: "heading" },
          {
            text: `${PROFILE.about.education.degree} — ${PROFILE.about.education.field} (${PROFILE.about.education.expected})`,
            tone: "accent",
          },
          {
            text: `${PROFILE.about.education.institution} (${PROFILE.about.education.university})`,
          },
          { text: `CGPA: ${PROFILE.about.education.cgpa}` },
          {
            text: `Coursework: ${PROFILE.about.education.coursework.join(", ")}`,
            tone: "muted",
          },
          { text: "" },
          ...PROFILE.about.certifications.map((c) => ({
            text: `Certification: ${c.title} — ${c.issuer} (${c.year})`,
            tone: "accent" as const,
          })),
        ];

      case "skills":
        return SKILL_CATEGORIES.flatMap((cat) => {
          const names = SKILLS.filter((s) => s.category === cat.id)
            .map((s) => s.name)
            .join(", ");
          return [
            { text: `${cat.label}:`, tone: "accent" as const },
            { text: `  ${names}` },
          ];
        });

      case "projects":
        return [
          { text: "PROJECTS INDEX:", tone: "heading" },
          ...PROJECTS.flatMap((p) => {
            const lines: TerminalLine[] = [
              {
                text: `${p.code}  ${p.name} [${p.status}]${p.timeline ? ` (${p.timeline})` : ""}`,
                tone:
                  p.status === "UPCOMING"
                    ? ("muted" as const)
                    : ("accent" as const),
              },
              { text: `        Stack: ${p.stack.join(", ")}` },
            ];
            if (p.githubUrl) {
              lines.push({
                text: `        Repo:  ${p.githubUrl}`,
                tone: "link",
                href: p.githubUrl,
              });
            }
            return lines;
          }),
        ];

      case "contact":
        return [
          { text: "CONTACT CHANNELS:", tone: "heading" },
          {
            text: `Email:    ${PROFILE.links.email ?? "Not configured"}`,
            tone: PROFILE.links.email ? "accent" : "muted",
          },
          {
            text: `GitHub:   ${PROFILE.links.github}`,
            tone: "link",
            href: PROFILE.links.github,
          },
          {
            text: `LinkedIn: ${PROFILE.links.linkedin ?? "Not configured"}`,
            tone: PROFILE.links.linkedin ? "link" : "muted",
            href: PROFILE.links.linkedin ?? undefined,
          },
          ...(PROFILE.links.phone
            ? [{ text: `Phone:    ${PROFILE.links.phone}`, tone: "default" as const }]
            : []),
        ];

      case "github":
        return [
          { text: "GitHub Profile:", tone: "heading" },
          {
            text: PROFILE.links.github,
            tone: "link",
            href: PROFILE.links.github,
          },
        ];

      case "linkedin":
        return PROFILE.links.linkedin
          ? [
              { text: "LinkedIn Profile:", tone: "heading" },
              {
                text: PROFILE.links.linkedin,
                tone: "link",
                href: PROFILE.links.linkedin,
              },
            ]
          : [{ text: "LinkedIn URL not configured.", tone: "muted" }];

      case "ls":
        return [
          {
            text: "ABOUT_ME.md   projects/   TECH_CONSTELLATION   ENGINEERING_LOG.log   resume.pdf   contact.cfg",
            tone: "accent",
          },
          {
            text: "Use `open <module>` or `cat <file>` to inspect.",
            tone: "muted",
          },
        ];

      case "pwd":
        return [{ text: "/home/nikhil/portfolio", tone: "accent" }];

      case "uname":
        return [
          {
            text: `${PROFILE.handle} ${PROFILE.version} // Digital Engineering Environment (Next.js + TypeScript)`,
            tone: "accent",
          },
        ];

      case "echo":
        return [{ text: rest || "" }];

      case "cat": {
        if (!arg) {
          return [
            {
              text: "Usage: cat <ABOUT_ME.md|ENGINEERING_LOG.log>",
              tone: "error",
            },
          ];
        }
        if (arg.includes("about")) {
          return evaluateCommand("about") as TerminalLine[];
        }
        if (arg.includes("log") || arg.includes("journey")) {
          return ENGINEERING_LOG.map((entry) => ({
            text: `[${entry.index}] ${entry.title} — ${entry.summary}`,
            tone: "accent" as const,
          }));
        }
        return [
          {
            text: `cat: ${rest}: No such file in ~/portfolio. Try ABOUT_ME.md or ENGINEERING_LOG.log.`,
            tone: "error",
          },
        ];
      }

      case "date": {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: PROFILE.timezone,
          dateStyle: "full",
          timeStyle: "medium",
        }).format(new Date());
        return [{ text: `${formatted} (IST)`, tone: "accent" }];
      }

      case "open": {
        if (!arg) {
          return [
            {
              text: `Usage: open <${OPEN_TARGETS.join("|")}>`,
              tone: "error",
            },
          ];
        }
        if (OPEN_TARGETS.includes(arg as WindowId)) {
          onOpenWindow?.(arg as WindowId);
          return [
            { text: `Launching ${arg.toUpperCase()} module...`, tone: "accent" },
          ];
        }
        return [
          {
            text: `Unknown module "${arg}". Try: ${OPEN_TARGETS.join(", ")}`,
            tone: "error",
          },
        ];
      }

      case "resume":
        onOpenResume?.();
        if (PROFILE.resume.pdfPath) {
          return [
            {
              text: `Opening resume: ${PROFILE.resume.pdfPath}`,
              tone: "accent",
            },
          ];
        }
        return [
          {
            text: `No resume PDF configured at ${PROFILE.resume.expectedPublicPath}.`,
            tone: "muted",
          },
        ];

      default: {
        const suggestion = suggestCommand(rawCmd);
        return [
          {
            text: suggestion
              ? `Command not found: ${rawCmd}. Did you mean "${suggestion}"? Type "help" for all commands.`
              : `Command not found: ${rawCmd}. Type "help" for supported commands.`,
            tone: "error",
          },
        ];
      }
    }
  };

  const runCommand = (rawCommand: string) => {
    const parsed = terminalInputSchema.safeParse(rawCommand);
    if (!parsed.success) {
      entryCounterRef.current += 1;
      setEntries((prev) => [
        ...prev,
        {
          id: `entry-${entryCounterRef.current}`,
          command: rawCommand.trim().slice(0, 40) + "...",
          lines: [
            {
              text: parsed.error.issues[0]?.message || "Invalid command input.",
              tone: "error",
            },
          ],
          timestamp: nowStamp(),
        },
      ]);
      setInput("");
      return;
    }

    const trimmed = parsed.data;
    const result = evaluateCommand(trimmed);

    if (result === "CLEAR") {
      setEntries([]);
      if (trimmed) {
        setHistory((prev) => [trimmed, ...prev]);
      }
      setHistoryIndex(-1);
      setInput("");
      return;
    }

    entryCounterRef.current += 1;
    const newEntry: TerminalEntry = {
      id: `entry-${entryCounterRef.current}`,
      command: trimmed,
      lines: result,
      timestamp: nowStamp(),
    };

    setEntries((prev) => [...prev, newEntry]);
    if (trimmed) {
      setHistory((prev) => [trimmed, ...prev]);
    }
    setHistoryIndex(-1);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const nextIdx = historyIndex - 1;
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trimStart();
      if (!val) return;

      if (val.startsWith("open ")) {
        const prefix = val.slice(5).toLowerCase();
        const match = OPEN_TARGETS.find((t) => t.startsWith(prefix));
        if (match) setInput(`open ${match}`);
        return;
      }

      const match = SUPPORTED_COMMANDS.find((c) =>
        c.startsWith(val.toLowerCase())
      );
      if (match) {
        setInput(match === "open" ? "open " : match);
      }
    }
  };

  const fullTranscript = entries
    .map((entry) => {
      const cmdLine = entry.command
        ? `nikhil@portfolio:~$ ${entry.command}\n`
        : "";
      return cmdLine + entry.lines.map((l) => l.text).join("\n");
    })
    .join("\n\n");

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full min-h-0 cursor-text flex-col bg-[#0B0D0B] font-mono-tech text-xs sm:text-[13px]"
    >
      {/* Terminal Toolbar (pinned, never scrolls away) */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#2A302A] bg-[#141714] px-4 py-2 text-[11px] text-[#969D93]">
        <div className="flex items-center gap-2">
          <span className="text-[#B7F77A]">SHELL</span>
          <span>nikhil@portfolio:~</span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            copyText("all", fullTranscript);
          }}
          className="inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#0B0D0B] px-2 py-0.5 text-[10px] text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A]"
        >
          {copiedId === "all" ? (
            <>
              <Check className="h-3 w-3 text-[#B7F77A]" />
              <span>COPIED</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>COPY SESSION</span>
            </>
          )}
        </button>
      </div>

      {/* Quick Command Bar */}
      <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-[#2A302A] bg-[#0B0D0B] px-4 py-2">
        <span className="mr-1 text-[10px] text-[#969D93]">QUICK:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
              inputRef.current?.focus();
            }}
            className="border border-[#2A302A] bg-[#141714] px-2 py-0.5 text-[10px] text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Output Stream (independently scrollable) */}
      <div
        ref={scrollContainerRef}
        className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="group space-y-1.5">
            {entry.command !== undefined && (
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#B7F77A]">nikhil@portfolio:~$</span>
                  <span className="text-[#F0F2EB]">{entry.command}</span>
                </div>
                {entry.lines.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyText(
                        entry.id,
                        entry.lines.map((l) => l.text).join("\n")
                      );
                    }}
                    aria-label="Copy command output"
                    className="opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100 text-[#969D93] hover:text-[#B7F77A]"
                  >
                    {copiedId === entry.id ? (
                      <Check className="h-3.5 w-3.5 text-[#B7F77A]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}
              </div>
            )}

            <div className="space-y-0.5 pl-0.5">
              {entry.lines.map((line, i) => {
                if (line.tone === "link" && line.href) {
                  return (
                    <div key={i} className="whitespace-pre-wrap">
                      <a
                        href={line.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[#B7F77A] underline underline-offset-4 hover:text-[#d1faaa]"
                      >
                        {line.text}
                      </a>
                    </div>
                  );
                }

                const toneClass =
                  line.tone === "accent"
                    ? "text-[#B7F77A]"
                    : line.tone === "heading"
                      ? "font-semibold text-[#F0F2EB]"
                      : line.tone === "error"
                        ? "text-red-400"
                        : line.tone === "muted"
                          ? "text-[#969D93]"
                          : "text-[#F0F2EB]/90";

                return (
                  <div
                    key={i}
                    className={`whitespace-pre-wrap leading-relaxed ${toneClass}`}
                  >
                    {line.text || "\u00A0"}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Active Prompt Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <span className="shrink-0 text-[#B7F77A]">nikhil@portfolio:~$</span>
          <div className="relative flex flex-1 items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Terminal command input"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className="w-full bg-transparent text-[#F0F2EB] caret-[#B7F77A] focus:outline-none"
              placeholder="type a command (help, skills, projects...)"
            />
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-4 w-2 animate-pulse bg-[#B7F77A]/80"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
