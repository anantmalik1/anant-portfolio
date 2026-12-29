"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Cpu,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layers,
  Search,
  Star,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import {
  FLAGSHIP_PROJECTS,
  LAB_REPOS,
  PROFILE,
  type FlagshipProject,
  type LabRepo,
} from "@/data/portfolio";
import { TiltHudCard } from "@/components/ui/TiltHudCard";

interface ProjectsSectionProps {
  reducedMotion: boolean;
}

const LAB_CATEGORIES: Array<"All" | LabRepo["category"]> = [
  "All",
  "AI Agents & Voice",
  "RAG & NLP",
  "Computer Vision & DL",
  "ML & Data Science",
];

const ACCENT_BADGE: Record<"cyan" | "violet" | "emerald", string> = {
  cyan: "border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]",
  violet: "border-[#7C3AED]/40 bg-[#7C3AED]/12 text-violet-300",
  emerald: "border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]",
};

function ProjectTelemetryPreview({
  project,
  reducedMotion,
}: {
  project: FlagshipProject;
  reducedMotion: boolean;
}) {
  if (project.id === "docushield") {
    return (
      <div className="mb-5 rounded-xl border border-[#00F0FF]/20 bg-[#040711]/90 p-3.5 font-mono text-[11px]">
        <div className="mb-2 flex items-center justify-between text-[#00F0FF]">
          <span>HYBRID_RAG // BM25 + FAISS + RRF</span>
          <span className="text-[#10B981]">95.4% RAGAS</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-[10px]">
          <div className="rounded border border-white/10 bg-white/[0.03] px-2 py-1 text-slate-300">
            150MB PDF
          </div>
          <div className="rounded border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-2 py-1 text-cyan-200">
            MiniLM Rerank
          </div>
          <div className="rounded border border-[#7C3AED]/30 bg-[#7C3AED]/12 px-2 py-1 text-violet-200">
            JWT + RBAC
          </div>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full w-[95.4%] rounded-full bg-gradient-to-r from-[#00F0FF] via-[#7C3AED] to-[#10B981] ${
              reducedMotion ? "" : "animate-pulse"
            }`}
          />
        </div>
      </div>
    );
  }

  if (project.id === "crowdshield") {
    return (
      <div className="mb-5 rounded-xl border border-[#10B981]/22 bg-[#040A0B]/90 p-3.5 font-mono text-[11px]">
        <div className="mb-2 flex items-center justify-between text-[#10B981]">
          <span className="flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5" />
            <span>YOLOv11n_ONNX // OPTICAL_FLOW</span>
          </span>
          <span className="text-[#00F0FF]">WS_STREAM</span>
        </div>
        <div className="flex h-7 items-end gap-1.5">
          {[38, 54, 46, 72, 65, 84, 58, 49, 76, 62, 70, 52].map((height, i) => (
            <span
              key={i}
              style={{ height: `${height}%` }}
              className={`flex-1 rounded-t bg-gradient-to-t from-[#10B981]/50 to-[#00F0FF] ${
                reducedMotion ? "" : "animate-pulse"
              }`}
            />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
          <span>CPU_OPTIMIZED_INFERENCE</span>
          <span className="text-emerald-300">TELEGRAM_ALERTS: ARMED</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-5 rounded-xl border border-[#7C3AED]/28 bg-[#080614]/90 p-3.5 font-mono text-[11px]">
      <div className="mb-2 flex items-center justify-between text-violet-300">
        <span>LANGGRAPH_ORCHESTRATOR</span>
        <span className="text-[#00F0FF]">MISTRAL + TAVILY</span>
      </div>
      <div className="flex items-center justify-between gap-1 text-[10px]">
        {["Search", "Reader", "Writer", "Critic"].map((agent, idx) => (
          <div key={agent} className="flex items-center gap-1">
            <span
              className={`rounded border px-2 py-1 ${
                idx === 3
                  ? "border-[#10B981]/40 bg-[#10B981]/12 text-emerald-200"
                  : "border-[#7C3AED]/40 bg-[#7C3AED]/15 text-violet-100"
              }`}
            >
              {agent}
            </span>
            {idx < 3 && <ArrowRight className="h-2.5 w-2.5 text-slate-500" />}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
        <span>STATEFUL_AGENT_LOOP</span>
        <span className="text-violet-200">HF_SPACES // STREAMLIT</span>
      </div>
    </div>
  );
}

export function ProjectsSection({ reducedMotion }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);
  const [labFilter, setLabFilter] = useState<"All" | LabRepo["category"]>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredLabRepos = LAB_REPOS.filter((repo) => {
    const matchesCategory = labFilter === "All" || repo.category === labFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      repo.name.toLowerCase().includes(q) ||
      repo.description.toLowerCase().includes(q) ||
      repo.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <section
      id="projects"
      data-zone="PROJECT_NODES"
      className="relative z-10 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#00F0FF] uppercase">
              <Layers className="h-3.5 w-3.5" />
              <span>03 // Project Nodes &amp; System Architectures</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Flagship AI/ML Systems
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Production-oriented systems combining Hybrid RAG retrieval, edge Computer Vision,
              multi-agent orchestration, and real-time spatial telemetry.
            </p>
          </div>

          <a
            href={PROFILE.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hud-panel inline-flex items-center gap-3 self-start rounded-xl px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] lg:self-auto"
          >
            <GithubIcon className="h-4 w-4 text-[#00F0FF]" />
            <span>github.com/{PROFILE.github.handle}</span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-slate-200">
              {PROFILE.github.publicRepos} Repos
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-[#00F0FF]/12 px-2 py-0.5 text-[10px] text-[#00F0FF]">
              <Star className="h-3 w-3" />
              {PROFILE.github.stars}
            </span>
          </a>
        </motion.div>

        {/* 3 Flagship Project Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {FLAGSHIP_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltHudCard
                accent={project.accent}
                reducedMotion={reducedMotion}
                className="flex h-full flex-col p-6"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    {/* Top Metadata Row */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold ${ACCENT_BADGE[project.accent]}`}
                      >
                        {project.telemetryTag}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {project.date}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 mb-4 text-xs font-medium text-slate-400">
                      {project.subtitle}
                    </p>

                    {/* Live Animated Telemetry Preview */}
                    <ProjectTelemetryPreview
                      project={project}
                      reducedMotion={reducedMotion}
                    />

                    {/* Key Highlights */}
                    <ul className="mb-5 space-y-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {project.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    {/* Tech Stack Pills */}
                    <div className="mb-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Card Footer Actions */}
                    <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#00F0FF]/40 bg-[#00F0FF]/12 px-3.5 py-2 font-mono text-xs font-medium text-[#00F0FF] transition-all hover:bg-[#00F0FF]/22"
                      >
                        <Cpu className="h-3.5 w-3.5" />
                        <span>Architecture</span>
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-white/35 hover:text-white"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltHudCard>
            </motion.div>
          ))}
        </div>

        {/* Bonus GitHub Lab Grid */}
        <div className="mt-20">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-violet-300 uppercase">
                <FolderGit2 className="h-3.5 w-3.5" />
                <span>GitHub AI &amp; ML Lab Matrix</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Open-Source Experiments &amp; Repositories
              </h3>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter repos, RAG, CNN, NLP..."
                aria-label="Filter GitHub repositories"
                className="w-full rounded-xl border border-white/15 bg-[#080B14]/85 py-2 pr-3 pl-9 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#00F0FF]/55 focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-6 flex flex-wrap gap-2">
            {LAB_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setLabFilter(category)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-xs transition-all ${
                  labFilter === category
                    ? "border-[#7C3AED]/65 bg-[#7C3AED]/20 text-violet-100"
                    : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Compact 3D Cards Grid */}
          {filteredLabRepos.length === 0 ? (
            <div className="hud-panel rounded-2xl p-8 text-center font-mono text-xs text-slate-400">
              No repositories match &ldquo;{searchQuery}&rdquo;. Clear search to view all{" "}
              {LAB_REPOS.length} lab repositories.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredLabRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block focus:outline-none"
                >
                  <TiltHudCard
                    accent="violet"
                    reducedMotion={reducedMotion}
                    maxTilt={4}
                    className="h-full p-4"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#00F0FF]">
                            <GitBranch className="h-3 w-3" />
                            <span>{repo.language}</span>
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-[#00F0FF]" />
                        </div>
                        <h4 className="break-words font-display text-sm font-bold text-white transition-colors group-hover:text-[#00F0FF]">
                          {repo.name}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {repo.description}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
                        {repo.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltHudCard>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Expandable Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="hud-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-[#00F0FF]/35 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close architecture modal"
                className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#00F0FF]/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs text-[#00F0FF]">
                <Cpu className="h-3.5 w-3.5" />
                <span>SYSTEM_ARCHITECTURE // {selectedProject.date}</span>
              </div>

              <h3
                id="modal-project-title"
                className="pr-10 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {selectedProject.architectureSummary}
              </p>

              {/* Key Telemetry Metrics */}
              <div className="my-6 grid grid-cols-3 gap-3">
                {selectedProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <div className="font-mono text-[10px] text-slate-400 uppercase">
                      {m.label}
                    </div>
                    <div className="mt-1 font-display text-base font-bold text-[#00F0FF] sm:text-lg">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Pipeline Nodes Flow */}
              <div className="mb-6">
                <div className="mb-3 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Pipeline Execution Topology
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {selectedProject.architectureNodes.map((node, index) => (
                    <div
                      key={node.id}
                      className="relative rounded-2xl border border-white/12 bg-[#070B17]/90 p-4"
                    >
                      <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-[#00F0FF]">
                        <span>STAGE_0{index + 1}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      </div>
                      <div className="font-display text-sm font-bold text-white">
                        {node.label}
                      </div>
                      <div className="mt-1 font-mono text-[11px] leading-relaxed text-slate-300">
                        {node.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Highlights */}
              <div className="mb-6 space-y-2">
                <div className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Engineering Highlights
                </div>
                {selectedProject.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#00F0FF]/50 bg-[#00F0FF]/15 px-4 py-2 font-mono text-xs font-semibold text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/25"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>Open Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
