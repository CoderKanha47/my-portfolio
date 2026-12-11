"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const GithubIcon = ({ className = "", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

interface FeaturedProjectCardProps {
  isExpanded: boolean;
  onToggle: () => void;
  reducedMotion?: boolean;
}

export function FeaturedProjectCard({ isExpanded, onToggle, reducedMotion = false }: FeaturedProjectCardProps) {
  return (
    <motion.div
      onClick={onToggle}
      animate={{
        scale: isExpanded ? 1.005 : 1,
      }}
      transition={{ duration: reducedMotion ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`relative group flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${
        isExpanded
          ? "border-[#4F46E5]/30 shadow-[0_0_60px_rgba(79,70,229,0.15)]"
          : "border-[#E2E8F0] hover:border-[#CBD5E1] hover:shadow-[0_25px_50px_rgba(0,0,0,0.1),0_0_30px_rgba(79,70,229,0.08)] bg-white/90 backdrop-blur-xl"
      }`}
    >
      {/* Subtle radial glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Visual accent - top right */}
      <div className="absolute top-6 right-6 w-24 h-24 md:w-28 md:h-28 opacity-30 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="42" stroke="#4F46E5" strokeWidth="1.5" strokeDasharray="8 12" opacity="0.5" />
          <circle cx="50" cy="50" r="28" stroke="#4F46E5" strokeWidth="1" opacity="0.3" />
          <circle cx="50" cy="50" r="14" fill="#4F46E5" opacity="0.6" />
          <circle cx="50" cy="50" r="6" fill="#F1F3F8" />
        </svg>
      </div>

      {/* FEATURED BADGE */}
      <div className="absolute top-5 left-5 z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4F46E5]/10 border border-[#4F46E5]/20 text-[#4F46E5] font-mono text-[9px] tracking-widest font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]" />
          FEATURED
        </span>
      </div>

      <div className="flex flex-col h-full w-full p-6 md:p-8 lg:p-10">
        {/* Header */}
        <div className="flex flex-col gap-2.5 mb-4 md:mb-6">
          <span className="font-mono text-[11px] md:text-[12px] text-[#94A3B8] tracking-widest font-light">
            01
          </span>
          <h3 className="text-xl md:text-2xl lg:text-3xl font-light tracking-tight text-[#1E293B]">
            Sector Guard
          </h3>
        </div>

        {/* Tagline */}
        <p className="text-base md:text-lg text-[#64748B] font-light leading-relaxed mb-6 md:mb-8 max-w-xl">
          AI-Powered Expense Reimbursement Auditing Platform
        </p>

        {/* Status & Tech */}
        <div className="flex flex-wrap items-center gap-3 mb-6 md:mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#10B981]/10 border border-[#10B981]/20 text-[#10B981] font-mono text-[10px] tracking-widest font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            ACTIVE
          </span>
          <div className="flex flex-wrap gap-1.5">
            {["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Groq API", "TailwindCSS"].map((tech, i) => (
              <span key={i} className="rounded border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-[9px] text-[#64748B] hover:border-[#CBD5E1] hover:text-[#4F46E5] transition-colors">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="flex-1 mb-6 md:mb-8 border-t border-[#E2E8F0] pt-6">
          <p className="text-base md:text-lg text-[#64748B] font-light leading-relaxed mb-4">
            A comprehensive platform for expense auditing where employees upload receipts, a hosted LLM extracts structured data, and a fraud detection engine determines policy violations before payment is made.
          </p>
          <ul className="space-y-2.5 text-sm text-[#64748B] font-light">
            <li className="flex items-start gap-2"><span className="text-[#4F46E5] font-mono mt-0.5">▸</span> Vision LLM extracts receipt data → Prisma/Postgres → fraudCore.ts for tier-limit checks, split-receipt detection (3hr window), temporal conflict analysis</li>
            <li className="flex items-start gap-2"><span className="text-[#4F46E5] font-mono mt-0.5">▸</span> Risk scoring with APPROVED/FLAGGED/DENIED status; employee trust ratings auto-adjusted from audit history</li>
            <li className="flex items-start gap-2"><span className="text-[#4F46E5] font-mono mt-0.5">▸</span> Employee CRUD with cascade delete; locked MonthlyPayout records by category (TRAVEL/FOOD/STAY/OTHER)</li>
            <li className="flex items-start gap-2"><span className="text-[#4F46E5] font-mono mt-0.5">▸</span> Rule-based (not ML) fraud detection chosen for explainability in auditing context</li>
          </ul>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-[#E2E8F0]">
          <a
            href="https://sector-guard.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E293B] text-white font-medium text-sm tracking-wide hover:bg-[#0F172A] transition-all duration-200"
          >
            <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
            LIVE DEMO
          </a>
          <a
            href="https://github.com/CoderKanha47/sector-guard"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E2E8F0] bg-white/50 text-[#1E293B] font-medium text-sm tracking-wide hover:border-[#CBD5E1] hover:bg-[#F8FAFC] transition-all duration-200"
          >
            <GithubIcon className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
            REPOSITORY
          </a>
        </div>

        {/* Chevron indicator */}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-6 bottom-6 text-[#94A3B8] group-hover:text-[#4F46E5] transition-colors duration-150 text-lg"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </div>

      {/* EXPANDED CONTENT - Additional technical details */}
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
        <div className="border-t border-[#E2E8F0] px-6 md:px-8 lg:px-10 pb-6 md:pb-8 pt-4 md:pt-6 bg-gradient-to-b from-transparent to-[#F8FAFC]">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-4">
              <h4 className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">Architecture</h4>
              <div className="space-y-2 text-sm text-[#64748B] font-light leading-relaxed">
                <p><strong className="text-[#1E293B]">Frontend:</strong> Next.js 14 App Router, React 18, TypeScript, TailwindCSS</p>
                <p><strong className="text-[#1E293B]">Backend:</strong> Next.js API Routes, Prisma ORM, PostgreSQL (Neon)</p>
                <p><strong className="text-[#1E293B]">AI Layer:</strong> Groq API (Qwen 3.6 27B) for vision + text extraction</p>
                <p><strong className="text-[#1E293B]">Auth:</strong> NextAuth.js with email/password credentials</p>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">Key Technical Decisions</h4>
              <div className="space-y-2 text-sm text-[#64748B] font-light leading-relaxed">
                <p><strong className="text-[#1E293B]">Rule-based fraud engine:</strong> Chosen over ML for audit explainability — every flagged decision is traceable to specific policy rules</p>
                <p><strong className="text-[#1E293B]">Cascade delete vs audit trail:</strong> Opted for cascade delete on employee removal; audit logs preserved via immutable MonthlyPayout records</p>
                <p><strong className="text-[#1E293B]">Vision LLM + structured extraction:</strong> Receipt images → Groq vision → structured JSON → Prisma typed models → fraudCore.ts</p>
                <p><strong className="text-[#1E293B]">Employee trust scoring:</strong> Dynamic reputation system adjusts based on approval/flag/deny history</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
            <h4 className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-3">Fraud Detection Rules</h4>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-[#64748B] font-light">
              <div className="p-3 bg-white border border-[#E2E8F0] rounded-lg"><strong className="text-[#1E293B]">Tier Limits:</strong> Per-category spending caps with progressive escalation</div>
              <div className="p-3 bg-white border border-[#E2E8F0] rounded-lg"><strong className="text-[#1E293B]">Split Receipts:</strong> Same merchant, same day, within 3-hour window detection</div>
              <div className="p-3 bg-white border border-[#E2E8F0] rounded-lg"><strong className="text-[#1E293B]">Temporal Conflicts:</strong> Overlapping dates/locations across receipts</div>
              <div className="p-3 bg-white border border-[#E2E8F0] rounded-lg"><strong className="text-[#1E293B]">Duplicate Detection:</strong> Amount + merchant + date fuzzy matching</div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}