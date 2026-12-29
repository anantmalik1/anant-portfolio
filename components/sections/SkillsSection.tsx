"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Cpu,
  Eye,
  Layers,
  Server,
} from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";
import { TiltHudCard } from "@/components/ui/TiltHudCard";

interface SkillsSectionProps {
  reducedMotion: boolean;
}

const GROUP_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  "genai-rag": Brain,
  "ml-cv": Eye,
  "backend-security": Server,
  "frontend-devops": Layers,
};

const ACCENT_PILL_STYLES: Record<SkillGroup["accent"], string> = {
  cyan: "border-[#00F0FF]/25 bg-[#00F0FF]/8 text-cyan-100 hover:border-[#00F0FF]/70 hover:bg-[#00F0FF]/18 hover:text-white",
  violet:
    "border-[#7C3AED]/30 bg-[#7C3AED]/10 text-violet-100 hover:border-[#7C3AED]/75 hover:bg-[#7C3AED]/22 hover:text-white",
  emerald:
    "border-[#10B981]/25 bg-[#10B981]/8 text-emerald-100 hover:border-[#10B981]/70 hover:bg-[#10B981]/18 hover:text-white",
};

const ACCENT_TEXT: Record<SkillGroup["accent"], string> = {
  cyan: "text-[#00F0FF]",
  violet: "text-violet-300",
  emerald: "text-[#10B981]",
};

export function SkillsSection({ reducedMotion }: SkillsSectionProps) {
  const [selectedCluster, setSelectedCluster] = useState<string>("all");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const visibleGroups =
    selectedCluster === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedCluster);

  const totalSkills = SKILL_GROUPS.reduce((acc, g) => acc + g.skills.length, 0);

  return (
    <section
      id="skills"
      data-zone="SKILLS_CONSTELLATION"
      className="relative z-10 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#00F0FF] uppercase">
              <Cpu className="h-3.5 w-3.5" />
              <span>02 // Skills Constellation Matrix</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technical Architecture &amp; Stack
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Full-spectrum AI/ML engineering capabilities spanning Hybrid RAG retrieval,
              edge-optimized Computer Vision, zero-trust FastAPI services, and 3D web telemetry.
            </p>
          </div>

          {/* Live Orbital Focus Telemetry Pill */}
          <div className="hud-panel inline-flex items-center gap-3 self-start rounded-xl px-4 py-2.5 font-mono text-xs lg:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
            <span className="text-slate-400">ACTIVE_NODE:</span>
            <span className="text-[#00F0FF]">
              {hoveredSkill ?? `${totalSkills} VERIFIED CAPABILITIES`}
            </span>
          </div>
        </motion.div>

        {/* Orbital Cluster Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skill clusters"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCluster === "all"}
            onClick={() => setSelectedCluster("all")}
            className={`cursor-pointer rounded-xl border px-3.5 py-2 font-mono text-xs transition-all ${
              selectedCluster === "all"
                ? "border-[#00F0FF]/60 bg-[#00F0FF]/15 text-[#00F0FF]"
                : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            ALL_CLUSTERS ({SKILL_GROUPS.length})
          </button>
          {SKILL_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedCluster === group.id}
              onClick={() => setSelectedCluster(group.id)}
              className={`cursor-pointer rounded-xl border px-3.5 py-2 font-mono text-xs transition-all ${
                selectedCluster === group.id
                  ? "border-[#00F0FF]/60 bg-[#00F0FF]/15 text-[#00F0FF]"
                  : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {group.title} ({group.skills.length})
            </button>
          ))}
        </div>

        {/* Interactive 3D Bento Matrix */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {visibleGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Cpu;
            // Bento layout span when showing all 5 groups:
            // Languages (2 cols) + GenAI & RAG (4 cols) on row 1, then 3 cards (2 cols each) or balanced 2+2+2
            const bentoSpan =
              selectedCluster !== "all"
                ? "md:col-span-2 lg:col-span-6"
                : idx === 0
                  ? "lg:col-span-2"
                  : idx === 1
                    ? "lg:col-span-4"
                    : "lg:col-span-2";

            return (
              <motion.div
                key={group.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={bentoSpan}
              >
                <TiltHudCard
                  accent={group.accent}
                  reducedMotion={reducedMotion}
                  className="h-full p-6"
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <div
                        className={`font-mono text-[11px] tracking-wider ${ACCENT_TEXT[group.accent]}`}
                      >
                        {group.code}
                      </div>
                      <h3 className="mt-1 font-display text-xl font-bold text-white">
                        {group.title}
                      </h3>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]">
                      <Icon className={`h-5 w-5 ${ACCENT_TEXT[group.accent]}`} />
                    </div>
                  </div>

                  <p className="mb-5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {group.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className={`cursor-default rounded-lg border px-2.5 py-1 font-mono text-xs transition-all duration-200 ${ACCENT_PILL_STYLES[group.accent]}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </TiltHudCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
