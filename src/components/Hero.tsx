"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ReactTyped } from "react-typed";
import Marquee from "react-fast-marquee";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Sparkles } from "lucide-react";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "FastAPI",
  "Firebase",
  "MySQL",
  "Gemini API",
  "Vercel",
];

/* ---------------------------------------------------------------- */
/*  aditya.runtime — interactive system map                          */
/* ---------------------------------------------------------------- */

interface RuntimeNode {
  id: string;
  label: string;
  type: "root" | "category" | "tech" | "project";
  x: number;
  y: number;
  description: string;
  href?: string;
}

// Coordinates pulled in from the edges (was 8/91) so long labels
// like "Next.js", "BullMQ", "FinIntel" have room to breathe without
// being clipped by the container's overflow-hidden.
const NODES: RuntimeNode[] = [
  {
    id: "aditya",
    label: "ADITYA",
    type: "root",
    x: 50,
    y: 48,
    description: "Full Stack + AI Developer building intelligent software systems.",
  },

  {
    id: "ai",
    label: "AI / ML",
    type: "category",
    x: 25,
    y: 25,
    description: "AI applications, NLP, LLMs, RAG and machine learning.",
  },
  {
    id: "fullstack",
    label: "FULL STACK",
    type: "category",
    x: 75,
    y: 25,
    description: "Modern full-stack applications using React, Next.js and TypeScript.",
  },
  {
    id: "backend",
    label: "BACKEND",
    type: "category",
    x: 25,
    y: 74,
    description: "APIs, databases, asynchronous processing and scalable services.",
  },
  {
    id: "systems",
    label: "SYSTEMS",
    type: "category",
    x: 75,
    y: 74,
    description: "Queues, realtime systems, distributed workflows and architecture.",
  },

  {
    id: "gemini",
    label: "Gemini",
    type: "tech",
    x: 12,
    y: 39,
    description: "Used for AI-powered generation, analysis and intelligent workflows.",
  },
  {
    id: "pytorch",
    label: "PyTorch",
    type: "tech",
    x: 35,
    y: 15,
    description: "Used for machine learning and NLP experimentation.",
  },
  {
    id: "nextjs",
    label: "Next.js",
    type: "tech",
    x: 88,
    y: 39,
    description: "Used for modern full-stack web applications.",
  },
  {
    id: "typescript",
    label: "TypeScript",
    type: "tech",
    x: 65,
    y: 13,
    description: "Used for type-safe frontend and backend development.",
  },
  {
    id: "fastapi",
    label: "FastAPI",
    type: "tech",
    x: 12,
    y: 87,
    description: "Used for high-performance Python APIs and AI services.",
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    type: "tech",
    x: 35,
    y: 90,
    description: "Used for structured application and transactional data.",
  },
  {
    id: "bullmq",
    label: "BullMQ",
    type: "tech",
    x: 88,
    y: 87,
    description: "Used for asynchronous background job processing.",
  },
  {
    id: "socket",
    label: "Socket.IO",
    type: "tech",
    x: 65,
    y: 91,
    description: "Used for realtime communication and progress updates.",
  },

  {
    id: "veda",
    label: "Veda AI",
    type: "project",
    x: 50,
    y: 16,
    description:
      "AI assessment platform with queues, realtime updates, PDF processing and AI workflows.",
    href: "#projects",
  },
  {
    id: "nexus",
    label: "Nexus Insights",
    type: "project",
    x: 50,
    y: 82,
    description: "AI-powered business intelligence and startup analysis platform.",
    href: "#projects",
  },
  {
    id: "pipeline",
    label: "AI Pipeline",
    type: "project",
    x: 17,
    y: 58,
    description: "Production-style backend architecture for asynchronous AI transaction processing.",
    href: "#projects",
  },
  {
    id: "finintel",
    label: "FinIntel",
    type: "project",
    x: 83,
    y: 58,
    description: "Team-built financial intelligence project combining machine learning and financial NLP.",
    href: "https://github.com/aadityaa29/FinIntel-Engine-fork",
  },
];

const CONNECTIONS: [string, string][] = [
  ["aditya", "ai"],
  ["aditya", "fullstack"],
  ["aditya", "backend"],
  ["aditya", "systems"],

  ["ai", "gemini"],
  ["ai", "pytorch"],
  ["ai", "veda"],
  ["ai", "nexus"],

  ["fullstack", "nextjs"],
  ["fullstack", "typescript"],
  ["fullstack", "veda"],
  ["fullstack", "nexus"],

  ["backend", "fastapi"],
  ["backend", "postgres"],
  ["backend", "pipeline"],

  ["systems", "bullmq"],
  ["systems", "socket"],
  ["systems", "pipeline"],
  ["systems", "veda"],
  ["systems", "finintel"],

  ["veda", "gemini"],
  ["veda", "bullmq"],
  ["veda", "socket"],

  ["nexus", "gemini"],
  ["nexus", "nextjs"],

  ["pipeline", "fastapi"],
  ["pipeline", "postgres"],

  ["finintel", "pytorch"],
];

function SystemMap() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<RuntimeNode | null>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const connectedNodes = new Set<string>();
  if (activeNode) {
    connectedNodes.add(activeNode);
    CONNECTIONS.forEach(([from, to]) => {
      if (from === activeNode) connectedNodes.add(to);
      if (to === activeNode) connectedNodes.add(from);
    });
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || reduceMotion) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const getNodeTransform = (node: RuntimeNode) => {
    if (node.type === "root" || reduceMotion) {
      return "translate(-50%, -50%)";
    }
    const dx = mouse.x - node.x;
    const dy = mouse.y - node.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const influence = Math.max(0, 1 - distance / 45);
    const offsetX = dx * influence * 0.08;
    const offsetY = dy * influence * 0.08;
    return `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setMouse({ x: 50, y: 50 });
        setActiveNode(null);
      }}
      className="relative h-[560px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0C]"
    >
      {/* header */}
      <div className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#0A0A0C]/60 px-5 py-4 backdrop-blur-md">
        <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#8B9098]">
          aditya.runtime
        </span>
        <span className="flex items-center gap-2 font-[var(--font-mono)] text-[9px] uppercase tracking-widest text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          online
        </span>
      </div>

      {/* background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "42px 42px",
        }}
      />

      {/* mouse glow */}
      {!reduceMotion && (
        <motion.div
          className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-[#FF5A2B]/[0.05] blur-[80px]"
          animate={{ left: `${mouse.x}%`, top: `${mouse.y}%` }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          style={{ transform: "translate(-50%, -50%)" }}
        />
      )}

      {/* connections */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {CONNECTIONS.map(([fromId, toId], index) => {
          const from = NODES.find((n) => n.id === fromId);
          const to = NODES.find((n) => n.id === toId);
          if (!from || !to) return null;
          const active = activeNode === fromId || activeNode === toId;

          return (
            <g key={`${fromId}-${toId}`}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={active ? "rgba(255,90,43,0.85)" : "rgba(255,255,255,0.12)"}
                strokeWidth={active ? "0.5" : "0.25"}
                vectorEffect="non-scaling-stroke"
              />
              {!reduceMotion && (
                <motion.circle
                  r={active ? 0.7 : 0.45}
                  fill={active ? "#FF5A2B" : "#6B6F76"}
                  initial={{ opacity: 0, cx: from.x, cy: from.y }}
                  animate={{
                    opacity: [0, 1, 0],
                    cx: [from.x, to.x],
                    cy: [from.y, to.y],
                  }}
                  transition={{
                    duration: active ? 1.2 : 3,
                    repeat: Infinity,
                    delay: index * 0.12,
                    ease: "linear",
                  }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* nodes */}
      {NODES.map((node, index) => {
        const isConnected = connectedNodes.has(node.id);
        const isDimmed = activeNode !== null && !isConnected;
        const isActive = activeNode === node.id;

        return (
          <motion.button
            key={node.id}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: isDimmed ? 0.18 : 1,
              scale: isActive || isConnected ? 1.08 : 1,
            }}
            transition={{ delay: index * 0.035, duration: 0.35 }}
            whileHover={{ scale: 1.12 }}
            onMouseEnter={() => setActiveNode(node.id)}
            onClick={() => {
              if (node.href) {
                if (node.href.startsWith("#")) {
                  document.querySelector(node.href)?.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.open(node.href, "_blank", "noopener,noreferrer");
                }
                return;
              }
              setSelectedNode(node);
            }}
            className={`absolute z-20 flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap font-[var(--font-mono)] transition-all duration-300 ${
              node.type === "root"
                ? "h-20 w-20 rounded-full border border-[#FF5A2B] bg-[#FF5A2B]/10 text-[#FF5A2B] shadow-[0_0_35px_rgba(255,90,43,0.25)]"
                : node.type === "category"
                ? "h-9 rounded-full border border-[#FF5A2B]/30 bg-white/[0.03] px-4 text-[#FF5A2B] hover:border-[#FF5A2B]"
                : node.type === "project"
                ? "h-8 rounded-full border border-white/25 bg-white/[0.03] px-4 text-[#F3F2EE] hover:border-[#FF5A2B] hover:text-[#FF5A2B]"
                : "h-7 rounded-full border border-white/10 bg-[#0A0A0C] px-3 text-[#6B6F76] hover:border-[#FF5A2B]/60 hover:text-[#FF5A2B]"
            }`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: getNodeTransform(node),
            }}
          >
            {node.type === "root" ? (
              <div className="flex flex-col items-center">
                <Sparkles size={15} className="mb-1" />
                <span className="text-[9px] font-bold tracking-[0.2em]">ADITYA</span>
              </div>
            ) : (
              <span
                className={`font-semibold ${
                  node.type === "tech" ? "text-[8px]" : "text-[9px]"
                }`}
              >
                {node.label}
              </span>
            )}
          </motion.button>
        );
      })}

      {/* info card */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-5 left-5 z-40 w-[260px] rounded-2xl border border-white/10 bg-[#0A0A0C]/95 p-4 text-left shadow-2xl backdrop-blur-xl"
          >
            <button
              onClick={() => setSelectedNode(null)}
              className="absolute right-3 top-3 text-[#6B6F76] hover:text-[#FF5A2B]"
              aria-label="Close"
            >
              ×
            </button>
            <p className="font-[var(--font-mono)] text-sm font-semibold text-[#FF5A2B]">
              {selectedNode.label}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#8B9098]">
              {selectedNode.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* footer hint */}
      <div className="absolute bottom-4 right-5 z-30 font-[var(--font-mono)] text-[8px] uppercase tracking-wider text-[#6B6F76]">
        hover to trace · click to explore
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/*  Hero                                                              */
/* ---------------------------------------------------------------- */

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="hero"
      className={`${display.variable} ${body.variable} ${mono.variable} relative overflow-hidden bg-[#0A0A0C] text-[#F3F2EE]`}
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,90,43,0.07),transparent_60%)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-16 px-6 pb-20 pt-28 lg:grid-cols-[1fr_1fr] lg:px-10 lg:pt-32">
        {/* LEFT */}
        <div>
          <motion.div
            {...fadeUp(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#8B9098]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to work · JIIT &apos;27
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="font-[var(--font-display)] text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="relative inline-block text-[#FF5A2B]">
              Aditya
              <motion.svg
                viewBox="0 0 200 12"
                className="absolute -bottom-2 left-0 h-3 w-full"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M2 8 C 50 2, 150 2, 198 8"
                  stroke="#FF5A2B"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.6, ease: "easeInOut" }}
                />
              </motion.svg>
            </span>
            <br />
            I build software that thinks.
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#B4B8BF]"
          >
            Computer science student at JIIT shipping production software —
            fintech tooling at <span className="text-[#F3F2EE]">Zamp</span>,
            and AI features people actually use. Currently exploring
            infrastructure for independent professionals.
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-8 max-w-md overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm"
          >
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 font-[var(--font-mono)] text-[11px] text-[#6B6F76]">
                aditya.sh
              </span>
            </div>
            <div className="px-4 py-4 font-[var(--font-mono)] text-sm text-[#B4B8BF]">
              <ReactTyped
                strings={[
                  "$ whoami → full-stack + AI developer",
                  "$ status → open to internships and freelance",
                  "$ stack --top → next.js, typescript, python, fastapi",
                ]}
                typeSpeed={38}
                backSpeed={18}
                backDelay={1400}
                loop
                cursorChar="▊"
                className="text-[#FF5A2B]"
              />
            </div>
          </motion.div>

          <motion.div
            {...fadeUp(0.32)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button
              asChild
              className="h-12 rounded-lg bg-[#FF5A2B] px-6 font-medium text-[#0A0A0C] hover:bg-[#FF7A50] focus-visible:ring-2 focus-visible:ring-[#FF5A2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
            >
              <a href="#projects" className="group flex items-center gap-2">
                View Projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-lg border-white/15 bg-transparent px-6 font-medium text-[#F3F2EE] hover:bg-white/5 hover:text-[#F3F2EE]"
            >
              <a href="#contact">Hire Me</a>
            </Button>
          </motion.div>
        </div>

        {/* RIGHT — aditya.runtime */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden w-full lg:block"
        >
          <SystemMap />
        </motion.div>
      </div>

      {/* stack ticker */}
      <div className="relative z-10 border-t border-white/10 bg-white/[0.02] py-3">
        <Marquee speed={40} gradient={false} pauseOnHover>
          {STACK.map((tech) => (
            <span
              key={tech}
              className="mx-4 flex items-center font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#6B6F76] transition-colors hover:text-[#FF5A2B]"
            >
              {tech}
              <span className="ml-4 text-[#3A3D42]">•</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}