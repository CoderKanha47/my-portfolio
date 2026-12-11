"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ExpandedSectionProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  index: string;
  children: React.ReactNode;
}

export function ExpandedSection({ isOpen, onClose, title, index, children }: ExpandedSectionProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative z-20 w-full md:col-span-3 mt-6"
        >
          <div className="rounded-2xl border border-[#E2E8F0] bg-white/95 backdrop-blur-xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.08),0_0_40px_rgba(79,70,229,0.1)]">
            {/* Header bar */}
            <div className="flex items-center justify-between px-6 md:px-8 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]/50">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-[#94A3B8] tracking-widest font-light">
                  {index}
                </span>
                <h3 className="text-xl md:text-2xl font-light tracking-tight text-[#1E293B]">
                  {title}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-[#94A3B8] hover:text-[#1E293B] hover:bg-[#E2E8F0] transition-all duration-200"
                aria-label={`Close ${title}`}
              >
                <X size={20} />
              </button>
            </div>

            {/* Content area - full width */}
            <div className="p-6 md:p-8">
              {children}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}