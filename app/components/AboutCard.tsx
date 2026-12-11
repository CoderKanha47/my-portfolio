"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface AboutSection {
  id: string;
  title: string;
  index: string;
  description: string;
  content: React.ReactNode;
}

interface AboutCardProps {
  section: AboutSection;
  isExpanded: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onToggle: () => void;
  reducedMotion?: boolean;
}

const cardVisuals: Record<string, React.ReactNode> = {
  general: (
    <div className="absolute top-6 right-6 w-24 h-24 md:w-28 md:h-28 opacity-30">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="42" stroke="#4F46E5" strokeWidth="1.5" strokeDasharray="8 12" opacity="0.5" />
        <circle cx="50" cy="50" r="28" stroke="#4F46E5" strokeWidth="1" opacity="0.3" />
        <circle cx="50" cy="50" r="14" fill="#4F46E5" opacity="0.6" />
        <circle cx="50" cy="50" r="6" fill="#F1F3F8" />
      </svg>
    </div>
  ),
  education: (
    <div className="absolute top-6 right-6 w-24 h-24 md:w-28 md:h-28 opacity-30">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" stroke="#4F46E5" strokeWidth="1.5" opacity="0.5" />
        <path d="M50 10 L50 90" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <path d="M10 30 L90 30" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <path d="M10 70 L90 70" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <circle cx="50" cy="50" r="12" fill="#4F46E5" opacity="0.2" />
      </svg>
    </div>
  ),
  futureHorizon: (
    <div className="absolute top-6 right-6 w-24 h-24 md:w-28 md:h-28 opacity-30">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#4F46E5" strokeWidth="1.5" opacity="0.5">
          <path d="M30 70 Q50 30 70 70" fill="none" />
          <path d="M35 75 Q50 40 65 75" fill="none" opacity="0.6" strokeWidth="1" />
          <path d="M40 80 Q50 50 60 80" fill="none" opacity="0.4" strokeWidth="0.5" />
        </g>
        <circle cx="50" cy="70" r="4" fill="#4F46E5" />
        <circle cx="35" cy="82" r="3" fill="#4F46E5" opacity="0.6" />
        <circle cx="65" cy="82" r="3" fill="#4F46E5" opacity="0.6" />
        <circle cx="50" cy="92" r="2" fill="#4F46E5" opacity="0.4" />
      </svg>
    </div>
  ),
  experience: (
    <div className="absolute top-6 right-6 w-24 h-24 md:w-28 md:h-28 opacity-30">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="25" width="60" height="55" rx="4" stroke="#4F46E5" strokeWidth="1.5" opacity="0.5" />
        <path d="M20 45 L80 45" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <path d="M20 60 L80 60" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <circle cx="50" cy="52" r="14" fill="#4F46E5" opacity="0.15" />
        <path d="M44 50 L50 56 L56 44" stroke="#4F46E5" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      </svg>
    </div>
  ),
  credentials_vault: (
    <div className="absolute top-6 right-6 w-24 h-24 md:w-28 md:h-28 opacity-30">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 20 L70 20 L70 80 L30 80 Z" stroke="#4F46E5" strokeWidth="1.5" opacity="0.5" />
        <path d="M30 40 L70 40" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <path d="M30 60 L70 60" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <rect x="42" y="28" width="16" height="12" rx="2" fill="#4F46E5" opacity="0.2" />
        <path d="M46 52 L54 52 M46 58 L50 58" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      </svg>
    </div>
  ),
};

export function AboutCard({
  section,
  isExpanded,
  isHovered,
  onHover,
  onLeave,
  onToggle,
  reducedMotion = false,
}: AboutCardProps) {
  const visualElement = cardVisuals[section.id] || null;

  return (
    <motion.div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      animate={{
        scale: isExpanded ? 1.01 : isHovered ? 1.015 : 1,
        y: isHovered ? -6 : 0,
      }}
      transition={{
        duration: reducedMotion ? 0.01 : 0.25,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative group flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${
        isExpanded
          ? "border-[#4F46E5]/30 shadow-[0_0_60px_rgba(79,70,229,0.15)] md:col-span-3"
          : "border-[#E2E8F0] hover:border-[#CBD5E1] hover:shadow-[0_25px_50px_rgba(0,0,0,0.1),0_0_30px_rgba(79,70,229,0.08)] bg-white/90 backdrop-blur-xl min-h-[180px] md:min-h-[200px]"
      }`}
    >
      {/* Subtle radial glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Visual element - top right */}
      {visualElement && (
        <div className="pointer-events-none transition-opacity duration-300 group-hover:opacity-50">
          {visualElement}
        </div>
      )}

      {/* CARD CONTENT */}
      <div className="flex flex-col h-full w-full">
        {/* Header button - always visible */}
        <button
          onClick={onToggle}
          className={`relative flex flex-col w-full p-5 md:p-6 bg-transparent border-none outline-none cursor-pointer z-10 ${!isExpanded ? "flex-1" : ""}`}
        >
          <div className="flex flex-col flex-1">
            {/* Header row: index + title */}
            <div className="flex flex-col gap-2.5 mb-3 md:mb-4">
              <span className="font-mono text-[11px] md:text-[12px] text-[#94A3B8] tracking-widest font-light">
                {section.index}
              </span>
              <h3 className="text-lg md:text-xl font-light tracking-tight text-[#1E293B] group-hover:text-[#4F46E5] transition-colors duration-200">
                {section.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm md:text-base text-[#64748B] font-light leading-relaxed mb-4 md:mb-6 max-w-xs">
              {section.description}
            </p>

            {/* Arrow indicator - bottom right */}
            <div className="mt-auto flex items-center justify-end">
              <ArrowUpRight
                size={18}
                className="text-[#94A3B8] group-hover:text-[#4F46E5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200"
              />
            </div>
          </div>

          {/* Chevron indicator - bottom left */}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-5 bottom-5 text-[#94A3B8] group-hover:text-[#4F46E5] transition-colors duration-150 text-lg"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </motion.div>
        </button>

        {/* EXPANDED CONTENT - Inline accordion */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                duration: reducedMotion ? 0.01 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden"
            >
              <div className="border-t border-[#E2E8F0] px-5 md:px-6 pb-5 md:pb-6 pt-3 md:pt-4 bg-gradient-to-b from-transparent to-[#F8FAFC]">
                {section.content}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}