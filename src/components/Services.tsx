"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Code,
  Server,
  Rocket,
  ArrowUpRight,
  Send,
  Search,
  PenTool,
  Hammer,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

interface Service {
  icon: any;
  title: string;
  desc: string;
  details: string;
  bestFor: string;
  tools: string[];
}

const services: Service[] = [
  {
    icon: Brain,
    title: "AI Integration",
    desc: "Adding real intelligence to products — not a chatbot bolted on, but AI woven into the workflow.",
    details:
      "I integrate LLMs, ML models, and AI APIs like Gemini into applications so they can generate, classify, summarize, or recommend — with proper error handling, rate limits, and fallback states, not just a happy-path demo.",
    bestFor: "Products that need generation, search, or decisioning built on top of user or business data.",
    tools: ["Gemini API", "FastAPI", "Python", "Vector Search", "Firebase"],
  },
  {
    icon: Code,
    title: "Full-Stack Development",
    desc: "End-to-end web applications — interface, auth, data, and deployment as one coherent system.",
    details:
      "I build complete applications with Next.js and TypeScript on the frontend, Node.js or FastAPI on the backend, and Firebase or PostgreSQL for data — architected so the pieces stay easy to reason about as the product grows.",
    bestFor: "New products that need to go from zero to a working, deployable app.",
    tools: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    desc: "Reliable APIs, dashboards, and data layers built to hold up once real users show up.",
    details:
      "I design REST APIs, admin dashboards, and backend logic with an eye on data integrity, auth, and performance — including async processing and queues when a request shouldn't block the response.",
    bestFor: "Existing products that need a backend rebuilt, extended, or made production-ready.",
    tools: ["FastAPI", "PostgreSQL", "Prisma", "MySQL", "REST"],
  },
  {
    icon: Rocket,
    title: "Deployment & Performance",
    desc: "Getting a build out of localhost and into something fast, monitored, and actually live.",
    details:
      "I handle deployment pipelines on Vercel or similar platforms, plus performance passes — load speed, SEO basics, and security fundamentals — so a finished build doesn't stall out before launch.",
    bestFor: "Projects that are built but not yet shipped, or need a performance pass before launch.",
    tools: ["Vercel", "CI/CD", "Docker", "Lighthouse", "Cloudflare"],
  },
];

const PROCESS = [
  {
    icon: Search,
    step: "01",
    title: "Understand",
    desc: "Scope the actual problem before touching a single line of code.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    desc: "Plan the architecture and interface so it stays simple to extend.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Build",
    desc: "Ship in small, working increments — not one giant reveal.",
  },
  {
    icon: CheckCircle2,
    step: "04",
    title: "Ship & Support",
    desc: "Deploy, monitor, and stay reachable after launch.",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const activeService = services[active];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0A0A0C] py-28 text-[#F3F2EE]"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_100%,rgba(255,90,43,0.055),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-4 flex items-center justify-center gap-2 font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#8B9098]"
        >
          <span className="text-[#FF5A2B]">//</span>
          what I offer
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          viewport={{ once: true }}
          className="text-center font-[var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl"
        >
          Where I Can <span className="text-[#FF5A2B]">Help</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-[#8B9098]"
        >
          Whether you&apos;re hiring for a role or bringing on someone for a
          project — here&apos;s the kind of work I take on, and how I
          approach it.
        </motion.p>

        {/* ================= EXPLORER ================= */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* LEFT — service list */}
          <div className="space-y-2">
            {services.map((service, i) => {
              const isActive = active === i;
              return (
                <motion.button
                  key={service.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  viewport={{ once: true }}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[#FF5A2B]/40 bg-[#FF5A2B]/[0.06]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.035]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceActiveBar"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute left-0 top-0 h-full w-[3px] bg-[#FF5A2B]"
                    />
                  )}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                      isActive
                        ? "bg-[#FF5A2B]/15 text-[#FF5A2B]"
                        : "bg-white/[0.04] text-[#8B9098] group-hover:text-[#F3F2EE]"
                    }`}
                  >
                    <service.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-[var(--font-display)] text-base font-semibold transition-colors duration-300 ${
                        isActive ? "text-[#FF5A2B]" : "text-[#F3F2EE]"
                      }`}
                    >
                      {service.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#6B6F76]">
                      {service.desc}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                      isActive
                        ? "translate-x-0 text-[#FF5A2B] opacity-100"
                        : "-translate-x-1 text-[#6B6F76] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </motion.button>
              );
            })}

            {/* CTA sits under the list on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: true }}
              className="hidden rounded-xl border border-white/10 bg-white/[0.02] p-5 lg:block"
            >
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
                open to
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B4B8BF]">
                Internships, freelance builds, and collaborations where I can
                own real scope — not just tickets.
              </p>
              <Link
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#FF5A2B] transition-colors hover:text-[#FF7A50]"
              >
                Get in touch <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </div>

          {/* RIGHT — detail panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm"
          >
            <div className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 font-[var(--font-mono)] text-[11px] text-[#6B6F76]">
                service.detail
              </span>
            </div>

            <div className="relative min-h-[420px] p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FF5A2B]/10">
                    <activeService.icon className="h-6 w-6 text-[#FF5A2B]" />
                  </div>

                  <h3 className="font-[var(--font-display)] text-2xl font-semibold text-[#F3F2EE]">
                    {activeService.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#B4B8BF]">
                    {activeService.details}
                  </p>

                  <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
                      best for
                    </p>
                    <p className="mt-1.5 text-sm text-[#8B9098]">
                      {activeService.bestFor}
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="mb-3 font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
                      typically involves
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeService.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-[var(--font-mono)] text-[10px] text-[#B4B8BF] transition-colors hover:border-[#FF5A2B]/30 hover:text-[#F3F2EE]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="#contact"
                    className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#FF5A2B] px-5 py-2.5 text-sm font-medium text-[#0A0A0C] transition-all hover:bg-[#FF7A50]"
                  >
                    <Send size={15} />
                    Discuss a project
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* mobile CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-5 lg:hidden"
          >
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
              open to
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#B4B8BF]">
              Internships, freelance builds, and collaborations where I can
              own real scope — not just tickets.
            </p>
            <Link
              href="#contact"
              className="mt-4 inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#FF5A2B] transition-colors hover:text-[#FF7A50]"
            >
              Get in touch <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* ================= PROCESS STRIP ================= */}
        <div className="mt-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-8 text-center font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#6B6F76]"
          >
            // how a project usually goes
          </motion.p>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative bg-[#0A0A0C] p-6 transition-colors duration-300 hover:bg-white/[0.02]"
              >
                <span className="font-[var(--font-mono)] text-[11px] text-[#FF5A2B]/60">
                  {step.step}
                </span>
                <div className="mt-4 flex items-center gap-2.5">
                  <step.icon className="h-4 w-4 text-[#FF5A2B]" />
                  <h4 className="font-semibold text-[#F3F2EE]">{step.title}</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#8B9098]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}