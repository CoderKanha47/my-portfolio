"use client";

import { motion } from "framer-motion";

export function ProjectsHero() {
  return (
    <section className="relative z-10 pt-28 md:pt-36 pb-16 md:pb-20 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-4xl"
        >
          <span className="inline-block font-mono text-sm md:text-base tracking-[0.3em] text-[#64748B] uppercase mb-5 md:mb-7">
            02 / SELECTED WORK
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight text-[#1E293B] leading-[1.02] mb-6 md:mb-8">
            Things I&apos;ve built.
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-[#64748B] font-light leading-relaxed max-w-2xl">
            An evolving collection of products, experiments and engineering projects built around solving real-world problems.
          </p>
        </motion.div>
      </div>
    </section>
  );
}