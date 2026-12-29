"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { NeuralNetworkField } from "./NeuralNetworkField";

interface NeuralSceneCanvasProps {
  reducedMotion: boolean;
}

export default function NeuralSceneCanvas({ reducedMotion }: NeuralSceneCanvasProps) {
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -(event.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#05060A] via-[#070910] to-[#090B12]"
      >
        <div className="spatial-grid-bg absolute inset-0 opacity-30" />
        <div
          className="absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full opacity-12 blur-[140px]"
          style={{ background: "radial-gradient(circle, #00F0FF 0%, transparent 70%)" }}
        />
        <div
          className="absolute right-1/5 bottom-0 h-[440px] w-[440px] rounded-full opacity-12 blur-[140px]"
          style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)" }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#05060A] via-[#070910] to-[#090B12]"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.25, 14.5], fov: 48, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#05060A"]} />
        <fog attach="fog" args={["#05060A", 12, 30]} />
        <NeuralNetworkField
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
        />
      </Canvas>
      {/* Left-weighted radial vignette & atmospheric obsidian depth for crisp foreground legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 76% at 26% 44%, rgba(5,6,10,0.82) 0%, rgba(7,9,16,0.46) 54%, rgba(5,6,10,0.9) 100%)",
        }}
      />
    </div>
  );
}
