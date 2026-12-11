"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink, Mail, Phone } from "lucide-react";

const GithubIcon = ({ className = "", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ className = "", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

interface ResumeData {
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  portfolio: string;
  profile: string;
  experience: Experience[];
  projects: Project[];
  education: Education;
  achievements: Achievement[];
  skills: Skills;
}

interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  technologies: string[];
  highlights: string[];
}

interface Project {
  name: string;
  tagline: string;
  period: string;
  technologies: string[];
  highlights: string[];
}

interface Education {
  degree: string;
  field: string;
  university: string;
  college: string;
  expected: string;
  cgpa: string;
}

interface Achievement {
  title: string;
  event: string;
  date: string;
  details: string;
}

interface Skills {
  languages: string[];
  frontend: string[];
  backend: string[];
  infrastructure: string[];
  ai: string[];
  core: string[];
}

const resumeData: ResumeData = {
  name: "KIRAN KUMAR JENA",
  title: "Full-Stack Developer | AI Engineering",
  email: "kirankumarjena200547@gmail.com",
  phone: "+91 7606863655",
  github: "https://github.com/CoderKanha47",
  linkedin: "https://linkedin.com/in/kiran-kumar-jena",
  portfolio: "https://kanhadev.vercel.app",
  profile: "Production-oriented full-stack engineer specializing in LLM integration, visual workflow runtimes, and real-time collaborative applications. Built AI expense auditing platform with deterministic fraud detection, visual AI workflow builder with safe AST evaluator, and real-time collaborative workspace using Yjs CRDTs. Strong foundation in system design, data structures, and scalable backend architecture.",
  experience: [
    {
      company: "Nexvia Technologies",
      role: "Full-Stack Development Intern",
      location: "Remote",
      period: "October–November 2026",
      technologies: ["Next.js", "TypeScript", "Yjs", "PostgreSQL", "Redis", "Node.js", "Express", "MongoDB", "Docker"],
      highlights: [
        "Built a real-time collaborative workspace using Yjs CRDTs and a custom WebSocket synchronization protocol.",
        "Implemented offline editing with synchronization on reconnect.",
        "Built threaded comments with mentions and version history with restore.",
        "Scaled synchronization across server instances using Redis pub/sub and nginx.",
        "Implemented OWNER/EDIT/COMMENT/VIEW roles across UI, REST API and synchronization server.",
        "Verified convergence with a 25-concurrent-client load test.",
        "Built an LMS with video transcoding using FFmpeg and BullMQ, LiveKit live classes, auto-graded quizzes, PDF certificates and Stripe payments with instructor revenue sharing."
      ]
    },
    {
      company: "Handshake AI — Project Seal India",
      role: "AI Evaluation Contributor",
      location: "Part-time",
      period: "July–September 2026",
      technologies: [],
      highlights: [
        "Designed multi-hop reasoning prompts to probe LLM context tracking and scored responses for hallucination and context loss."
      ]
    }
  ],
  projects: [
    {
      name: "Sector Guard",
      tagline: "AI Expense Reimbursement Auditing Platform",
      period: "2026",
      technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker"],
      highlights: [
        "Groq vision LLM receipt extraction.",
        "Deterministic fraud detection engine.",
        "Risk scores and plain-language explanations.",
        "Monthly payout engine with immutable capped records.",
        "Live FX conversion to USD.",
        "Admin dashboard, RBAC and rate limits.",
        "Deployment on Vercel and Neon PostgreSQL."
      ]
    },
    {
      name: "FLOW",
      tagline: "Visual AI Workflow Runtime & API Engine",
      period: "2026",
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Groq Vision LLM", "Docker"],
      highlights: [
        "Node-based workflow builder.",
        "Asynchronous workflow runtime.",
        "React Flow canvas and webhooks.",
        "Graph execution and conditional branching.",
        "Nine extensible node types.",
        "Safe AST expression evaluator.",
        "Fernet-encrypted secrets and workflow access control."
      ]
    },
    {
      name: "Flagsmith Experiment Starter",
      tagline: "A/B Testing Kit for Self-Hosted Flagsmith",
      period: "November 2026",
      technologies: ["Next.js", "TypeScript", "Flagsmith", "Docker Compose", "Vitest"],
      highlights: [
        "Four-command experiment setup.",
        "Idempotent Management API bootstrap.",
        "Next.js demonstration application.",
        "Traffic simulator.",
        "Bayesian win-probability fallback."
      ]
    }
  ],
  education: {
    degree: "B.Tech",
    field: "Computer Science and Engineering",
    university: "Biju Patnaik University of Technology (BPUT)",
    college: "Government College of Engineering, Keonjhar",
    expected: "May–June 2027",
    cgpa: "7.84 / 10"
  },
  achievements: [
    {
      title: "Participant",
      event: "Toggle Wars: Flagsmith Experimentation Hackathon (WeMakeDevs)",
      date: "November 2026",
      details: "Team of four, Track 3 (self-hosted). Project scored 15/20 by judges."
    }
  ],
  skills: {
    languages: ["TypeScript", "JavaScript", "Python"],
    frontend: ["Next.js (App Router)", "React", "Tailwind CSS", "React Flow", "TipTap"],
    backend: ["FastAPI", "Node.js", "Express", "REST APIs", "WebSockets", "PostgreSQL", "MongoDB", "Redis", "Prisma", "BullMQ"],
    infrastructure: ["Docker", "Docker Compose", "nginx", "Vercel", "Neon / Render", "Flagsmith"],
    ai: ["LLM API integration (Groq, OpenAI, Anthropic, Ollama)", "vision extraction", "prompt design", "LLM evaluation"],
    core: ["Data Structures & Algorithms", "system design fundamentals", "Git / GitHub"]
  }
};

export function ResumeDocument({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const { name, title, email, phone, github, linkedin, portfolio, profile, experience, projects, education, achievements, skills } = resumeData;

  const transitionDuration = reducedMotion ? 0.01 : 0.7;
  const sectionTransitionDuration = reducedMotion ? 0.01 : 0.5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: transitionDuration, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex flex-col w-full max-w-[1000px] mx-auto rounded-2xl border border-[#E2E8F0] bg-white/95 backdrop-blur-xl shadow-[0_40px_80px_rgba(0,0,0,0.08),0_0_40px_rgba(79,70,229,0.06)] overflow-hidden"
    >
      {/* DOCUMENT HEADER */}
      <div className="relative border-b border-[#E2E8F0] p-6 md:p-8">
        {/* Download button - top right */}
        <div className="absolute top-6 right-6 md:top-8 md:right-8">
          <a
            href="/resume.pdf"
            download
            className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white/50 text-[#1E293B] font-mono text-[9px] tracking-widest font-medium hover:border-[#CBD5E1] hover:bg-[#F8FAFC] transition-all duration-200"
          >
            <Download size={12} className="group-hover:translate-y-[-2px] transition-transform duration-150" />
            DOWNLOAD PDF
          </a>
        </div>

        {/* Centered header content */}
        <div className="text-center space-y-3 md:space-y-4">
          {/* Name */}
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#1E293B] leading-tight">{name}</h1>

          {/* Title */}
          <p className="text-lg md:text-xl text-[#4F46E5] font-medium tracking-wide">{title}</p>

          {/* Subtle separator */}
          <div className="w-16 h-px bg-[#E2E8F0] mx-auto my-2" />

          {/* Email & Phone */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 text-sm text-[#64748B] font-light">
            <a href={`mailto:${email}`} className="group inline-flex items-center gap-1.5 hover:text-[#4F46E5] transition-colors">
              <Mail size={14} className="group-hover:translate-x-[2px] transition-transform" />
              {email}
            </a>
            <a href={`tel:${phone}`} className="group inline-flex items-center gap-1.5 hover:text-[#4F46E5] transition-colors">
              <Phone size={14} className="group-hover:translate-x-[2px] transition-transform" />
              {phone}
            </a>
          </div>

          {/* GitHub, LinkedIn, Portfolio */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-5 text-sm text-[#64748B] font-light">
            <a href={github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 hover:text-[#4F46E5] transition-colors">
              <GithubIcon className="group-hover:translate-x-[2px] transition-transform" />
              GitHub
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 hover:text-[#4F46E5] transition-colors">
              <LinkedinIcon className="group-hover:translate-x-[2px] transition-transform" />
              LinkedIn
            </a>
            <a href={portfolio} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 hover:text-[#4F46E5] transition-colors">
              <ExternalLink size={14} className="group-hover:translate-x-[2px] group-hover:translate-y-[-2px] transition-transform" />
              Portfolio
            </a>
          </div>
        </div>
      </div>

      {/* DOCUMENT BODY */}
      <div className="p-8 md:p-12 space-y-10 md:space-y-14">
        {/* PROFESSIONAL PROFILE */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-px h-8 bg-[#4F46E5]" />
            <h2 className="text-xl md:text-2xl font-light tracking-tight text-[#1E293B]">Professional Profile</h2>
          </div>
          <p className="text-base md:text-lg text-[#64748B] font-light leading-relaxed max-w-4xl">{profile}</p>
        </section>

        {/* EXPERIENCE */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-px h-8 bg-[#4F46E5]" />
            <h2 className="text-xl md:text-2xl font-light tracking-tight text-[#1E293B]">Experience</h2>
          </div>
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: sectionTransitionDuration, delay: 0.1 * (idx + 1), ease: [0.25, 0.46, 0.45, 0.94] }}
                className="space-y-2.5"
              >
                {/* Header row: Job Title + Date/Location */}
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                  <div>
                    <h3 className="text-[16px] md:text-[17px] font-semibold text-[#1E293B] tracking-tight">{exp.role}</h3>
                    <p className="text-[13px] md:text-[14px] text-[#4F46E5] font-medium mt-0.5">{exp.company}</p>
                  </div>
                  <div className="text-right md:text-right flex-shrink-0 mt-1 md:mt-0">
                    <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">{exp.period}</p>
                    <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mt-0.5">{exp.location}</p>
                  </div>
                </div>

                {/* Technology Stack */}
                {exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="rounded px-2 py-0.5 font-mono text-[10px] text-[#64748B] bg-[#F1F3F8] border border-[#E2E8F0]">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Achievements */}
                <ul className="space-y-2 ml-3 border-l border-[#E2E8F0] pl-4">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="text-[11px] md:text-[12px] text-[#475569] leading-relaxed relative">
                      <span className="absolute left-[-10px] top-0 text-[#4F46E5] font-mono">▸</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <span className="w-px h-8 bg-[#4F46E5]" />
            <h2 className="text-xl md:text-2xl font-light tracking-tight text-[#1E293B]">Selected Engineering Work</h2>
          </div>
          <div className="space-y-6">
            {projects.map((project, idx) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: sectionTransitionDuration, delay: 0.1 * (idx + 1), ease: [0.25, 0.46, 0.45, 0.94] }}
                className="p-5 md:p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/50 hover:border-[#CBD5E1] transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div>
                    <p className="text-lg md:text-xl font-light tracking-tight text-[#1E293B]">{project.name}</p>
                    <p className="text-base text-[#64748B] font-light mt-0.5">{project.tagline}</p>
                  </div>
                  <div className="text-right md:text-left flex-shrink-0">
                    <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">{project.period}</p>
                  </div>
                </div>
                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="rounded border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[8px] text-[#64748B] hover:border-[#CBD5E1] hover:text-[#4F46E5] transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <ul className="space-y-2 ml-4 border-l border-[#E2E8F0] pl-4">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-[#64748B] font-light leading-relaxed relative">
                      <span className="absolute left-[-12px] top-0.5 text-[#4F46E5] font-mono">▸</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <span className="w-px h-8 bg-[#4F46E5]" />
            <h2 className="text-xl md:text-2xl font-light tracking-tight text-[#1E293B]">Education</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 p-5 md:p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/50">
            <div className="space-y-3">
              <div>
                <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-1">Degree</p>
                <p className="text-lg md:text-xl font-light text-[#1E293B]">{education.degree}, {education.field}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-1">University</p>
                <p className="text-lg md:text-xl font-light text-[#1E293B]">{education.university}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-1">College</p>
                <p className="text-base text-[#64748B] font-light">{education.college}</p>
              </div>
            </div>
            <div className="space-y-3 text-right md:text-left">
              <div>
                <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-1">Expected Completion</p>
                <p className="text-lg md:text-xl font-light text-[#1E293B]">{education.expected}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-1">CGPA</p>
                <p className="text-2xl md:text-3xl font-light text-[#4F46E5] tracking-tight">{education.cgpa}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <span className="w-px h-8 bg-[#4F46E5]" />
            <h2 className="text-xl md:text-2xl font-light tracking-tight text-[#1E293B]">Achievements</h2>
          </div>
          <div className="space-y-4">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: sectionTransitionDuration, delay: 0.1 * (idx + 1), ease: [0.25, 0.46, 0.45, 0.94] }}
                className="p-5 md:p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/50"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                  <div>
                    <p className="text-lg md:text-xl font-light tracking-tight text-[#1E293B]">{achievement.title}</p>
                    <p className="text-base text-[#64748B] font-light mt-0.5">{achievement.event}</p>
                  </div>
                  <div className="text-right md:text-left flex-shrink-0">
                    <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">{achievement.date}</p>
                  </div>
                </div>
                <p className="text-sm text-[#64748B] font-light leading-relaxed">{achievement.details}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <span className="w-px h-8 bg-[#4F46E5]" />
            <h2 className="text-xl md:text-2xl font-light tracking-tight text-[#1E293B]">Technical Skills</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: "Languages", items: skills.languages },
              { label: "Frontend", items: skills.frontend },
              { label: "Backend & Data", items: skills.backend },
              { label: "Infrastructure", items: skills.infrastructure },
              { label: "AI", items: skills.ai },
              { label: "Core", items: skills.core }
            ].map((category, idx) => (
              <motion.div
                key={category.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.4, delay: 0.05 * (idx + 1), ease: [0.25, 0.46, 0.45, 0.94] }}
                className="p-4 md:p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/50"
              >
                <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase mb-3">{category.label}</p>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="text-sm text-[#64748B] font-light flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]/30" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* DOCUMENT FOOTER */}
      <div className="border-t border-[#E2E8F0] p-8 md:p-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-lg md:text-xl tracking-tight text-[#1E293B]">{name} / END OF DOCUMENT</p>
            <p className="font-mono text-[10px] text-[#94A3B8] tracking-widest uppercase">Generated from portfolio dossier</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-sm text-[#64748B] font-light hover:text-[#4F46E5] transition-colors">
              <GithubIcon className="group-hover:translate-x-[2px] transition-transform" />
              GitHub
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-sm text-[#64748B] font-light hover:text-[#4F46E5] transition-colors">
              <LinkedinIcon className="group-hover:translate-x-[2px] transition-transform" />
              LinkedIn
            </a>
            <a href={`mailto:${email}`} className="group inline-flex items-center gap-1.5 text-sm text-[#64748B] font-light hover:text-[#4F46E5] transition-colors">
              <Mail size={16} className="group-hover:translate-x-[2px] transition-transform" />
              Email
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}