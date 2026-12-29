"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Sparkles, Trophy } from "lucide-react";
import { ACHIEVEMENTS, EDUCATION } from "@/data/portfolio";
import { TiltHudCard } from "@/components/ui/TiltHudCard";

interface EducationSectionProps {
  reducedMotion: boolean;
}

export function EducationSection({ reducedMotion }: EducationSectionProps) {
  return (
    <section
      id="education"
      data-zone="ACADEMIC_MATRIX"
      className="relative z-10 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#00F0FF] uppercase">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>05 // Academic Matrix &amp; Milestones</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Education &amp; Achievements
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary Education Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <TiltHudCard
              accent="cyan"
              reducedMotion={reducedMotion}
              className="h-full p-7"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-3 py-1 font-mono text-xs text-[#00F0FF]">
                      <GraduationCap className="h-4 w-4" />
                      DEGREE_NODE
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {EDUCATION.period}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white">
                    {EDUCATION.institution}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {EDUCATION.degree}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                    <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Current CGPA
                    </div>
                    <div className="mt-1 font-display text-xl font-bold text-[#10B981]">
                      {EDUCATION.cgpa}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                    <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Focus Track
                    </div>
                    <div className="mt-1 font-display text-xl font-bold text-[#00F0FF]">
                      AI / ML &amp; CSE
                    </div>
                  </div>
                </div>
              </div>
            </TiltHudCard>
          </motion.div>

          {/* Achievements Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08 * (idx + 1) }}
              >
                <TiltHudCard
                  accent={ach.accent}
                  reducedMotion={reducedMotion}
                  className="h-full p-6"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]">
                          {idx === 0 ? (
                            <Trophy className="h-5 w-5 text-[#00F0FF]" />
                          ) : (
                            <Sparkles className="h-5 w-5 text-violet-300" />
                          )}
                        </div>
                        <span className="font-mono text-xs text-slate-400">
                          {ach.date}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white">
                        {ach.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#00F0FF]">
                        {ach.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-200">
                        {ach.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-xs text-[#10B981]">
                      <Award className="h-4 w-4" />
                      <span>{ach.metric}</span>
                    </div>
                  </div>
                </TiltHudCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
