"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { NeuralCanvasWrapper } from "@/components/three/NeuralCanvasWrapper";
import { TelemetryHUD } from "@/components/sections/TelemetryHUD";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";

interface PortfolioClientShellProps {
  profileImage: string | null;
  resumeUrl: string;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSystemReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function PortfolioClientShell({
  profileImage,
  resumeUrl,
}: PortfolioClientShellProps) {
  const systemReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getSystemReducedMotion,
    () => false
  );
  const [manualOverride, setManualOverride] = useState<boolean | null>(null);
  const reducedMotion = manualOverride ?? systemReducedMotion;
  const [activeZone, setActiveZone] = useState("HERO_CORE");

  // Sync reduced-motion class on body for CSS keyframes
  useEffect(() => {
    document.body.classList.toggle("reduced-motion", reducedMotion);
  }, [reducedMotion]);

  // Track active scroll zone for HUD & nav highlights
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-zone]")
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the visible section with the largest intersection ratio
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const zone = visible[0].target.getAttribute("data-zone");
          if (zone) setActiveZone(zone);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#05060A] text-slate-50">
      {/* Persistent Live 3D Neural Network & Vector Space */}
      <NeuralCanvasWrapper reducedMotion={reducedMotion} />

      {/* Live Spatial Command & Telemetry Overlays */}
      <TelemetryHUD
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setManualOverride(!reducedMotion)}
        activeZone={activeZone}
      />

      {/* Main Content Layers */}
      <main className="relative z-10">
        <HeroSection
          reducedMotion={reducedMotion}
          profileImage={profileImage}
          resumeUrl={resumeUrl}
        />
        <SkillsSection reducedMotion={reducedMotion} />
        <ProjectsSection reducedMotion={reducedMotion} />
        <ExperienceSection reducedMotion={reducedMotion} />
        <EducationSection reducedMotion={reducedMotion} />
        <ContactSection reducedMotion={reducedMotion} />
      </main>
    </div>
  );
}
