"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";

const GithubIcon = ({ className = "", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

interface Project {
  id: string;
  title: string;
  tagline: string;
  status: "PRODUCTION" | "ACTIVE" | "ARCHIVED";
  tech: string[];
  description: string;
  features: string[];
  videoUrl?: string;
  links: { label: string; url: string }[];
  architecture?: string;
  technicalDecisions?: string[];
}

interface ProjectCardProps {
  project: Project;
  index: number;
  isExpanded: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onToggle: () => void;
  reducedMotion?: boolean;
}

const projectVisuals: Record<string, React.ReactNode> = {
  flow: (
    <div className="absolute top-6 right-6 w-24 h-24 md:w-28 md:h-28 opacity-30 pointer-events-none">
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
  "silent-cartographer": (
    <div className="absolute top-6 right-6 w-24 h-24 md:w-28 md:h-28 opacity-30 pointer-events-none">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" stroke="#4F46E5" strokeWidth="1.5" opacity="0.5" />
        <path d="M50 10 L50 90" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <path d="M10 30 L90 30" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <path d="M10 70 L90 70" stroke="#4F46E5" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <circle cx="50" cy="50" r="12" fill="#4F46E5" opacity="0.2" />
      </svg>
    </div>
  ),
};

const statusColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  PRODUCTION: { bg: "bg-[#10B981]/10", border: "border-[#10B981]/20", text: "text-[#10B981]", dot: "bg-[#10B981]" },
  ACTIVE: { bg: "bg-[#4F46E5]/10", border: "border-[#4F46E5]/20", text: "text-[#4F46E5]", dot: "bg-[#4F46E5]" },
  ARCHIVED: { bg: "bg-[#94A3B8]/10", border: "border-[#94A3B8]/20", text: "text-[#94A3B8]", dot: "bg-[#94A3B8]" },
};

export function ProjectCard({
  project,
  index,
  isExpanded,
  isHovered,
  onHover,
  onLeave,
  onToggle,
  reducedMotion = false,
}: ProjectCardProps) {
  const visualElement = projectVisuals[project.id] || null;
  const statusStyle = statusColors[project.status] || statusColors.ACTIVE;

  return (
    <motion.div
      onClick={onToggle}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      animate={{
        scale: isExpanded ? 1.01 : isHovered ? 1.015 : 1,
        y: isHovered ? -4 : 0,
      }}
      transition={{ duration: reducedMotion ? 0.01 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`relative group flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${
        isExpanded
          ? "border-[#4F46E5]/30 shadow-[0_0_60px_rgba(79,70,229,0.15)]"
          : "border-[#E2E8F0] hover:border-[#CBD5E1] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08),0_0_20px_rgba(79,70,229,0.06)] bg-white/90 backdrop-blur-xl min-h-[200px] md:min-h-[220px]"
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

      <div className="flex flex-col h-full w-full p-5 md:p-6">
        {/* Header */}
        <div className="flex flex-col gap-2.5 mb-3 md:mb-4">
          <span className="font-mono text-[11px] md:text-[12px] text-[#94A3B8] tracking-widest font-light">
            {String(index + 2).padStart(2, "0")}
          </span>
          <h3 className="text-lg md:text-xl font-light tracking-tight text-[#1E293B] group-hover:text-[#4F46E5] transition-colors duration-200">
            {project.title}
          </h3>
        </div>

        {/* Tagline */}
        <p className="text-sm md:text-base text-[#64748B] font-light leading-relaxed mb-4 md:mb-6 max-w-xs">
          {project.tagline}
        </p>

        {/* Status & Tech */}
        <div className="flex flex-wrap items-center gap-2.5 mb-4 md:mb-6">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${statusStyle.bg} ${statusStyle.border} ${statusStyle.text} font-mono text-[9px] tracking-widest font-medium`}>
            <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot} ${project.status === "ACTIVE" ? "animate-pulse" : ""}`} />
            {project.status}
          </span>
          <div className="flex flex-wrap gap-1">
            {project.tech.slice(0, 4).map((tech, i) => (
              <span key={i} className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[8px] text-[#64748B] hover:border-[#CBD5E1] hover:text-[#4F46E5] transition-colors">
                {tech}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[8px] text-[#94A3B8]">
                +{project.tech.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="flex-1 mb-4 md:mb-6 border-t border-[#E2E8F0] pt-4">
          <p className="text-sm text-[#64748B] font-light leading-relaxed mb-3">
            {project.description}
          </p>
          <ul className="space-y-1.5 text-xs text-[#64748B] font-light">
            {project.features.slice(0, 3).map((feat, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-[#4F46E5] font-mono mt-0.5">▸</span>
                <span>{feat}</span>
              </li>
            ))}
            {project.features.length > 3 && (
              <li className="flex items-start gap-1.5 text-[#94A3B8]">
                <span className="font-mono mt-0.5">▸</span>
                <span>+{project.features.length - 3} more features</span>
              </li>
            )}
          </ul>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-2.5 pt-3 border-t border-[#E2E8F0]">
          {project.links.map((link, i) => {
            const isWorking = link.label.toUpperCase().includes("WORKING") || link.label.toUpperCase().includes("LIVE") || link.label.toUpperCase().includes("DEMO");
            return (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono text-[9px] tracking-widest transition-all duration-200 ${
                  isWorking
                    ? "bg-[#1E293B] text-white hover:bg-[#0F172A]"
                    : "border border-[#E2E8F0] bg-white/50 text-[#1E293B] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                }`}
              >
                {isWorking ? <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" /> : <GithubIcon className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />}
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Chevron indicator */}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-5 bottom-5 text-[#94A3B8] group-hover:text-[#4F46E5] transition-colors duration-150 text-lg"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </div>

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
              <div className="space-y-5">
                {/* Full description */}
                <div>
                  <h4 className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Overview</h4>
                  <p className="text-base text-[#64748B] font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* All features */}
                <div>
                  <h4 className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Key Features</h4>
                  <ul className="space-y-2 text-sm text-[#64748B] font-light leading-relaxed">
                    {project.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#4F46E5] font-mono mt-0.5">▸</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture */}
                {project.architecture && (
                  <div>
                    <h4 className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Architecture</h4>
                    <p className="text-sm text-[#64748B] font-light leading-relaxed">{project.architecture}</p>
                  </div>
                )}

                {/* Technical Decisions */}
                {project.technicalDecisions && project.technicalDecisions.length > 0 && (
                  <div>
                    <h4 className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Technical Decisions</h4>
                    <ul className="space-y-2 text-sm text-[#64748B] font-light leading-relaxed">
                      {project.technicalDecisions.map((decision, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#4F46E5] font-mono mt-0.5">▸</span>
                          <span>{decision}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Full links */}
                <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap gap-2.5">
                  {project.links.map((link, i) => {
                    const isWorking = link.label.toUpperCase().includes("WORKING") || link.label.toUpperCase().includes("LIVE") || link.label.toUpperCase().includes("DEMO");
                    return (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-mono text-[9px] tracking-widest transition-all duration-200 ${
                          isWorking
                            ? "bg-[#1E293B] text-white hover:bg-[#0F172A]"
                            : "border border-[#E2E8F0] bg-white/50 text-[#1E293B] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                        }`}
                      >
                {isWorking ? <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" /> : <GithubIcon className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />}
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}