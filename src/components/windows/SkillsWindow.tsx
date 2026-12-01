"use client";

import { useMemo, useState } from "react";
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryId,
  type SkillNode,
} from "@/data/skills";

export function SkillsWindow() {
  const [selectedSkillId, setSelectedSkillId] = useState<string>("react");
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId | "all">(
    "all"
  );

  const skillById = useMemo(() => {
    const map = new Map<string, SkillNode>();
    for (const s of SKILLS) map.set(s.id, s);
    return map;
  }, []);

  const selectedSkill = skillById.get(selectedSkillId) ?? SKILLS[0];
  const selectedCategory = SKILL_CATEGORIES.find(
    (c) => c.id === selectedSkill.category
  );

  const visibleSkills = useMemo(() => {
    if (activeCategory === "all") return SKILLS;
    return SKILLS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  // Unique edges between skills
  const edges = useMemo(() => {
    const pairs = new Set<string>();
    const list: { from: SkillNode; to: SkillNode; key: string }[] = [];

    for (const skill of SKILLS) {
      for (const relId of skill.related) {
        const target = skillById.get(relId);
        if (!target) continue;
        const pairKey = [skill.id, target.id].sort().join("--");
        if (pairs.has(pairKey)) continue;
        pairs.add(pairKey);
        list.push({ from: skill, to: target, key: pairKey });
      }
    }
    return list;
  }, [skillById]);

  const handleCategoryChange = (cat: SkillCategoryId | "all") => {
    setActiveCategory(cat);
    if (cat !== "all") {
      const firstInCat = SKILLS.find((s) => s.category === cat);
      if (firstInCat && selectedSkill.category !== cat) {
        setSelectedSkillId(firstInCat.id);
      }
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col p-5 sm:p-7">
      {/* Header & Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A302A] pb-4">
        <div>
          <div className="font-mono-tech text-[11px] text-[#969D93]">
            <span className="text-[#B7F77A]">~/system</span>/TECH_CONSTELLATION
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-[#F0F2EB] sm:text-2xl">
            Technology Ecosystem Map
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={`border px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
              activeCategory === "all"
                ? "border-[#B7F77A] bg-[#B7F77A] text-[#0B0D0B] font-semibold"
                : "border-[#2A302A] bg-[#0B0D0B] text-[#969D93] hover:border-[#424B42] hover:text-[#F0F2EB]"
            }`}
          >
            ALL ({SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`border px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                activeCategory === cat.id
                  ? "border-[#B7F77A] bg-[#B7F77A] text-[#0B0D0B] font-semibold"
                  : "border-[#2A302A] bg-[#0B0D0B] text-[#969D93] hover:border-[#424B42] hover:text-[#F0F2EB]"
              }`}
            >
              {cat.label.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Constellation Canvas + Inspector */}
      <div className="mt-5 grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Interactive SVG Constellation */}
        <div className="flex flex-col border border-[#2A302A] bg-[#0B0D0B] lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#2A302A] px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-[#969D93]">
            <span>INTERACTIVE NODE GRAPH // SELECT A TECHNOLOGY</span>
            <span className="text-[#B7F77A]">{selectedSkill.name}</span>
          </div>

          <div className="relative hidden min-h-[360px] flex-1 md:block">
            <svg
              viewBox="0 0 820 535"
              className="h-full w-full select-none"
              role="img"
              aria-label="Interactive technology constellation map"
            >
              {/* Subtle cluster zones */}
              {SKILL_CATEGORIES.map((cat) => {
                const dimmed =
                  activeCategory !== "all" && activeCategory !== cat.id;
                return (
                  <g key={cat.id} opacity={dimmed ? 0.2 : 0.85}>
                    <text
                      x={cat.anchor.x}
                      y={cat.anchor.y - 82}
                      textAnchor="middle"
                      fill="#969D93"
                      fontSize="10"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                      letterSpacing="2"
                    >
                      {cat.label.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              {/* Relationship Edges */}
              {edges.map(({ from, to, key }) => {
                const isDirect =
                  from.id === selectedSkill.id || to.id === selectedSkill.id;
                const matchesCat =
                  activeCategory === "all" ||
                  from.category === activeCategory ||
                  to.category === activeCategory;

                return (
                  <line
                    key={key}
                    x1={from.position.x}
                    y1={from.position.y}
                    x2={to.position.x}
                    y2={to.position.y}
                    stroke={isDirect ? "#B7F77A" : "#2A302A"}
                    strokeWidth={isDirect ? 1.6 : 1}
                    strokeOpacity={
                      isDirect ? 0.85 : matchesCat ? 0.55 : 0.15
                    }
                    strokeDasharray={isDirect ? undefined : "3 3"}
                  />
                );
              })}

              {/* Skill Nodes */}
              {SKILLS.map((skill) => {
                const isSelected = skill.id === selectedSkill.id;
                const isRelated = selectedSkill.related.includes(skill.id);
                const matchesCategory =
                  activeCategory === "all" ||
                  skill.category === activeCategory;

                const opacity =
                  isSelected || isRelated || matchesCategory ? 1 : 0.25;

                return (
                  <g
                    key={skill.id}
                    transform={`translate(${skill.position.x}, ${skill.position.y})`}
                    onClick={() => setSelectedSkillId(skill.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedSkillId(skill.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${skill.name}`}
                    style={{ cursor: "pointer", opacity }}
                  >
                    {isSelected && (
                      <circle
                        r={20}
                        fill="rgba(183, 247, 122, 0.12)"
                        stroke="#B7F77A"
                        strokeWidth={1}
                        strokeDasharray="2 2"
                      />
                    )}
                    <rect
                      x={-48}
                      y={-13}
                      width={96}
                      height={26}
                      fill={
                        isSelected
                          ? "#B7F77A"
                          : isRelated
                            ? "#1B201B"
                            : "#141714"
                      }
                      stroke={
                        isSelected
                          ? "#B7F77A"
                          : isRelated
                            ? "#B7F77A"
                            : "#2A302A"
                      }
                      strokeWidth={isSelected || isRelated ? 1.25 : 1}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isSelected ? "#0B0D0B" : "#F0F2EB"}
                      fontSize="10.5"
                      fontWeight={isSelected ? "700" : "500"}
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {skill.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Touch-friendly / Mobile & Compact Node Selector */}
          <div className="border-t border-[#2A302A] p-3 md:hidden">
            <div className="flex flex-wrap gap-1.5">
              {visibleSkills.map((skill) => {
                const isSelected = skill.id === selectedSkill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkillId(skill.id)}
                    className={`border px-2.5 py-1.5 font-mono-tech text-xs transition-colors ${
                      isSelected
                        ? "border-[#B7F77A] bg-[#B7F77A] text-[#0B0D0B] font-semibold"
                        : "border-[#2A302A] bg-[#141714] text-[#F0F2EB]"
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Inspector Panel */}
        <aside className="flex flex-col justify-between border border-[#2A302A] bg-[#0B0D0B] p-4 sm:p-5 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between border-b border-[#2A302A] pb-3 font-mono-tech text-[11px]">
              <span className="text-[#B7F77A]">NODE INSPECTOR</span>
              <span className="uppercase text-[#969D93]">
                {selectedCategory?.label}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[#F0F2EB]">
              {selectedSkill.name}
            </h3>
            <p className="mt-1 font-mono-tech text-[11px] text-[#969D93]">
              {selectedCategory?.description}
            </p>

            <div className="mt-5 border-t border-[#2A302A] pt-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]">
                USAGE & STUDY CONTEXT
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#F0F2EB]/90">
                {selectedSkill.usage}
              </p>
            </div>

            <div className="mt-5 border-t border-[#2A302A] pt-4">
              <div className="mb-2.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#969D93]">
                CONNECTED TECHNOLOGIES
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedSkill.related.map((relId) => {
                  const target = skillById.get(relId);
                  if (!target) return null;
                  return (
                    <button
                      key={target.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory("all");
                        setSelectedSkillId(target.id);
                      }}
                      className="border border-[#2A302A] bg-[#141714] px-2.5 py-1 font-mono-tech text-[11px] text-[#F0F2EB] transition-colors hover:border-[#B7F77A] hover:text-[#B7F77A]"
                    >
                      {target.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[#2A302A] pt-3 font-mono-tech text-[10px] leading-relaxed text-[#969D93]">
            Click any node or connected pill to traverse the stack graph.
          </div>
        </aside>
      </div>
    </div>
  );
}
