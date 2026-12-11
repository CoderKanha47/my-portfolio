"use client";

import { useState, useCallback, useLayoutEffect } from "react";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { ResumeDocument } from "../components/ResumeDocument";

export default function ResumePage() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  const handleReducedMotionChange = useCallback((e: MediaQueryListEvent) => {
    setReducedMotion(e.matches);
  }, []);

  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleReducedMotionChange);
    return () => mediaQuery.removeEventListener("change", handleReducedMotionChange);
  }, [handleReducedMotionChange]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#F1F3F8] flex items-center justify-center">
        <div className="text-center px-6">
          <span className="font-mono text-xs tracking-[0.3em] text-[#94A3B8] uppercase block mb-4">
            Loading...
          </span>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-[#1E293B]">
            DOCUMENT SERIES / 001
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#F1F3F8] text-[#1E293B] antialiased overflow-x-hidden">
      <ParticleCanvas
        accentColor="#4F46E5"
        particleColor="#1E293B"
        spacing={48}
        interactionRadius={140}
        maxParticles={1200}
        reducedMotion={reducedMotion}
      />

      <main className="relative min-h-screen flex flex-col py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8">
        <div className="w-full max-w-[1100px] mx-auto flex-1">
          <ResumeDocument reducedMotion={reducedMotion} />
        </div>
      </main>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
        ::selection {
          background-color: #4F46E5;
          color: white;
        }
        :focus-visible {
          outline: 2px solid #4F46E5;
          outline-offset: 2px;
        }
        body {
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
        }
      `}</style>
    </div>
  );
}