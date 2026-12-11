"use client";

import { useState, useCallback, useLayoutEffect } from "react";
import { ParticleCanvas } from "../components/ParticleCanvas";
import { AboutHero } from "../components/AboutHero";
import { AboutCard } from "../components/AboutCard";

interface AboutSection {
  id: string;
  title: string;
  index: string;
  description: string;
  content: React.ReactNode;
}

const sections: AboutSection[] = [
  {
    id: "general",
    title: "General Profile",
    index: "01",
    description: "Identity, location and what drives my work.",
    content: (
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="space-y-6">
          <div>
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Identity</p>
            <p className="text-base md:text-lg text-[#1E293B] font-light leading-relaxed">Kiran Kumar Jena</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Location</p>
            <p className="text-base md:text-lg text-[#1E293B] font-light leading-relaxed">Keonjhar, Odisha, India</p>
          </div>
          <div className="pt-4 border-t border-[#E2E8F0]">
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Focus</p>
            <p className="text-base md:text-lg text-[#64748B] font-light leading-relaxed max-w-xl">
              I concentrate on creating interactive software layouts. I also work on automating pipelines and improving user flows through AI-assisted architecture.
            </p>
          </div>
        </div>
        <div className="space-y-6 md:pl-8 border-l border-[#E2E8F0]">
          <div>
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Current Role</p>
            <p className="text-base md:text-lg text-[#1E293B] font-light leading-relaxed">Final-year Computer Science Undergraduate</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Primary Stack</p>
            <p className="text-base md:text-lg text-[#64748B] font-light leading-relaxed">Next.js, TypeScript, Python, AI/LLMs</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-2">Interests</p>
            <p className="text-base md:text-lg text-[#64748B] font-light leading-relaxed">Full-stack development, AI engineering, LLM integrations, backend architecture, developer tools</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "education",
    title: "Education",
    index: "02",
    description: "Academic background and achievements.",
    content: (
      <div className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#4F46E5]/10 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <div>
              <p className="text-base md:text-lg font-light text-[#1E293B]">Biju Patnaik University of Technology (BPUT)</p>
              <p className="text-sm text-[#64748B] font-light">Computer Science & Engineering · 7th Semester</p>
            </div>
          </div>
          <div className="text-right md:text-left flex-shrink-0">
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-0.5">CGPA</p>
            <p className="text-xl md:text-2xl font-light text-[#4F46E5] tracking-tight">7.85</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <div>
              <p className="text-base md:text-lg font-light text-[#1E293B]">D.A.V Public School, Pokhariput, Bhubaneswar</p>
              <p className="text-sm text-[#64748B] font-light">Senior Secondary Education</p>
            </div>
          </div>
          <div className="text-right md:text-left flex-shrink-0">
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-0.5">Score</p>
            <p className="text-xl md:text-2xl font-light text-[#10B981] tracking-tight">80%</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-lg">
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-1">Core Subjects</p>
            <p className="text-sm text-[#64748B] font-light">Physics, Chemistry, Mathematics</p>
          </div>
          <div className="p-3 bg-white border border-[#E2E8F0] rounded-lg">
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-1">Specialization</p>
            <p className="text-sm text-[#64748B] font-light">Computer Science</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "futureHorizon",
    title: "Eager to Learn",
    index: "03",
    description: "Growth areas and technologies I'm actively exploring.",
    content: (
      <div className="grid md:grid-cols-2 gap-5">
        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl hover:border-[#CBD5E1] transition-colors duration-200">
          <div className="flex items-start justify-between gap-4 mb-3">
            <span className="font-mono text-[9px] text-[#94A3B8] tracking-[0.2em]">// BUSINESS_INTEGRATION</span>
            <span className="text-[9px] text-[#4F46E5] bg-[#4F46E5]/10 px-2 py-1 rounded border border-[#4F46E5]/20">SYSTEM_WORKFLOWS</span>
          </div>
          <p className="text-base md:text-lg font-light text-[#1E293B] tracking-wide leading-relaxed">
            Enterprise Logic & Systems Automation
          </p>
        </div>

        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl hover:border-[#CBD5E1] transition-colors duration-200">
          <div className="flex items-start justify-between gap-4 mb-3">
            <span className="font-mono text-[9px] text-[#94A3B8] tracking-[0.2em]">// CORE_ARCHITECTURE</span>
            <span className="w-2 h-2 rounded-full bg-[#10B981]/80 shadow-[0_0_8px_rgba(16,185,129,0.5)] mt-1 flex-shrink-0" />
          </div>
          <p className="text-base md:text-lg font-light text-[#1E293B] tracking-wide leading-relaxed">
            High-Performance Full-Stack Development
          </p>
        </div>

        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl hover:border-[#CBD5E1] transition-colors duration-200">
          <div className="flex items-start justify-between gap-4 mb-3">
            <span className="font-mono text-[9px] text-[#94A3B8] tracking-[0.2em]">// COMPUTE_ENGINE</span>
          </div>
          <p className="text-base md:text-lg font-light text-[#1E293B] tracking-wide leading-relaxed">
            Deep Learning & Multimodal AI Matrices
          </p>
        </div>

        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl hover:border-[#CBD5E1] transition-colors duration-200">
          <div className="flex items-start justify-between gap-4 mb-3">
            <span className="font-mono text-[9px] text-[#94A3B8] tracking-[0.2em]">// INTELLIGENCE_ROUTING</span>
            <span className="text-[9px] text-[#94A3B8]">COMPLEXITY_O(N)</span>
          </div>
          <p className="text-base md:text-lg font-light text-[#1E293B] tracking-wide leading-relaxed">
            Data Structures & Heuristic Problem Solving
          </p>
        </div>
      </div>
    )
  },
  {
    id: "experience",
    title: "Certifications",
    index: "04",
    description: "Verified credentials and professional achievements.",
    content: (
      <div className="space-y-6">
        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div>
              <p className="text-lg md:text-xl font-light text-[#1E293B] mb-1">Artificial Intelligence Builder</p>
              <p className="text-sm text-[#64748B] font-light">Issued by: IIT Delhi (FITT DELHI)</p>
            </div>
            <span className="font-mono text-[10px] text-[#94A3B8] tracking-widest whitespace-nowrap">12 Dec 2024</span>
          </div>
          <p className="text-base text-[#64748B] font-light leading-relaxed max-w-2xl">
            Completed the course on Artificial Intelligence Builder conducted online by Foundation for Innovation and Technology Transfer under IIT-Delhi.
          </p>
        </div>

        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div>
              <p className="text-lg md:text-xl font-light text-[#1E293B] mb-1">Illuminate Entrepreneurship Bootcamp</p>
              <p className="text-sm text-[#64748B] font-light">Organized at GCE Keonjhar with E-Cell, IIT Bombay</p>
            </div>
            <span className="font-mono text-[10px] text-[#94A3B8] tracking-widest whitespace-nowrap">20 Oct 2025</span>
          </div>
          <p className="text-base text-[#64748B] font-light leading-relaxed max-w-2xl">
            Organized campus-wide bootcamp in collaboration with E-Cell, IIT Bombay.
          </p>
        </div>

        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div>
              <p className="text-lg md:text-xl font-light text-[#1E293B] mb-1">National Entrepreneurship Challenge</p>
              <p className="text-sm text-[#64748B] font-light">E-Cell, IIT Bombay · Team Rank: 31</p>
            </div>
            <span className="font-mono text-[10px] text-[#94A3B8] tracking-widest whitespace-nowrap">20 Mar 2026</span>
          </div>
          <p className="text-base text-[#64748B] font-light leading-relaxed max-w-2xl">
            6-month nationwide challenge to establish an active entrepreneurship ecosystem.
          </p>
        </div>

        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
            <div>
              <p className="text-lg md:text-xl font-light text-[#1E293B] mb-1">Coursera AI & ML Suite</p>
              <p className="text-sm text-[#64748B] font-light">Supervised ML, Big Data, Data Science in Python</p>
            </div>
            <span className="font-mono text-[10px] text-[#94A3B8] tracking-widest whitespace-nowrap">Dec 2024 – Apr 2025</span>
          </div>
          <p className="text-base text-[#64748B] font-light leading-relaxed max-w-2xl">
            Completed specialized pathways including Supervised Machine Learning, Introduction to Big Data Systems, and Data Science in Python.
          </p>
        </div>

        <div className="pt-4 border-t border-[#E2E8F0] text-center">
          <p className="font-mono text-[9px] text-[#10B981] tracking-widest uppercase">
            All certificates available in the Certificate Vault
          </p>
        </div>
      </div>
    )
  },
  {
    id: "credentials_vault",
    title: "Certificate Vault",
    index: "05",
    description: "Complete repository of all certificates and credentials.",
    content: (
      <div className="text-center max-w-xl mx-auto space-y-6">
        <div className="p-6 bg-white border border-[#E2E8F0] rounded-xl">
          <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#4F46E5]/10 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h4" />
              <path d="M3 10h18" />
              <path d="M15 10v8a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-8" />
            </svg>
          </div>
          <p className="text-lg md:text-xl font-light text-[#1E293B] mb-2">GOOGLE DRIVE REPOSITORY</p>
          <p className="text-base text-[#64748B] font-light leading-relaxed">
            All certificates, credentials, and verification documents stored in a organized drive folder.
          </p>
        </div>

        <a
          href="https://drive.google.com/drive/folders/1qIo5_o7V47hrC5FXo3sLIsxbIOAszhiY?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg bg-[#1E293B] text-white font-medium text-sm tracking-wide hover:bg-[#0F172A] transition-all duration-200 group"
        >
          <span>VISIT VAULT</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    )
  }
];

export default function AboutMe() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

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

  const toggleSection = (id: string) => {
    setExpandedSection(prev => (prev === id ? null : id));
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#F1F3F8] flex items-center justify-center">
        <div className="text-center px-6">
          <span className="font-mono text-xs tracking-[0.3em] text-[#94A3B8] uppercase block mb-4">
            Loading...
          </span>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-[#1E293B]">
            01 / ABOUT ME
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

      <main className="relative min-h-screen flex flex-col">
        <AboutHero />

        <section className="relative z-10 flex-1 px-4 md:px-6 lg:px-8 pb-12 md:pb-16 lg:pb-20">
          <div className="max-w-7xl mx-auto w-full">
            {/* Cards Grid - 1 column mobile, 2 tablet, 3 desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6 items-start">
              {sections.map((sec, idx) => {
                const isExpanded = expandedSection === sec.id;

                return (
                  <AboutCard
                    key={sec.id}
                    section={sec}
                    isExpanded={isExpanded}
                    isHovered={hoveredIndex === idx}
                    onHover={() => setHoveredIndex(idx)}
                    onLeave={() => setHoveredIndex(null)}
                    onToggle={() => toggleSection(sec.id)}
                    reducedMotion={reducedMotion}
                  />
                );
              })}
            </div>
          </div>
        </section>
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