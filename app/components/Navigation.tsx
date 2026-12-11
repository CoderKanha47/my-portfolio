"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close menu on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Close menu when clicking a link
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  // Handle click outside drawer (on backdrop only)
  const handleBackdropClick = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  return (
    <>
      {/* Main Nav Bar - Sticky */}
      <nav
        className={`sticky top-0 left-0 right-0 z-50 bg-[#F1F3F8]/95 backdrop-blur-md border-b border-[#E2E8F0] ${className}`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/"
              className="font-mono text-lg md:text-xl font-medium tracking-tight text-[#1E293B] hover:text-[#4F46E5] transition-colors duration-200 flex items-center gap-2"
              aria-label="Kiran - Home"
            >
              <span className="text-[#1E293B]">KIRAN</span>
            </Link>

            {/* Desktop Navigation */}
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

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                ref={buttonRef}
                onClick={toggleMenu}
                className="p-2 rounded-lg text-[#475569] hover:text-[#1E293B] hover:bg-[#1E293B]/5 transition-colors"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu-drawer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {isMenuOpen ? (
                    <>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </>
                  ) : (
                    <>
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer - Rendered OUTSIDE the nav to avoid positioning constraints */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-40 md:hidden"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
          >
            {/* Backdrop - catches clicks outside drawer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Drawer Panel - Fixed position, slides from right */}
            <motion.div
              ref={drawerRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white border-l border-[#E2E8F0] shadow-[0_0_40px_rgba(0,0,0,0.15)] flex flex-col z-50"
              onClick={(e) => e.stopPropagation()} // Prevent backdrop click when clicking inside drawer
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 border-b border-[#E2E8F0] flex-shrink-0">
                <span id="mobile-menu-title" className="font-mono text-lg font-medium text-[#1E293B]">MENU</span>
                <button
                  onClick={toggleMenu}
                  className="p-2 rounded-lg text-[#475569] hover:text-[#1E293B] hover:bg-[#1E293B]/5 transition-colors"
                  aria-label="Close menu"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 py-4 px-4 overflow-y-auto">
                <ul className="space-y-1" role="list">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={handleLinkClick}
                          className={`block px-4 py-3 rounded-lg text-base font-medium tracking-wide transition-colors ${
                            isActive
                              ? "text-[#4F46E5] bg-[#4F46E5]/8"
                              : "text-[#475569] hover:text-[#1E293B] hover:bg-[#1E293B]/5"
                          }`}
                          aria-current={isActive ? "page" : undefined}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-[#E2E8F0] flex-shrink-0">
                <p className="font-mono text-xs text-[#94A3B8] tracking-widest uppercase text-center">
                  KIRAN / PORTFOLIO
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}