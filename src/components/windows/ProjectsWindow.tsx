"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  FolderOpen,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Clock,
  CheckSquare,
} from "lucide-react";
import { PROJECTS, type ProjectEntry } from "@/data/projects";
import { PROFILE } from "@/data/profile";

function ProjectArchitectureSchematic({ project }: { project: ProjectEntry }) {
  if (project.architecture.length === 0) {
    return (
      <div className="border border-dashed border-[#2A302A] bg-[#0B0D0B] p-5 font-mono-tech text-xs text-[#969D93]">
        <div className="flex items-center gap-2 text-[#F0F2EB]">
          <Clock className="h-4 w-4 text-[#B7F77A]" />
          <span>ARCHITECTURE SLOT RESERVED</span>
        </div>
        <p className="mt-2 leading-relaxed">
          {project.upcomingNote ??
            "Architecture blueprint will be documented here once implementation begins."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {project.architecture.map((tier, idx) => (
        <div
          key={tier.layer}
          className="border border-[#2A302A] bg-[#0B0D0B] p-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-[#B7F77A]">
              <span>0{idx + 1}</span>
              <span>/</span>
              <span>{tier.layer}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tier.components.map((comp) => (
                <span
                  key={comp}
                  className="border border-[#2A302A] bg-[#141714] px-2 py-0.5 font-mono-tech text-[10px] text-[#F0F2EB]"
                >
                  {comp}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#969D93]">
            {tier.responsibility}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ProjectsWindow() {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const project =
    PROJECTS.find((item) => item.id === selectedId) ?? PROJECTS[0];

  return (
    <div className="flex h-full min-h-0 flex-col lg:flex-row">
      {/* Left Project Explorer Tree */}
      <aside className="w-full shrink-0 border-b border-[#2A302A] bg-[#0B0D0B] lg:w-64 lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between border-b border-[#2A302A] px-4 py-3 font-mono-tech text-[11px] text-[#969D93]">
          <div className="flex items-center gap-2 text-[#F0F2EB]">
            <FolderOpen className="h-3.5 w-3.5 text-[#B7F77A]" />
            <span>~/projects</span>
          </div>
          <span>{PROJECTS.length} FILES</span>
        </div>

        <div className="flex flex-row gap-1.5 overflow-x-auto p-2.5 lg:flex-col lg:gap-1 lg:overflow-x-visible">
          {PROJECTS.map((item) => {
            const isSelected = item.id === project.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`flex shrink-0 items-start gap-2.5 border px-3 py-2.5 text-left transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B7F77A] lg:w-full ${
                  isSelected
                    ? "border-[#B7F77A] bg-[#1B201B]"
                    : "border-[#2A302A]/60 bg-[#141714]/50 hover:border-[#2A302A] hover:bg-[#141714]"
                }`}
              >
                <FileCode2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isSelected ? "text-[#B7F77A]" : "text-[#969D93]"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] text-[#969D93]">
                      {item.code}
                    </span>
                    <span
                      className={`font-mono-tech text-[9px] uppercase tracking-wider ${
                        item.status === "UPCOMING"
                          ? "text-[#969D93]"
                          : "text-[#B7F77A]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate font-display text-xs font-semibold text-[#F0F2EB]">
                    {item.name}
                  </div>
                  <div className="hidden truncate font-mono-tech text-[10px] text-[#969D93] lg:block">
                    {item.filename}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="hidden border-t border-[#2A302A] p-3 font-mono-tech text-[10px] leading-relaxed text-[#969D93] lg:block">
          Data source:{" "}
          <span className="text-[#F0F2EB]">src/data/projects.ts</span>
        </div>
      </aside>

      {/* Right Case Study Preview */}
      <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-7">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2A302A] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px]">
              <span className="text-[#B7F77A]">{project.code}</span>
              <span className="text-[#2A302A]">/</span>
              <span className="text-[#969D93]">{project.filename}</span>
              <span
                className={`border px-2 py-0.5 text-[10px] tracking-wider ${
                  project.status === "UPCOMING"
                    ? "border-[#2A302A] bg-[#0B0D0B] text-[#969D93]"
                    : "border-[#B7F77A]/50 bg-[#B7F77A]/10 text-[#B7F77A]"
                }`}
              >
                {project.status}
              </span>
              {project.timeline && (
                <span className="text-[#969D93]">· {project.timeline}</span>
              )}
            </div>

            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F0F2EB] sm:text-3xl">
              {project.name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F0F2EB]/90">
              {project.description}
            </p>
          </div>
        </div>

        {/* Links & Deployment Status */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="border border-[#2A302A] bg-[#0B0D0B] p-3.5">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#969D93]">
              <GitBranch className="h-3.5 w-3.5 text-[#B7F77A]" />
              <span>SOURCE REPOSITORY</span>
            </div>
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#B7F77A] hover:underline"
              >
                <span>VIEW ON GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px]">
                <span className="text-[#969D93]">
                  Repo link not yet configured
                </span>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F0F2EB] hover:text-[#B7F77A]"
                >
                  <span>@csenikhilkumar</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            )}
          </div>

          <div className="border border-[#2A302A] bg-[#0B0D0B] p-3.5">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#969D93]">
              <Globe className="h-3.5 w-3.5 text-[#B7F77A]" />
              <span>LIVE DEPLOYMENT</span>
            </div>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#B7F77A] hover:underline"
              >
                <span>OPEN LIVE DEMO</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <p className="mt-2 font-mono-tech text-[11px] text-[#969D93]">
                {project.status === "UPCOMING"
                  ? "Not yet built — upcoming project"
                  : "Live URL not yet configured in src/data/projects.ts"}
              </p>
            )}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-6">
          <h3 className="mb-2.5 font-mono-tech text-[11px] uppercase tracking-widest text-[#969D93]">
            TECH STACK
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[#2A302A] bg-[#0B0D0B] px-3 py-1 font-mono-tech text-xs text-[#F0F2EB]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Problem It Solves */}
        {project.problemSolved && (
          <div className="mt-6 border border-[#2A302A] bg-[#0B0D0B] p-4">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#B7F77A]">
              PROBLEM IT SOLVES
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F0F2EB]/90">
              {project.problemSolved}
            </p>
          </div>
        )}

        {/* Architecture */}
        <div className="mt-6">
          <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#969D93]">
            <Layers className="h-3.5 w-3.5 text-[#B7F77A]" />
            <span>SYSTEM ARCHITECTURE</span>
          </div>
          <ProjectArchitectureSchematic project={project} />
        </div>

        {/* Features */}
        {project.features.length > 0 && (
          <div className="mt-6">
            <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#969D93]">
              <CheckSquare className="h-3.5 w-3.5 text-[#B7F77A]" />
              <span>KEY CAPABILITIES</span>
            </div>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 border border-[#2A302A] bg-[#0B0D0B] p-3 text-xs leading-relaxed text-[#F0F2EB]/90"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B7F77A]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Screenshots */}
        <div className="mt-6 border-t border-[#2A302A] pt-5">
          <h3 className="mb-3 font-mono-tech text-[11px] uppercase tracking-widest text-[#969D93]">
            SCREENSHOTS & VISUAL PREVIEW
          </h3>
          {project.screenshots.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="border border-[#2A302A] bg-[#0B0D0B] p-2"
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 font-mono-tech text-[11px] text-[#969D93]">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-[#2A302A] bg-[#0B0D0B] p-4 font-mono-tech text-xs text-[#969D93]">
              No screenshot images attached yet. Add entries to{" "}
              <span className="text-[#F0F2EB]">screenshots</span> inside{" "}
              <span className="text-[#F0F2EB]">src/data/projects.ts</span> to
              render project visuals here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
