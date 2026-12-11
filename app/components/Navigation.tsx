"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface NavigationProps {
  className?: string;
}

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/project", label: "PROJECTS" },
  { href: "/resume", label: "RESUME" },
  { href: "/contact", label: "CONTACT" },
];

export function Navigation({ className = "" }: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-50 bg-[#F1F3F8]/95 backdrop-blur-md border-b border-[#E2E8F0] ${className}`}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link
            href="/"
            className="font-mono text-lg md:text-xl font-medium tracking-tight text-[#1E293B] hover:text-[#4F46E5] transition-colors duration-200 flex items-center gap-2"
            aria-label="Kanha Dev - Home"
          >
            <span className="text-[#1E293B]">KANHA</span>
            <span className="text-[#4F46E5] text-sm opacity-70">.DEV</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium tracking-wide transition-all duration-200 rounded-lg relative overflow-hidden ${
                    isActive
                      ? "text-[#4F46E5] bg-[#4F46E5]/8"
                      : "text-[#475569] hover:text-[#1E293B] hover:bg-[#1E293B]/5"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4F46E5]"
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="md:hidden flex items-center">
            <button
              className="p-2 rounded-lg text-[#475569] hover:text-[#1E293B] hover:bg-[#1E293B]/5 transition-colors"
              aria-label="Open menu"
              aria-expanded="false"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}