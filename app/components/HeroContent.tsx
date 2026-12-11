"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TypingAnimation } from "./TypingAnimation";

interface HeroContentProps {
  reducedMotion?: boolean;
}

export function HeroContent({ reducedMotion = false }: HeroContentProps) {
  return (
    <div className="relative z-10 flex-1 flex items-center justify-center px-6 md:px-10 pt-16 md:pt-20">
      <div className="max-w-7xl w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-7 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="space-y-6 md:space-y-8"
            >
              <span className="inline-block font-mono text-xs md:text-sm tracking-[0.3em] text-[#64748B] uppercase">
                HELLO, WORLD. WELCOME TO MY SPACE.
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight text-[#1E293B] leading-[1.05]">
                <TypingAnimation reducedMotion={reducedMotion} />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-lg md:text-xl text-[#475569] font-light leading-relaxed max-w-2xl"
              >
                Full-Stack Developer &amp; AI Engineer.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-base md:text-lg text-[#64748B] font-light leading-relaxed max-w-xl"
              >
                I&apos;m a Computer Science undergraduate passionate about building practical software, intelligent systems, and products that solve real problems.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href="/project"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#1E293B] text-white font-medium text-sm tracking-wide hover:bg-[#0F172A] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3F8]"
                >
                  EXPLORE MY WORK
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-[#CBD5E1] text-[#475569] font-medium text-sm tracking-wide hover:border-[#94A3B8] hover:bg-[#F8FAFC] hover:text-[#1E293B] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F3F8]"
                >
                  GET IN TOUCH
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-wrap items-center gap-3 text-sm text-[#94A3B8] font-mono"
              >
                <span className="text-[#CBD5E1]">FEATURED:</span>
                <span className="text-[#64748B] hover:text-[#4F46E5] transition-colors cursor-default">Sector Guard</span>
                <span className="text-[#CBD5E1]">·</span>
                <span className="text-[#64748B] hover:text-[#4F46E5] transition-colors cursor-default">FLOW</span>
                <span className="text-[#CBD5E1]">·</span>
                <span className="text-[#64748B] hover:text-[#4F46E5] transition-colors cursor-default">Silent Cartographer</span>
                <span className="text-[#CBD5E1]">·</span>
                <span className="text-[#64748B] hover:text-[#4F46E5] transition-colors cursor-default">Flagsmith Experiment Starter</span>
              </motion.div>
            </motion.div>
          </div>

          <div className="hidden lg:block lg:col-span-5 xl:col-span-6 relative">
            <div className="aspect-square max-w-md mx-auto relative">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full text-[#E2E8F0]"
                aria-hidden="true"
                style={{ filter: "drop-shadow(0 0 40px rgba(79, 70, 229, 0.15))" }}
              >
                <defs>
                  <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.1" />
                  </linearGradient>
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <circle
                  cx="200"
                  cy="200"
                  r="160"
                  fill="none"
                  stroke="url(#accentGradient)"
                  strokeWidth="1.5"
                  strokeDasharray="8 12"
                  className="orbit-ring"
                  style={{ filter: "url(#glow)" }}
                />

                <circle
                  cx="200"
                  cy="200"
                  r="110"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="0.5"
                  strokeDasharray="4 8"
                  opacity="0.3"
                  className="orbit-ring"
                />

                <circle
                  cx="200"
                  cy="200"
                  r="60"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="0.5"
                  strokeDasharray="4 8"
                  opacity="0.2"
                  className="orbit-ring"
                />

                <g className="orbiting-node" style={{ transformOrigin: "200px 200px" }}>
                  <circle
                    cx="200"
                    cy="40"
                    r="10"
                    fill="#4F46E5"
                    filter="url(#glow)"
                  />
                  <circle
                    cx="200"
                    cy="40"
                    r="18"
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                </g>

                <g className="orbiting-node" style={{ transformOrigin: "200px 200px" }}>
                  <circle
                    cx="340"
                    cy="200"
                    r="8"
                    fill="#7C3AED"
                    filter="url(#glow)"
                  />
                  <circle
                    cx="340"
                    cy="200"
                    r="16"
                    fill="none"
                    stroke="#7C3AED"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                </g>

                <g className="orbiting-node" style={{ transformOrigin: "200px 200px" }}>
                  <circle
                    cx="200"
                    cy="360"
                    r="7"
                    fill="#06B6D4"
                    filter="url(#glow)"
                  />
                  <circle
                    cx="200"
                    cy="360"
                    r="14"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                </g>

                <g className="orbiting-node" style={{ transformOrigin: "200px 200px" }}>
                  <circle
                    cx="60"
                    cy="200"
                    r="6"
                    fill="#10B981"
                    filter="url(#glow)"
                  />
                  <circle
                    cx="60"
                    cy="200"
                    r="12"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                </g>

                <circle
                  cx="200"
                  cy="200"
                  r="28"
                  fill="#F1F3F8"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="20"
                  fill="#4F46E5"
                  opacity="0.15"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="12"
                  fill="#4F46E5"
                />
              </svg>

              <style jsx>{`
                .orbit-ring {
                  animation: rotate 20s linear infinite;
                }
                .orbiting-node {
                  animation: rotate 20s linear infinite;
                }
                .orbiting-node:nth-child(5) {
                  animation-duration: 25s;
                  animation-direction: reverse;
                }
                .orbiting-node:nth-child(6) {
                  animation-duration: 30s;
                }
                .orbiting-node:nth-child(7) {
                  animation-duration: 35s;
                  animation-direction: reverse;
                }
                .orbiting-node:nth-child(8) {
                  animation-duration: 40s;
                }
                @keyframes rotate {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
                @media (prefers-reduced-motion: reduce) {
                  .orbit-ring, .orbiting-node {
                    animation: none !important;
                  }
                }
              `}</style>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}