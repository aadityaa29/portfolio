"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileDown } from "lucide-react";
import Link from "next/link";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);

      const sections = NAV_ITEMS.map((item) => document.querySelector(item.href));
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
      className={`${display.variable} ${mono.variable} fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "border-b border-white/10 bg-[#0A0A0C]/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        {/* ===== LOGO ===== */}
        <Link
          href="#hero"
          className="group flex items-center gap-1 font-[var(--font-display)] text-xl font-semibold tracking-wide text-[#F3F2EE] md:text-2xl"
          aria-label="Go to homepage"
        >
          <motion.span
            whileHover={{ rotate: 5, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-[#FF5A2B]"
          >
            &lt;
          </motion.span>
          <span className="transition-colors duration-300 group-hover:text-[#FF5A2B]">
            Aditya<span className="text-[#FF5A2B]">Pachouri</span>
          </span>
          <motion.span
            whileHover={{ rotate: -5, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-[#FF5A2B]"
          >
            /&gt;
          </motion.span>
        </Link>

        {/* ===== DESKTOP MENU ===== */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-[var(--font-mono)] text-xs uppercase tracking-widest transition-colors ${
                  isActive ? "text-[#FF5A2B]" : "text-[#8B9098] hover:text-[#FF5A2B]"
                }`}
                aria-label={`Navigate to ${item.label}`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute -bottom-1.5 left-0 h-[2px] w-full rounded-full bg-[#FF5A2B]"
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
            className="ml-4 flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 font-[var(--font-mono)] text-xs font-medium uppercase tracking-widest text-[#F3F2EE] transition-all hover:border-[#FF5A2B] hover:text-[#FF5A2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
          >
            <FileDown size={14} />
            Resume
          </Link>

          {/* Hire Me Button */}
          <Link
            href="#contact"
            className="ml-2 rounded-lg bg-[#FF5A2B] px-4 py-2 font-[var(--font-mono)] text-xs font-medium uppercase tracking-widest text-[#0A0A0C] transition-all hover:bg-[#FF7A50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
          >
            Hire Me
          </Link>
        </div>

        {/* ===== MOBILE MENU BUTTON ===== */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#8B9098] transition hover:text-[#FF5A2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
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
            className="border-t border-white/10 bg-[#0A0A0C]/95 py-5 shadow-lg backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col items-center gap-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-[var(--font-mono)] text-sm uppercase tracking-widest transition-colors ${
                      isActive ? "text-[#FF5A2B]" : "text-[#8B9098] hover:text-[#FF5A2B]"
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
                className="flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2 font-[var(--font-mono)] text-xs font-medium uppercase tracking-widest text-[#F3F2EE] transition-all hover:border-[#FF5A2B] hover:text-[#FF5A2B]"
              >
                <FileDown size={14} />
                Resume
              </a>

              {/* Hire Me (Mobile) */}
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-[#FF5A2B] px-5 py-2 font-[var(--font-mono)] text-xs font-medium uppercase tracking-widest text-[#0A0A0C] transition-all hover:bg-[#FF7A50]"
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