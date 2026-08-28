"use client";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FileDown,
  Code2,
  Cpu,
  Brain,
  Database,
  Rocket,
  Layers3,
  Workflow,
  Sparkles,
  ArrowUpRight,
  Clock,
  Radio,
} from "lucide-react";

interface Skill {
  icon: any;
  title: string;
  tagline: string;
  points: string[];
}

const CORE_SKILLS: Skill[] = [
  {
    icon: Layers3,
    title: "Product Engineering",
    tagline: "Idea → shipped product",
    points: [
      "Interfaces, auth, APIs, databases and deployment — end to end",
      "Comfortable owning a feature from design to production",
      "Care about usability as much as the code underneath it",
    ],
  },
  {
    icon: Brain,
    title: "AI-Native Development",
    tagline: "LLMs as infrastructure, not garnish",
    points: [
      "Integrate LLMs, ML models and NLP pipelines into real workflows",
      "Design around latency, cost and failure modes of AI calls",
      "Build automation that removes work, not just generates text",
    ],
  },
  {
    icon: Workflow,
    title: "Backend & Architecture",
    tagline: "Systems that stay reliable",
    points: [
      "APIs, queues, realtime layers and async data flows",
      "Design for observability — logging, retries, graceful failure",
      "Keep systems debuggable as complexity grows",
    ],
  },
  {
    icon: Cpu,
    title: "From Idea → Product",
    tagline: "Rough concept to deployable build",
    points: [
      "Prototype fast, then harden into something production-grade",
      "Bias toward shipping over endless polishing",
      "Treat engineering quality as part of the user experience",
    ],
  },
];

const BUILD_HISTORY = [
  {
    icon: Rocket,
    label: "NOW",
    title: "Building AI-powered products",
    desc: "Currently focused on full-stack AI systems involving LLM workflows, realtime applications, background processing, and intelligent automation.",
  },
  {
    icon: Code2,
    label: "2025",
    title: "Full-Stack Development",
    desc: "Worked on production-oriented web applications using Next.js, React, TypeScript, Firebase, Node.js, and modern frontend tooling.",
  },
  {
    icon: Database,
    label: "2025",
    title: "Backend & API Engineering",
    desc: "Expanded into FastAPI, database design, authentication, API architecture, asynchronous processing, and deployment workflows.",
  },
  {
    icon: Sparkles,
    label: "2025 →",
    title: "Exploring AI beyond the chatbot",
    desc: "Started building AI systems that do more than generate text — combining models with databases, APIs, documents, workflows, and real user interfaces.",
  },
];

const PRINCIPLES = [
  {
    text: "Build things that are actually useful.",
    detail: "Novelty wears off. Utility compounds.",
  },
  {
    text: "Keep the architecture understandable.",
    detail: "Clever code is a liability six months later.",
  },
  {
    text: "Use AI where it creates real leverage.",
    detail: "Not everything needs a model bolted on.",
  },
  {
    text: "Care about the experience, not just the code.",
    detail: "Users feel the product, not the stack.",
  },
];

/* ------------------------------------------------------------------ */
/*  Live status strip                                                  */
/* ------------------------------------------------------------------ */
function StatusStrip() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    update();
    const interval = setInterval(update, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto flex w-fit flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#8B9098] backdrop-blur-sm">
      <span className="flex items-center gap-1.5">
        <Radio className="h-3 w-3 text-emerald-400" />
        <span className="text-emerald-400">available</span> for work
      </span>
      <span className="hidden h-3 w-px bg-white/10 sm:block" />
      <span className="hidden items-center gap-1.5 sm:flex">
        <Clock className="h-3 w-3 text-[#6B6F76]" />
        {time ?? "--:--"} IST
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tabbed focus panel                                                 */
/* ------------------------------------------------------------------ */
function FocusTabs() {
  const [active, setActive] = useState(0);
  const activeSkill = CORE_SKILLS[active];

  return (
    <div className="p-8">
      <h3 className="mb-1 flex items-center gap-2 font-[var(--font-display)] text-xl font-semibold">
        <Rocket className="h-5 w-5 text-[#FF5A2B]" />
        What I Bring
      </h3>
      <p className="mb-6 font-[var(--font-mono)] text-xs text-[#6B6F76]">
        $ cat principles.md
      </p>

      {/* Tab strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {CORE_SKILLS.map((skill, i) => (
          <button
            key={skill.title}
            onClick={() => setActive(i)}
            className="relative rounded-lg px-2 py-3 text-left transition-colors"
          >
            {active === i && (
              <motion.div
                layoutId="skillTabHighlight"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-lg border border-[#FF5A2B]/40 bg-[#FF5A2B]/[0.08]"
              />
            )}
            <div className="relative z-10 flex flex-col items-start gap-2">
              <skill.icon
                className={`h-4 w-4 transition-colors ${
                  active === i ? "text-[#FF5A2B]" : "text-[#6B6F76]"
                }`}
              />
              <span
                className={`text-[11px] font-medium leading-tight transition-colors ${
                  active === i ? "text-[#F3F2EE]" : "text-[#8B9098]"
                }`}
              >
                {skill.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Active tab content */}
      <div className="mt-6 min-h-[168px] rounded-xl border border-white/10 bg-white/[0.02] p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkill.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#FF5A2B]">
              {activeSkill.tagline}
            </p>
            <ul className="mt-3 space-y-2.5">
              {activeSkill.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#B4B8BF]"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FF5A2B]" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Principles */}
      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="mb-4 font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
          core.principles
        </p>
        <div className="space-y-1">
          {PRINCIPLES.map((principle, i) => (
            <motion.div
              key={principle.text}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              viewport={{ once: true }}
              className="group flex items-baseline gap-3 rounded-lg px-2 py-2 text-sm text-[#B4B8BF] transition-colors hover:bg-white/[0.03]"
            >
              <span className="font-[var(--font-mono)] text-xs text-[#FF5A2B]">
                0{i + 1}
              </span>
              <span className="flex-1">
                {principle.text}
                <span className="ml-2 text-xs text-[#6B6F76] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {principle.detail}
                </span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll-scrubbed build timeline                                     */
/* ------------------------------------------------------------------ */
function BuildTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      BUILD_HISTORY.length - 1,
      Math.max(0, Math.floor(latest * BUILD_HISTORY.length))
    );
    setActiveIndex(idx);
  });

  return (
    <div ref={containerRef} className="relative w-full">
      {/* track */}
      <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10" />
      {/* progress fill */}
      <motion.div
        style={{ height: lineHeight }}
        className="absolute left-4 top-0 w-px bg-[#FF5A2B] shadow-[0_0_10px_rgba(255,90,43,0.6)]"
      />

      {BUILD_HISTORY.map((item, i) => {
        const isActive = i <= activeIndex;
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
            viewport={{ once: true, amount: 0.4 }}
            className="relative mb-9 pl-12"
          >
            <div
              className={`absolute -left-[14px] top-1 flex h-7 w-7 items-center justify-center rounded-full border bg-[#0A0A0C] transition-all duration-500 ${
                isActive
                  ? "border-[#FF5A2B] shadow-[0_0_16px_rgba(255,90,43,0.35)]"
                  : "border-white/15"
              }`}
            >
              <item.icon
                className={`h-4 w-4 transition-colors duration-500 ${
                  isActive ? "text-[#FF5A2B]" : "text-[#4A4D52]"
                }`}
              />
            </div>
            <p
              className={`mb-1 font-[var(--font-mono)] text-[10px] uppercase tracking-widest transition-colors duration-500 ${
                isActive ? "text-[#FF5A2B]" : "text-[#4A4D52]"
              }`}
            >
              {item.label}
            </p>
            <h4
              className={`font-semibold leading-snug transition-colors duration-500 ${
                isActive ? "text-[#F3F2EE]" : "text-[#6B6F76]"
              }`}
            >
              {item.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#8B9098]">
              {item.desc}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main section                                                       */
/* ------------------------------------------------------------------ */
export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const quoteY = useTransform(scrollYProgress, [0.6, 1], [30, -10]);
  const quoteOpacity = useTransform(scrollYProgress, [0.55, 0.7, 0.95], [0, 1, 1]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A0A0C] py-28 text-[#F3F2EE]"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(255,90,43,0.06),transparent_60%)]" />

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
          how I build
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          viewport={{ once: true }}
          className="text-center font-[var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl"
        >
          More Than Just <span className="text-[#FF5A2B]">Code</span>
        </motion.h2>

        {/* ================= INTRO ================= */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed text-[#B4B8BF]"
        >
          I&apos;m <span className="font-medium text-[#F3F2EE]">Aditya Pachouri</span>,
          a Full Stack & AI Developer who likes building at the intersection of{" "}
          <span className="text-[#F3F2EE]">software, intelligence, and product design.</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-[#6B6F76]"
        >
          I&apos;m less interested in building another demo and more interested in
          understanding the problem, designing the system, and turning it into
          something people can actually use.
        </motion.p>

        {/* ================= STATUS + ACTION ================= */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          <StatusStrip />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 mt-6 flex justify-center"
        >
          <Link
            href="/adityapachouriresume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#FF5A2B] px-6 font-medium text-[#0A0A0C] transition-all duration-300 hover:bg-[#FF7A50] hover:shadow-[0_0_30px_rgba(255,90,43,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
          >
            <FileDown className="h-4 w-4" />
            Download Resume
          </Link>
        </motion.div>

        {/* ================= CORE ================= */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* LEFT — tabbed terminal panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm"
          >
            <div className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 font-[var(--font-mono)] text-[11px] text-[#6B6F76]">
                aditya@dev:~/approach
              </span>
            </div>
            <FocusTabs />
          </motion.div>

          {/* RIGHT — scroll-scrubbed build history */}
          <div className="relative flex flex-col items-start">
            <div className="mb-8">
              <p className="mb-2 font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#6B6F76]">
                // build history
              </p>
              <h3 className="font-[var(--font-display)] text-2xl font-semibold">
                How the stack evolved
              </h3>
            </div>

            <BuildTimeline />

            {/* Small CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: true }}
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.02] p-5"
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
                    current_focus
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B4B8BF]">
                    Building systems where AI is part of the architecture — not
                    just a feature added on top.
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#FF5A2B]" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* ================= BOTTOM STATEMENT ================= */}
        <motion.div
          style={{ y: quoteY, opacity: quoteOpacity }}
          className="mx-auto mt-24 max-w-3xl text-center"
        >
          <p className="font-[var(--font-display)] text-xl italic leading-relaxed text-[#B4B8BF] md:text-2xl">
            <span className="text-[#FF5A2B]">&ldquo;</span>
            I like turning <span className="text-[#F3F2EE]">complicated ideas</span>{" "}
            into simple products — and figuring out the engineering underneath
            along the way.
            <span className="text-[#FF5A2B]">&rdquo;</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}