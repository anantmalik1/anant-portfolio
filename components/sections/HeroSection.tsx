"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/portfolio";

interface HeroSectionProps {
  reducedMotion: boolean;
  profileImage: string | null;
  resumeUrl: string;
}

export function HeroSection({
  reducedMotion,
  profileImage,
  resumeUrl,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState<string>(PROFILE.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter / morph cycle across Anant's 4 core roles
  useEffect(() => {
    if (reducedMotion) {
      const interval = setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      }, 3200);
      return () => clearInterval(interval);
    }

    const currentRole = PROFILE.roles[roleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && typedText === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      }, 220);
    } else {
      const nextText = isDeleting
        ? currentRole.slice(0, Math.max(typedText.length - 1, 0))
        : currentRole.slice(0, typedText.length + 1);
      timeoutId = setTimeout(
        () => setTypedText(nextText),
        isDeleting ? 34 : 62
      );
    }

    return () => clearTimeout(timeoutId);
  }, [isDeleting, reducedMotion, roleIndex, typedText]);

  return (
    <section
      id="hero"
      data-zone="HERO_CORE"
      className="relative z-10 flex min-h-screen items-center px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Command Entry Column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-7"
        >
          {/* Soft obsidian backdrop behind hero copy for effortless contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 -z-10 rounded-3xl"
            style={{
              background:
                "radial-gradient(ellipse 85% 80% at 40% 45%, rgba(5,6,10,0.82) 0%, rgba(5,6,10,0.45) 55%, rgba(5,6,10,0) 100%)",
            }}
          />
          {/* Live Status & Location Row */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#10B981] shadow-[0_0_24px_rgba(16,185,129,0.16)]">
              <span className="relative flex h-2 w-2">
                {!reducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>{PROFILE.status}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#00F0FF]" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Holographic Greeting Label */}
          <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/8 px-3 py-1 font-mono text-xs tracking-wider text-[#00F0FF]">
            <Terminal className="h-3.5 w-3.5" />
            <span>HOLOGRAPHIC_COMMAND_ENTRY // WELCOME_TO_NEURAL_SPACE</span>
          </div>

          {/* Kinetic Display Name with Hover Chromatic Shimmer */}
          <h1 className="hero-name-glitch group mb-4 cursor-default font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="hero-name-shimmer inline-block uppercase">
              {PROFILE.name}
            </span>
          </h1>

          {/* Role Morph / Typewriter Subtitle */}
          <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-lg font-medium text-slate-200 sm:text-2xl">
            <span className="text-[#7C3AED]">&gt;_</span>
            <span className="bg-gradient-to-r from-[#00F0FF] via-cyan-200 to-[#7C3AED] bg-clip-text text-transparent">
              {reducedMotion ? PROFILE.roles[roleIndex] : typedText}
            </span>
            <span
              aria-hidden="true"
              className={`inline-block h-6 w-0.5 bg-[#00F0FF] ${
                reducedMotion ? "opacity-60" : "animate-pulse"
              }`}
            />
          </div>

          {/* Professional Summary in Glassmorphic HUD Panel */}
          <div className="hud-panel relative mb-8 rounded-2xl p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="absolute top-5 bottom-5 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#00F0FF] via-[#7C3AED] to-[#10B981]"
            />
            <p className="pl-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {PROFILE.summary}
            </p>
          </div>

          {/* Floating 3D-Tilted CTAs & Quick Links */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 rounded-xl border border-[#00F0FF]/55 bg-gradient-to-r from-[#00F0FF]/22 via-[#00F0FF]/12 to-[#7C3AED]/20 px-5 py-3 font-mono text-xs font-semibold tracking-wide text-white shadow-[0_12px_30px_rgba(0,240,255,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00F0FF] hover:shadow-[0_16px_38px_rgba(0,240,255,0.32)] sm:text-sm"
            >
              <Sparkles className="h-4 w-4 text-[#00F0FF] transition-transform duration-300 group-hover:rotate-12" />
              <span>Explore 3D Projects</span>
              <ArrowDownRight className="h-4 w-4 text-[#00F0FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={resumeUrl}
              download="Anant_Raj_Malik_Resume.pdf"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-[#7C3AED]/50 bg-[#7C3AED]/14 px-5 py-3 font-mono text-xs font-semibold tracking-wide text-violet-100 shadow-[0_10px_28px_rgba(124,58,237,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED] hover:bg-[#7C3AED]/24 sm:text-sm"
            >
              <Download className="h-4 w-4 text-violet-300 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>

            <div className="flex items-center gap-2.5 sm:ml-1">
              <a
                href={PROFILE.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anant Raj Malik GitHub Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-[#00F0FF]/55 hover:bg-[#00F0FF]/12 hover:text-[#00F0FF]"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={PROFILE.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anant Raj Malik LinkedIn Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-[#00F0FF]/55 hover:bg-[#00F0FF]/12 hover:text-[#00F0FF]"
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Anant Raj Malik"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/55 hover:bg-[#10B981]/12 hover:text-[#10B981]"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Real Telemetry Metric Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: "GitHub Repos",
                value: `${PROFILE.github.publicRepos} Public`,
                accent: "text-[#00F0FF]",
              },
              {
                label: "GitHub Stars",
                value: `${PROFILE.github.stars} Stars`,
                accent: "text-violet-300",
              },
              {
                label: "DocuShield RAGAS",
                value: "~95.4%",
                accent: "text-[#10B981]",
              },
              {
                label: "B.Tech CSE",
                value: "2023 – 2027",
                accent: "text-slate-100",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="hud-panel rounded-xl px-3.5 py-2.5"
              >
                <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  {stat.label}
                </div>
                <div className={`mt-0.5 font-display text-base font-bold ${stat.accent}`}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Holographic Orbital Identity Ring Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="hud-panel relative mx-auto max-w-md rounded-3xl p-6 sm:p-8">
            {/* Corner HUD Brackets */}
            <div className="mb-5 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span className="text-[#00F0FF]">ID://ANANT_RAJ_MALIK</span>
              <span className="rounded border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 text-[10px] text-[#10B981]">
                VERIFIED_NODE
              </span>
            </div>

            {/* Holographic Ring Portrait / Biometric Core */}
            <div className="relative mx-auto my-4 flex h-60 w-60 items-center justify-center sm:h-68 sm:w-68">
              {/* Outer Rotating Orbital Ring */}
              <div
                className={`absolute inset-0 rounded-full border border-dashed border-cyan-400/25 ${
                  reducedMotion ? "" : "animate-orbit-slow"
                }`}
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400/80 shadow-[0_0_8px_rgba(0,240,255,0.65)]" />
                <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-violet-400/75 shadow-[0_0_6px_rgba(124,58,237,0.6)]" />
              </div>

              {/* Inner Counter-Rotating Orbital Ring */}
              <div
                className={`absolute inset-3.5 rounded-full border border-violet-500/25 ${
                  reducedMotion ? "" : "animate-orbit-reverse"
                }`}
              >
                <span className="absolute top-1/2 -right-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-emerald-400/75 shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
              </div>

              {/* Very Soft Outer Ambient Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-7 rounded-full opacity-25 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,240,255,0.34) 0%, rgba(124,58,237,0.22) 60%, transparent 100%)",
                }}
              />

              {/* Circular Portrait Frame */}
              <div className="group relative z-10 flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border border-cyan-400/50 bg-[#080B14] shadow-[0_0_28px_rgba(0,240,255,0.16)] transition-shadow duration-300 hover:shadow-[0_0_36px_rgba(0,240,255,0.26)] sm:h-52 sm:w-52">
                {profileImage ? (
                  <Image
                    src={profileImage}
                    alt="Anant Raj Malik"
                    fill
                    sizes="(max-width: 640px) 192px, 208px"
                    priority
                    className="object-cover object-top transition-all duration-300 ease-out group-hover:scale-[1.03] group-hover:brightness-105"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1124] via-[#070912] to-[#130D26] p-4 text-center transition-all duration-300 ease-out group-hover:scale-[1.03] group-hover:brightness-105">
                    <svg
                      viewBox="0 0 120 120"
                      className="mb-1 h-20 w-20 text-[#00F0FF]/85"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r="48"
                        stroke="currentColor"
                        strokeOpacity="0.2"
                        strokeWidth="1"
                      />
                      <polygon
                        points="60,16 98,38 98,82 60,104 22,82 22,38"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeOpacity="0.55"
                      />
                      <polygon
                        points="60,28 86,43 86,77 60,92 34,77 34,43"
                        stroke="#7C3AED"
                        strokeWidth="1.25"
                        strokeOpacity="0.65"
                      />
                      <circle cx="60" cy="60" r="7" fill="#00F0FF" fillOpacity="0.75" />
                      <circle cx="60" cy="16" r="2.5" fill="#10B981" />
                      <circle cx="98" cy="82" r="2.5" fill="#00F0FF" />
                      <circle cx="22" cy="82" r="2.5" fill="#7C3AED" />
                    </svg>
                    <span className="font-display text-lg font-bold tracking-[0.22em] text-white">
                      A.R.M
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-[#00F0FF]">
                      NEURAL_CORE
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Identity Telemetry Breakdown */}
            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">PRIMARY_ROLE</span>
                <span className="text-slate-100">{PROFILE.headline}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">CORE_STACK</span>
                <span className="text-[#00F0FF]">Python · PyTorch · RAG · CV</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">GITHUB_HANDLE</span>
                <a
                  href={PROFILE.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-300 underline-offset-4 hover:underline"
                >
                  @{PROFILE.github.handle}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
