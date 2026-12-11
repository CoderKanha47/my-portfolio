"use client";

import { useState, useCallback, useLayoutEffect } from "react";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { ProjectsHero } from "../components/ProjectsHero";
import { FeaturedProjectCard } from "../components/FeaturedProjectCard";
import { ProjectCard } from "../components/ProjectCard";
import { SocialTechStack } from "../components/SocialTechStack";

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

const projects: Project[] = [
  {
    id: "sector-guard",
    title: "Sector Guard",
    tagline: "AI-Powered Expense Reimbursement Auditing Platform",
    status: "ACTIVE",
    tech: ["Next.js", "TypeScript", "Groq API", "Prisma", "Neon (Postgres)", "TailwindCSS"],
    description: "Designed a comprehensive platform for expense auditing, where employees upload receipts, a hosted LLM does the extraction of structured data, and the fraud detection engine determines whether policies were violated before payment is made.",
    features: [
      "Vision LLM extracts structured receipt data, persisted via Prisma into Postgres, then run through fraudCore.ts for tier-limit checks, split-receipt detection within a 3hr same-merchant window, and temporal conflict analysis.",
      "Every expense receives a risk score and an APPROVED / FLAGGED / DENIED status, with employee trust ratings auto-adjusted based on audit history.",
      "Employee CRUD with cascade delete, locked MonthlyPayout records broken down by category (TRAVEL / FOOD / STAY / OTHER), and an AuditReasonModal for reviewing and reopening flagged decisions.",
      "Scope of the audit trail: No auth layer, cascade delete over audit trail preservation, and rule-based (not ML) fraud detection — specifically chosen for explainability in an auditing context.",
    ],
    videoUrl: "https://drive.google.com/file/d/1Pbul_tVUaozk6Cb10z0YaRcZJOy0dHi2/preview",
    links: [
      { label: "REPOSITORY_SRC", url: "https://github.com/CoderKanha47/sector-guard" },
      { label: "WORKING_LINK", url: "https://sector-guard.vercel.app/" }
    ],
    architecture: "Frontend: Next.js 14 App Router, React 18, TypeScript, TailwindCSS. Backend: Next.js API Routes, Prisma ORM, PostgreSQL (Neon). AI Layer: Groq API (Qwen 3.6 27B) for vision + text extraction. Auth: NextAuth.js with email/password credentials.",
    technicalDecisions: [
      "Rule-based fraud engine: Chosen over ML for audit explainability — every flagged decision is traceable to specific policy rules.",
      "Cascade delete vs audit trail: Opted for cascade delete on employee removal; audit logs preserved via immutable MonthlyPayout records.",
      "Vision LLM + structured extraction: Receipt images → Groq vision → structured JSON → Prisma typed models → fraudCore.ts.",
      "Employee trust scoring: Dynamic reputation system adjusts based on approval/flag/deny history."
    ]
  },
  {
    id: "flow",
    title: "FLOW",
    tagline: "Visual Workflow & Automation Builder",
    status: "PRODUCTION",
    tech: ["Next.js", "React Flow", "TypeScript", "FastAPI", "SQLAlchemy", "TailwindCSS"],
    description: "Built a full-stack visual workflow automation platform where users compose triggers, logic, data/API integrations, and AI nodes on an interactive canvas and execute them end-to-end through a FastAPI-based asynchronous execution engine.",
    features: [
      "Interactive React Flow canvas backed by a node registry that auto-generates config panels from backend node-type metadata — add, connect, branch and run workflows in real time.",
      "Safe AST-based expression language ({{...}} interpolation, comparisons, and/or/not, attribute access) — Python eval is never used, so no arbitrary user code executes in the process.",
      "Webhook triggers exposed as real HTTP endpoints that route JSON request bodies straight into workflows, plus condition true/false branching where never-taken branches don't block merges.",
      "Secrets stored as Fernet-encrypted blobs, own-workflow-only access enforced at the service layer, parameterized DB operations only, and a 25-case pytest suite covering the engine and API.",
    ],
    videoUrl: "https://drive.google.com/file/d/1U5K9U8RbRsjMKUa7xMV671ztWuSuf_H5/preview",
    links: [
      { label: "REPOSITORY_SRC", url: "https://github.com/CoderKanha47/FLOW" },
      { label: "WORKING_LINK", url: "https://flow-three-pi.vercel.app" }
    ],
    architecture: "Frontend: Next.js 14, React Flow, TypeScript, TailwindCSS. Backend: FastAPI, SQLAlchemy, PostgreSQL. Execution Engine: Async AST Evaluator with safe expression language. Triggers: Manual, Webhook, Scheduled (cron).",
    technicalDecisions: [
      "AST-based expression language: Eliminates arbitrary code execution risk while supporting {{...}} interpolation, comparisons, boolean logic, and attribute access.",
      "Node registry pattern: Backend node-type metadata auto-generates frontend config panels — adding new node types requires only backend changes.",
      "Fernet-encrypted secrets: Sensitive credentials encrypted at rest, decrypted only at execution time within isolated workflow context.",
      "Branch merging semantics: False branches don't block merge points — execution continues along taken path."
    ]
  },
  {
    id: "silent-cartographer",
    title: "The Silent Cartographer",
    tagline: "Autonomous AI Logistics Auditing & Document Verification Engine",
    status: "ACTIVE",
    tech: ["Next.js", "Groq API", "Supabase", "LlamaVision", "TailwindCSS"],
    description: "Designed a high-throughput document verification matrix for auditing international supply chain documentation and detecting compliance anomalies. Swapped vector-segmentation models for remote cloud LPUs to read layout geometry in real time.",
    features: [
      "Developed a multi-modal pipeline using Groq cloud inference for secure parsing and auditing of Bills of Lading, custom manifests and business invoices.",
      "Developed robust cross-referencing engines for automatic detection of data mismatches and compliance issues within distinct documentation paths.",
      "Created a glassmorphic interface to represent logistics data trees in a visual form.",
    ],
    videoUrl: "https://drive.google.com/file/d/1Rtab7_L69nrHyldszQFVoiFYHdfW6X62/preview",
    links: [
      { label: "REPOSITORY_SRC", url: "https://github.com/CoderKanha47/silent-cartographer" },
      { label: "WORKING_LINK", url: "https://silent-cartographer-79t7j7989-coderkanha47s-projects.vercel.app/dashboard" }
    ],
    architecture: "Frontend: Next.js 14, TypeScript, TailwindCSS. AI Layer: Groq API (LlamaVision) for document parsing. Backend: Supabase (PostgreSQL + Auth + Storage). Processing: Cloud LPUs for layout geometry extraction.",
    technicalDecisions: [
      "Remote LPU inference: Swapped local vector-segmentation for cloud LPUs to achieve real-time layout reading without GPU constraints on client devices.",
      "Multi-modal document pipeline: Bills of Lading, manifests, and invoices processed through unified vision+text extraction → structured validation.",
      "Glassmorphic data trees: Visual representation of logistics document hierarchies with transparency layers for nested data inspection.",
      "Confidentiality-first: All document processing via secure cloud inference; no local model weights or sensitive data persistence."
    ]
  }
];

export default function ProjectsPage() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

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

  const toggleProject = (id: string) => {
    setExpandedProject(prev => (prev === id ? null : id));
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#F1F3F8] flex items-center justify-center">
        <div className="text-center px-6">
          <span className="font-mono text-xs tracking-[0.3em] text-[#94A3B8] uppercase block mb-4">
            Loading...
          </span>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-[#1E293B]">
            02 / SELECTED WORK
          </h1>
        </div>
      </div>
    );
  }

  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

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

      <main className="relative min-h-screen flex flex-col">
        <ProjectsHero />

        <section className="relative z-10 flex-1 px-4 md:px-6 lg:px-8 pb-12 md:pb-16 lg:pb-20">
          <div className="max-w-7xl mx-auto w-full">
            {/* FEATURED PROJECT - Sector Guard */}
            <FeaturedProjectCard
              isExpanded={expandedProject === featuredProject.id}
              onToggle={() => toggleProject(featuredProject.id)}
              reducedMotion={reducedMotion}
            />

            {/* OTHER PROJECTS GRID - 1 col mobile, 2 tablet/desktop */}
            {otherProjects.length > 0 && (
              <div className="mt-6 md:mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 lg:gap-6 items-start">
                {otherProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    isExpanded={expandedProject === project.id}
                    isHovered={hoveredIndex === idx}
                    onHover={() => setHoveredIndex(idx)}
                    onLeave={() => setHoveredIndex(null)}
                    onToggle={() => toggleProject(project.id)}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <SocialTechStack />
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