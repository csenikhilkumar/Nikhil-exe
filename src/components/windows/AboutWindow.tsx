"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  MapPin,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { WindowId } from "@/types/os";

interface AboutWindowProps {
  onOpenWindow?: (id: WindowId) => void;
}

export function AboutWindow({ onOpenWindow }: AboutWindowProps) {
  return (
    <div className="p-5 sm:p-7">
      {/* Document Path Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#2A302A] pb-3 font-mono-tech text-[11px] text-[#969D93]">
        <div>
          <span className="text-[#B7F77A]">~/profile</span>/ABOUT_ME.md
        </div>
        <span>READ-ONLY // VERIFIED PROFILE</span>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
        {/* Editorial Markdown Content */}
        <div className="space-y-6 md:col-span-7">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#B7F77A]">
              # NIKHIL KUMAR
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F0F2EB] sm:text-3xl">
              Software Developer & Systems Builder
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-[#F0F2EB]/90 sm:text-[15px]">
            {PROFILE.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Professional Experience (from Resume) */}
          <div className="border-t border-[#2A302A] pt-5">
            <div className="mb-3 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]">
              <Briefcase className="h-3.5 w-3.5 text-[#B7F77A]" />
              <span>PROFESSIONAL EXPERIENCE</span>
            </div>
            <div className="space-y-3">
              {PROFILE.about.experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="border border-[#2A302A] bg-[#0B0D0B] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-display text-sm font-semibold text-[#F0F2EB]">
                      {exp.role} — {exp.company}
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#B7F77A]">
                      {exp.period}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] text-[#969D93]">
                    {exp.location}
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#F0F2EB]/85"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#B7F77A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certification Blocks */}
          <div className="grid grid-cols-1 gap-3 border-t border-[#2A302A] pt-5 sm:grid-cols-2">
            <div className="border border-[#2A302A] bg-[#0B0D0B] p-4">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]">
                <GraduationCap className="h-3.5 w-3.5 text-[#B7F77A]" />
                <span>EDUCATION</span>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-[#F0F2EB]">
                {PROFILE.about.education.degree} —{" "}
                {PROFILE.about.education.field}
              </p>
              <p className="mt-0.5 text-xs text-[#969D93]">
                {PROFILE.about.education.institution}
              </p>
              <p className="mt-0.5 font-mono-tech text-[11px] text-[#969D93]">
                {PROFILE.about.education.university} ·{" "}
                {PROFILE.about.education.expected}
              </p>
              <p className="mt-1.5 font-mono-tech text-[11px] text-[#B7F77A]">
                CGPA: {PROFILE.about.education.cgpa}
              </p>
            </div>

            <div className="border border-[#2A302A] bg-[#0B0D0B] p-4 space-y-3">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]">
                  <span className="h-2 w-2 bg-[#B7F77A]" aria-hidden="true" />
                  <span>CAREER STATUS</span>
                </div>
                <p className="mt-2 font-display text-sm font-semibold text-[#F0F2EB]">
                  Available
                </p>
                <p className="mt-0.5 text-xs text-[#969D93]">
                  {PROFILE.about.careerStatus}
                </p>
              </div>

              <div className="border-t border-[#2A302A] pt-3">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]">
                  <Award className="h-3.5 w-3.5 text-[#B7F77A]" />
                  <span>CERTIFICATION</span>
                </div>
                {PROFILE.about.certifications.map((cert) => (
                  <p
                    key={cert.title}
                    className="mt-1.5 text-xs text-[#F0F2EB]"
                  >
                    {cert.title} · {cert.issuer} ({cert.year})
                  </p>
                ))}
              </div>
            </div>
          </div>

          {onOpenWindow && (
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenWindow("projects")}
                className="inline-flex items-center gap-1.5 border border-[#B7F77A] bg-[#B7F77A]/10 px-3.5 py-2 font-mono-tech text-xs text-[#B7F77A] transition-colors hover:bg-[#B7F77A] hover:text-[#0B0D0B]"
              >
                <span>INSPECT PROJECTS</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenWindow("terminal")}
                className="inline-flex items-center gap-1.5 border border-[#2A302A] bg-[#0B0D0B] px-3.5 py-2 font-mono-tech text-xs text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A]"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>OPEN TERMINAL</span>
              </button>
            </div>
          )}
        </div>

        {/* Technical Identity Sidebar */}
        <aside className="md:col-span-5">
          <div className="border border-[#2A302A] bg-[#0B0D0B]">
            <div className="relative aspect-square w-full overflow-hidden border-b border-[#2A302A]">
              <Image
                src={PROFILE.photo.src}
                alt={PROFILE.photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover object-top"
              />
            </div>

            <div className="divide-y divide-[#2A302A] font-mono-tech text-xs">
              <div className="flex items-center justify-between px-4 py-2.5">
                <span className="text-[#969D93]">HANDLE</span>
                <span className="text-[#F0F2EB]">{PROFILE.handle}</span>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <span className="text-[#969D93]">BASE</span>
                <span className="inline-flex items-center gap-1 text-[#F0F2EB]">
                  <MapPin className="h-3 w-3 text-[#B7F77A]" />
                  {PROFILE.location}
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <span className="text-[#969D93]">EMAIL</span>
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="truncate text-[#F0F2EB] hover:text-[#B7F77A]"
                >
                  {PROFILE.links.email}
                </a>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <span className="text-[#969D93]">GITHUB</span>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#B7F77A] hover:underline"
                >
                  <span>csenikhilkumar</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              {PROFILE.links.linkedin && (
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#969D93]">LINKEDIN</span>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#B7F77A] hover:underline"
                  >
                    <span>nikhil-kumar</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
