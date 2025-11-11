"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileDown } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);

      const sections = navItems.map((item) => document.querySelector(item.href));
      let currentSection = "hero";

      sections.forEach((section) => {
        if (section) {
          const offsetTop = (section as HTMLElement).offsetTop - 120;
          const offsetBottom = offsetTop + (section as HTMLElement).offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            currentSection = (section as HTMLElement).id;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      role="navigation"
      aria-label="Main Navigation"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-slate-950/85 backdrop-blur-xl border-b border-slate-800 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        {/* ===== LOGO ===== */}
        <Link
          href="#hero"
          className="group flex items-center gap-2 text-xl md:text-2xl font-semibold tracking-wide"
          aria-label="Go to homepage"
        >
          <motion.span
            whileHover={{ rotate: 5, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-sky-400"
          >
            &lt;
          </motion.span>
          <span className="text-white group-hover:text-sky-400 transition-colors duration-300">
            Aditya<span className="text-sky-400">Pachouri</span>
          </span>
          <motion.span
            whileHover={{ rotate: -5, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-sky-400"
          >
            /&gt;
          </motion.span>
        </Link>

        {/* ===== DESKTOP MENU ===== */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-sky-400"
                    : "text-slate-300 hover:text-sky-400"
                }`}
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-sky-400 rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Resume Button */}
          <Link
            href="/adityapachouriresume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 flex items-center gap-2 border border-sky-400 text-sky-400 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-sky-500/10 hover:shadow-sky-400/30 transition-all"
          >
            <FileDown size={16} />
            Resume
          </Link>

          {/* Hire Me Button */}
          <Link
            href="#contact"
            className="ml-2 bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950 px-4 py-2 rounded-lg font-semibold text-sm shadow hover:shadow-sky-400/30 transition-all"
          >
            Hire Me
          </Link>
        </div>

        {/* ===== MOBILE MENU BUTTON ===== */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-sky-400 transition"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* ===== MOBILE MENU ===== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 py-5 shadow-lg"
          >
            <div className="flex flex-col items-center space-y-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-base font-medium transition-colors ${
                      isActive
                        ? "text-sky-400"
                        : "text-slate-300 hover:text-sky-400"
                    }`}
                    aria-label={`Go to ${item.label} section`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Resume (Mobile) */}
              <a
                href="/adityapachouriresume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="border border-sky-400 text-sky-400 px-5 py-2 rounded-lg font-semibold text-sm hover:bg-sky-500/10 hover:shadow-sky-400/30 transition-all flex items-center gap-2"
              >
                <FileDown size={16} />
                Resume
              </a>

              {/* Hire Me (Mobile) */}
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950 px-5 py-2 rounded-lg font-semibold text-sm shadow hover:shadow-sky-400/30 transition-all"
              >
                Hire Me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
