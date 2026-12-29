"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Calendar, MapPin, Zap } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { TiltHudCard } from "@/components/ui/TiltHudCard";

interface ExperienceSectionProps {
  reducedMotion: boolean;
}

const ACCENT_NODE: Record<"cyan" | "violet" | "emerald", string> = {
  cyan: "bg-[#00F0FF] shadow-[0_0_14px_#00F0FF]",
  violet: "bg-[#7C3AED] shadow-[0_0_14px_#7C3AED]",
  emerald: "bg-[#10B981] shadow-[0_0_14px_#10B981]",
};

const ACCENT_TEXT: Record<"cyan" | "violet" | "emerald", string> = {
  cyan: "text-[#00F0FF] border-[#00F0FF]/35 bg-[#00F0FF]/10",
  violet: "text-violet-300 border-[#7C3AED]/40 bg-[#7C3AED]/12",
  emerald: "text-[#10B981] border-[#10B981]/35 bg-[#10B981]/10",
};

export function ExperienceSection({ reducedMotion }: ExperienceSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      data-zone="EXPERIENCE_TIMELINE"
      className="relative z-10 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#00F0FF] uppercase">
            <Briefcase className="h-3.5 w-3.5" />
            <span>04 // Experience &amp; Leadership Timeline</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Engineering &amp; Leadership Trajectory
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Applied Python engineering, measurable algorithmic speedups, automated testing
            pipelines, and technical community leadership.
          </p>
        </motion.div>

        {/* Scroll-Linked Vertical Glowing Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12">
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-0.5 bg-white/10 sm:left-4"
          />

          {/* Scroll-Linked Glowing Progress Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reducedMotion ? 1 : beamScaleY }}
            className="absolute top-2 bottom-2 left-3 w-0.5 origin-top bg-gradient-to-b from-[#00F0FF] via-[#7C3AED] to-[#10B981] shadow-[0_0_16px_rgba(0,240,255,0.65)] sm:left-4"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 18,
                  delay: idx * 0.08,
                }}
                className="relative"
              >
                {/* Timeline Anchor Node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-7 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-[#05060A] sm:-left-[37px] ${ACCENT_NODE[exp.accent]}`}
                />

                <TiltHudCard
                  accent={exp.accent}
                  reducedMotion={reducedMotion}
                  maxTilt={4}
                  className="p-6"
                >
                  <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <span className="font-mono text-xs text-slate-400">
                          @ {exp.organization}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#00F0FF]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#7C3AED]" />
                          {exp.location} · {exp.type}
                        </span>
                      </div>
                    </div>

                    {exp.impactMetric && (
                      <div
                        className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border px-3 py-1.5 font-mono text-xs font-medium ${ACCENT_TEXT[exp.accent]}`}
                      >
                        <Zap className="h-3.5 w-3.5" />
                        <span>{exp.impactMetric}</span>
                      </div>
                    )}
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-200">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TiltHudCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
