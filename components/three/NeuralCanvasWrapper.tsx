"use client";

import { Component, type ReactNode } from "react";
import dynamic from "next/dynamic";

const NeuralSceneCanvas = dynamic(() => import("./NeuralSceneCanvas"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#05060A]"
    >
      <div className="spatial-grid-bg absolute inset-0 opacity-45" />
    </div>
  ),
});

interface WebGLBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  WebGLBoundaryState
> {
  state: WebGLBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticObsidianBackdrop() {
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

interface NeuralCanvasWrapperProps {
  reducedMotion: boolean;
}

export function NeuralCanvasWrapper({ reducedMotion }: NeuralCanvasWrapperProps) {
  return (
    <WebGLErrorBoundary fallback={<StaticObsidianBackdrop />}>
      <NeuralSceneCanvas reducedMotion={reducedMotion} />
    </WebGLErrorBoundary>
  );
}
