"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  FolderGit2,
  History,
  Mail,
  Terminal,
  User,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import type { WindowId } from "@/types/os";

interface HomeWorkspaceProps {
  onOpenWindow: (id: WindowId) => void;
  onOpenCommandPalette: () => void;
}

const WORKSPACE_MODULES: {
  id: WindowId;
  code: string;
  label: string;
  sublabel: string;
  icon: typeof User;
}[] = [
  {
    id: "projects",
    code: "MOD_01",
    label: "PROJECT EXPLORER",
    sublabel: `${PROJECTS.length} workspaces · AI & Web3`,
    icon: FolderGit2,
  },
  {
    id: "about",
    code: "MOD_02",
    label: "ABOUT_ME.md",
    sublabel: "Profile & B.Tech background",
    icon: User,
  },
  {
    id: "skills",
    code: "MOD_03",
    label: "TECH CONSTELLATION",
    sublabel: "Frontend, Backend, DevOps, Web3",
    icon: Cpu,
  },
  {
    id: "terminal",
    code: "MOD_04",
    label: "INTERACTIVE TERMINAL",
    sublabel: "nikhil@portfolio:~$",
    icon: Terminal,
  },
  {
    id: "journey",
    code: "MOD_05",
    label: "ENGINEERING LOG",
    sublabel: "5 core learning tracks",
    icon: History,
  },
  {
    id: "contact",
    code: "MOD_06",
    label: "MESSAGE COMPOSER",
    sublabel: "Direct outreach & GitHub",
    icon: Mail,
  },
];

export function HomeWorkspace({
  onOpenWindow,
  onOpenCommandPalette,
}: HomeWorkspaceProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-between px-6 py-8 lg:px-10 lg:py-10">
      {/* Top coordinate index */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2A302A]/80 pb-4 font-mono-tech text-[11px] uppercase tracking-widest text-[#969D93]">
        <div className="flex items-center gap-3">
          <span className="text-[#B7F77A]">SYS://WORKSPACE</span>
          <span>/</span>
          <span>DIGITAL ENGINEERING ENVIRONMENT</span>
        </div>
        <div className="flex items-center gap-4">
          <span>{PROFILE.location}</span>
          <span className="hidden sm:inline text-[#2A302A]">|</span>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex items-center gap-1.5 text-[#F0F2EB] transition-colors hover:text-[#B7F77A] focus:outline-none focus-visible:underline"
          >
            <span>PRESS</span>
            <kbd className="border border-[#2A302A] bg-[#141714] px-1.5 py-0.5 text-[10px] text-[#B7F77A]">
              CTRL + K
            </kbd>
            <span>TO NAVIGATE</span>
          </button>
        </div>
      </div>

      {/* Main Asymmetric Split */}
      <div className="my-auto grid grid-cols-1 gap-8 py-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Identity & Actions */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <div className="mb-4 inline-flex w-fit items-center gap-2 border border-[#2A302A] bg-[#141714] px-3 py-1 font-mono-tech text-[11px] tracking-wider">
            <span className="h-1.5 w-1.5 bg-[#B7F77A]" aria-hidden="true" />
            <span className="text-[#969D93]">STATUS:</span>
            <span className="text-[#B7F77A]">{PROFILE.status}</span>
          </div>

          <h1 className="font-display text-5xl font-bold tracking-tight text-[#F0F2EB] sm:text-6xl xl:text-7xl">
            {PROFILE.name}
          </h1>

          <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#969D93] sm:text-sm">
            {PROFILE.role}
          </p>

          <div className="mt-6 border-l-2 border-[#B7F77A] pl-4 space-y-1">
            {PROFILE.tagline.map((line) => (
              <p
                key={line}
                className="font-display text-lg font-medium text-[#F0F2EB]/95 sm:text-xl"
              >
                {line}
              </p>
            ))}
          </div>

          {/* Primary Workstation Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenWindow("projects")}
              className="inline-flex items-center gap-2 border border-[#B7F77A] bg-[#B7F77A] px-4 py-2.5 font-mono-tech text-xs font-semibold tracking-wider text-[#0B0D0B] transition-colors hover:bg-[#c7fa95] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B7F77A]/60"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>OPEN PROJECTS</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenWindow("terminal")}
              className="inline-flex items-center gap-2 border border-[#2A302A] bg-[#141714] px-4 py-2.5 font-mono-tech text-xs font-medium tracking-wider text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
            >
              <Terminal className="h-4 w-4 text-[#B7F77A]" />
              <span>LAUNCH TERMINAL</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenWindow("about")}
              className="inline-flex items-center gap-2 border border-[#2A302A] bg-[#141714] px-4 py-2.5 font-mono-tech text-xs font-medium tracking-wider text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
            >
              <span>ABOUT_ME.md</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#969D93]" />
            </button>
          </div>
        </motion.div>

        {/* Right: Identity Dossier & Portrait */}
        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.06, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="border border-[#2A302A] bg-[#141714]">
            {/* Dossier Header */}
            <div className="flex items-center justify-between border-b border-[#2A302A] px-4 py-2.5 font-mono-tech text-[11px] text-[#969D93]">
              <span className="text-[#F0F2EB]">OPERATOR.ID</span>
              <span>{PROFILE.location}</span>
            </div>

            {/* Portrait Frame */}
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#2A302A] bg-[#0B0D0B]">
              <Image
                src={PROFILE.photo.src}
                alt={PROFILE.photo.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
              {/* Precision technical corner markers */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#F0F2EB]/15"
              />
              <div className="absolute bottom-3 left-3 border border-[#2A302A] bg-[#0B0D0B]/90 px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-[#F0F2EB]">
                IMG // NIKHIL_KUMAR.JPG
              </div>
            </div>

            {/* Verified Operator Metadata */}
            <dl className="divide-y divide-[#2A302A] font-mono-tech text-xs">
              <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                <dt className="text-[#969D93]">EDUCATION</dt>
                <dd className="text-right text-[#F0F2EB]">
                  {PROFILE.about.education.degree} (CSE) —{" "}
                  {PROFILE.about.education.university}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                <dt className="text-[#969D93]">AVAILABILITY</dt>
                <dd className="text-right text-[#B7F77A]">
                  {PROFILE.availability}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                <dt className="text-[#969D93]">GITHUB</dt>
                <dd className="text-right">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F0F2EB] transition-colors hover:text-[#B7F77A]"
                  >
                    <span>@csenikhilkumar</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </motion.aside>
      </div>

      {/* Bottom Module Strip */}
      <div className="border-t border-[#2A302A]/80 pt-5">
        <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-widest text-[#969D93]">
          <span>SYSTEM MODULES // CLICK TO LAUNCH WINDOW</span>
          <span className="hidden sm:inline">DRAG · STACK · MINIMIZE</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {WORKSPACE_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onOpenWindow(mod.id)}
                className="group flex flex-col justify-between border border-[#2A302A] bg-[#141714]/90 p-3 text-left transition-colors hover:border-[#B7F77A]/70 hover:bg-[#1B201B] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] text-[#969D93] group-hover:text-[#B7F77A]">
                    {mod.code}
                  </span>
                  <Icon className="h-3.5 w-3.5 text-[#969D93] transition-colors group-hover:text-[#B7F77A]" />
                </div>
                <div className="mt-3">
                  <div className="font-mono-tech text-xs font-medium text-[#F0F2EB]">
                    {mod.label}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] text-[#969D93]">
                    {mod.sublabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
