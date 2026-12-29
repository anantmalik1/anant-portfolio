"use client";

import { useRef, useState, type ReactNode } from "react";

interface TiltHudCardProps {
  children: ReactNode;
  className?: string;
  accent?: "cyan" | "violet" | "emerald";
  reducedMotion?: boolean;
  maxTilt?: number;
}

const ACCENT_GLOW: Record<"cyan" | "violet" | "emerald", string> = {
  cyan: "rgba(0, 240, 255, 0.22)",
  violet: "rgba(124, 58, 237, 0.26)",
  emerald: "rgba(16, 185, 129, 0.22)",
};

const ACCENT_BORDER: Record<"cyan" | "violet" | "emerald", string> = {
  cyan: "hover:border-[#00F0FF]/45 border-[#00F0FF]/18",
  violet: "hover:border-[#7C3AED]/55 border-[#7C3AED]/24",
  emerald: "hover:border-[#10B981]/45 border-[#10B981]/18",
};

export function TiltHudCard({
  children,
  className = "",
  accent = "cyan",
  reducedMotion = false,
  maxTilt = 6,
}: TiltHudCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateZ(4px)`
    );
    setSpotlight({
      x: px * 100,
      y: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: reducedMotion ? undefined : transform,
        transition: spotlight.active
          ? "transform 120ms ease-out, border-color 220ms ease"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease",
      }}
      className={`hud-panel relative overflow-hidden rounded-2xl border transition-colors ${ACCENT_BORDER[accent]} ${className}`}
    >
      {/* Cursor Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, ${ACCENT_GLOW[accent]}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
