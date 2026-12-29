"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Cpu,
  PauseCircle,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { PROFILE, TELEMETRY_TICKER_ITEMS } from "@/data/portfolio";

interface TelemetryHUDProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  activeZone: string;
}

const NAV_ITEMS = [
  { id: "hero", code: "01", label: "Core", zone: "HERO_CORE" },
  { id: "skills", code: "02", label: "Skills", zone: "SKILLS_CONSTELLATION" },
  { id: "projects", code: "03", label: "Projects", zone: "PROJECT_NODES" },
  { id: "experience", code: "04", label: "Experience", zone: "EXPERIENCE_TIMELINE" },
  { id: "education", code: "05", label: "Education", zone: "ACADEMIC_MATRIX" },
  { id: "contact", code: "06", label: "Contact", zone: "CONTACT_TERMINAL" },
];

export function TelemetryHUD({
  reducedMotion,
  onToggleReducedMotion,
  activeZone,
}: TelemetryHUDProps) {
  const [fps, setFps] = useState(60);
  const [latencyMs, setLatencyMs] = useState(16);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Real client frame-rate & frame-time measurement
  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    let frameCount = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      frameCount++;
      const elapsed = now - lastTime;
      if (elapsed >= 1000) {
        const measuredFps = Math.min(Math.round((frameCount * 1000) / elapsed), 120);
        const avgFrameMs = Math.max(Math.round(elapsed / Math.max(frameCount, 1)), 1);
        setFps(measuredFps);
        setLatencyMs(avgFrameMs);
        frameCount = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  return (
    <>
      {/* Top Spatial Command Navigation Bar */}
      <header className="fixed top-0 right-0 left-0 z-40 px-3 pt-3 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className="hud-panel mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5"
        >
          {/* Brand Identity */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="relative flex h-2.5 w-2.5">
              {!reducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F0FF] opacity-75" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00F0FF]" />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-slate-100 transition-colors group-hover:text-[#00F0FF] sm:text-sm">
              ARM<span className="text-[#00F0FF]">://</span>SPATIAL_AI
            </span>
          </a>

          {/* Desktop Navigation Pills */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeZone === item.zone;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-all ${
                    isActive
                      ? "border border-[#00F0FF]/40 bg-[#00F0FF]/12 text-[#00F0FF]"
                      : "border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="mr-1.5 text-[10px] opacity-60">{item.code}</span>
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls: 3D Mode / Reduced Motion Toggle + GitHub */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleReducedMotion}
              aria-pressed={reducedMotion}
              title={
                reducedMotion
                  ? "Switch to Interactive 3D Mode"
                  : "Switch to Reduced Motion Mode"
              }
              className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium transition-all ${
                reducedMotion
                  ? "border-[#7C3AED]/45 bg-[#7C3AED]/15 text-violet-200 hover:bg-[#7C3AED]/25"
                  : "border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20"
              }`}
            >
              {reducedMotion ? (
                <>
                  <PauseCircle className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reduced Motion</span>
                  <span className="sm:hidden">Static</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Interactive 3D Mode</span>
                  <span className="sm:hidden">3D Live</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF] sm:flex"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>{PROFILE.github.handle}</span>
            </a>

            {/* Mobile Nav Drawer Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="hud-panel mx-auto mt-2 max-w-7xl rounded-2xl p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeZone === item.zone;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl border px-3 py-2 font-mono text-xs transition-colors ${
                      isActive
                        ? "border-[#00F0FF]/45 bg-[#00F0FF]/12 text-[#00F0FF]"
                        : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-[#00F0FF]/30"
                    }`}
                  >
                    <span className="mr-1.5 text-[10px] text-[#00F0FF]/70">{item.code}</span>
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Bottom Edge-Aligned Live Telemetry Status Bar */}
      <aside
        aria-label="Live System Telemetry"
        className="pointer-events-none fixed right-0 bottom-0 left-0 z-30 px-3 pb-2.5 sm:px-6"
      >
        <div className="hud-panel pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-xl px-3.5 py-1.5 font-mono text-[10px] text-slate-300 sm:text-[11px]">
          {/* Left System Indicators */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <span className="flex items-center gap-1.5 text-[#10B981]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
              <span>RAG_PIPELINE: ONLINE</span>
            </span>

            <span className="hidden items-center gap-1.5 text-[#00F0FF] sm:flex">
              <Cpu className="h-3 w-3" />
              <span>VECTOR_INDEX: ACTIVE</span>
            </span>

            <span className="hidden items-center gap-1.5 text-violet-300 md:flex">
              <Activity className="h-3 w-3" />
              <span>
                {reducedMotion
                  ? "RENDER: REDUCED_MOTION"
                  : `FPS: ${fps} / ${latencyMs}ms`}
              </span>
            </span>
          </div>

          {/* Center Scrolling Token Stream / Coordinate Ticker */}
          <div className="relative hidden flex-1 overflow-hidden lg:block">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#070912] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#070912] to-transparent" />
            <div
              className={`flex w-max gap-8 whitespace-nowrap text-slate-400 ${
                reducedMotion ? "" : "animate-ticker"
              }`}
            >
              {[...TELEMETRY_TICKER_ITEMS, ...TELEMETRY_TICKER_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#00F0FF]/60" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Active Zone Badge */}
          <div className="shrink-0 text-right">
            <span className="rounded border border-[#00F0FF]/25 bg-[#00F0FF]/8 px-2 py-0.5 text-[#00F0FF]">
              ZONE::{activeZone}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
