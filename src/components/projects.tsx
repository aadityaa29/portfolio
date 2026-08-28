"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import {
  ExternalLink,
  Github,
  XCircle,
  ArrowUpRight,
  Layers3,
  Server,
  Brain,
  Database,
  Sparkles,
  LayoutGrid,
  Rows3,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

interface Project {
  category: string;
  name: string;
  desc: string;
  highlight: string;
  stack: string[];
  link: string;
  github: string;
  preview: string;
  icon: any;
}

const allProjects: Project[] = [
  {
    category: "AI",
    name: "Veda AI",
    desc: "AI-powered SaaS platform combining intelligent workflows, realtime experiences, document processing, and scalable backend architecture.",
    highlight: "AI SaaS • Realtime • PDF Processing",
    stack: ["Next.js", "TypeScript", "AI", "FastAPI", "Queues", "PDF"],
    link: "#",
    github: "#",
    preview: "/veda-ai.png",
    icon: Brain,
  },
  {
    category: "AI",
    name: "Nexus Insights",
    desc: "AI-driven business intelligence platform designed to turn complex data into useful insights, analysis, and decision-support workflows.",
    highlight: "AI • Business Intelligence • Analytics",
    stack: ["Next.js", "TypeScript", "AI", "Firebase", "Analytics"],
    link: "#",
    github: "#",
    preview: "/nexus-insights.png",
    icon: Sparkles,
  },
  {
    category: "Backend",
    name: "AI Transaction Pipeline",
    desc: "Production-style backend pipeline designed to process financial transactions through structured data flows, validation, and AI-powered analysis.",
    highlight: "Backend Architecture • AI • Data Pipeline",
    stack: ["Python", "FastAPI", "AI", "PostgreSQL", "APIs"],
    link: "#",
    github: "#",
    preview: "/transaction-pipeline.png",
    icon: Server,
  },
  {
    category: "AI",
    name: "AI Resume & Portfolio Generator",
    desc: "Full-stack AI product that transforms user information into personalized resumes and portfolio content with authentication, database persistence, and document generation.",
    highlight: "Full Stack • AI • PDF Generation",
    stack: ["Next.js", "TypeScript", "AI", "Firebase", "PDF"],
    link: "#",
    github: "#",
    preview: "/resume-generator.png",
    icon: Layers3,
  },
  {
    category: "AI",
    name: "FinIntel Engine",
    desc: "Financial intelligence engine built collaboratively to process and analyze financial data through an AI-assisted pipeline.",
    highlight: "FinTech • AI • Data Processing",
    stack: ["Python", "AI", "Data Processing", "APIs"],
    link: "https://github.com/aadityaa29/FinIntel-Engine-fork",
    github: "https://github.com/aadityaa29/FinIntel-Engine-fork",
    preview: "/finintel.png",
    icon: Database,
  },
  {
    category: "AI",
    name: "Travel Planner — CodeJam V5",
    desc: "AI-powered travel planner that generates personalized itineraries by combining Gemini with location and mapping services.",
    highlight: "Generative AI • Maps • Personalization",
    stack: ["React", "Node.js", "Firebase", "Gemini API", "Google Maps"],
    link: "https://travel-planner-ai.netlify.app/",
    github: "https://github.com/aadityaa29/Travel_Planner_CodeJam",
    preview: "/travel.png",
    icon: Sparkles,
  },
{
  category: "AI & ML",
  name: "MaatriMitra AI",
  desc: "AI-powered maternal care assistant designed to provide accessible, personalized pregnancy guidance and support, with a focus on improving access to reliable information for underserved communities.",
  highlight: "AI Assistant • Maternal Care • Personalized Guidance",
  stack: ["Next.js", "Firebase", "Machine Learning", "Tailwind CSS"],
  link: "https://github.com/aadityaa29/MaatriMtra-AI",
  github: "https://github.com/aadityaa29/MaatriMtra-AI",
  preview: "/maatrimitra-ai.png",
  icon: Brain,
},

  {
    category: "Web",
    name: "AR Menu Demo",
    desc: "Interactive augmented-reality menu experience exploring how spatial interfaces can improve digital product discovery and customer experiences.",
    highlight: "AR • Interactive Experience • Web",
    stack: ["JavaScript", "WebAR", "HTML", "CSS"],
    link: "#",
    github: "#",
    preview: "/ar-menu.png",
    icon: Layers3,
  },
  {
    category: "AI",
    name: "Mental Health Analysis",
    desc: "NLP-based machine learning application exploring emotional health signals from social media data through a FastAPI-powered backend.",
    highlight: "Machine Learning • NLP • FastAPI",
    stack: ["Python", "FastAPI", "NLP", "ML", "Firebase"],
    link: "#",
    github: "#",
    preview:
      "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=1200&q=80",
    icon: Brain,
  },
];

const categories = ["All", "AI", "Backend", "Web"];

/* ------------------------------------------------------------------ */
/*  Animated counter                                                   */
/* ------------------------------------------------------------------ */
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    if (reduceMotion) {
      node.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        if (node) node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, reduceMotion]);

  return <span ref={ref}>0{suffix}</span>;
}

function StatsBar() {
  const totalProjects = allProjects.length;
  const totalCategories = categories.length - 1;
  const totalStack = useMemo(
    () => new Set(allProjects.flatMap((p) => p.stack)).size,
    []
  );

  const stats = [
    { label: "Projects Shipped", value: totalProjects, suffix: "" },
    { label: "Domains", value: totalCategories, suffix: "" },
    { label: "Technologies Used", value: totalStack, suffix: "+" },
  ];

  return (
    <div className="mx-auto mt-10 flex max-w-md items-center justify-center divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
      {stats.map((stat) => (
        <div key={stat.label} className="flex-1 px-4 py-4 text-center">
          <p className="font-[var(--font-display)] text-2xl font-semibold text-[#FF5A2B]">
            <Counter value={stat.value} suffix={stat.suffix} />
          </p>
          <p className="mt-1 font-[var(--font-mono)] text-[9px] uppercase tracking-widest text-[#6B6F76]">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Grid card — 3D tilt + cursor spotlight                             */
/* ------------------------------------------------------------------ */
function TiltCard({
  project,
  onClick,
  index,
}: {
  project: Project;
  onClick: () => void;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springConfig = { stiffness: 180, damping: 22, mass: 0.4 };
  const rotateX = useSpring(
    useTransform(py, [0, 1], [7, -7]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(px, [0, 1], [-7, 7]),
    springConfig
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    px.set(nx);
    py.set(ny);
    cardRef.current.style.setProperty("--mx", `${nx * 100}%`);
    cardRef.current.style.setProperty("--my", `${ny * 100}%`);
  };

  const handleMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 80 }}
      viewport={{ once: true, amount: 0.15 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-colors duration-500 hover:border-[#FF5A2B]/40 hover:bg-white/[0.045]"
      >
        {/* cursor spotlight */}
        <div
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(255,90,43,0.10), transparent 55%)",
          }}
        />

        {/* Image */}
        <div className="relative h-52 w-full overflow-hidden">
          <img
            src={project.preview}
            alt={project.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/20 to-transparent" />

          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0C]/70 px-3 py-1.5 backdrop-blur-md">
            <project.icon className="h-3.5 w-3.5 text-[#FF5A2B]" />
            <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#F3F2EE]">
              {project.category}
            </span>
          </div>

          <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0C]/70 text-[#8B9098] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:text-[#FF5A2B]">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 p-6" style={{ transform: "translateZ(30px)" }}>
          <h3 className="mb-2 font-[var(--font-display)] text-xl font-semibold text-[#F3F2EE] transition-colors group-hover:text-[#FF5A2B]">
            {project.name}
          </h3>

          <p className="mb-3 font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-[#FF5A2B]">
            {project.highlight}
          </p>

          <p className="line-clamp-3 text-sm leading-relaxed text-[#8B9098]">
            {project.desc}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Tooltip key={tech}>
                <TooltipTrigger asChild>
                  <Badge className="border border-white/10 bg-white/[0.04] text-[10px] font-normal text-[#B4B8BF] transition-colors hover:border-[#FF5A2B]/30 hover:text-[#F3F2EE]">
                    {tech}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent side="top">{tech}</TooltipContent>
              </Tooltip>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
              View project
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#6B6F76] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF5A2B]" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Index view — list with cursor-following preview                    */
/* ------------------------------------------------------------------ */
function IndexView({
  projects,
  onSelect,
}: {
  projects: Project[];
  onSelect: (p: Project) => void;
}) {
  const [hovered, setHovered] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.4 });
  const previewX = useTransform(springX, (v) => v - 144);
  const previewY = useTransform(springY, (v) => v - 240);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <div onMouseMove={handleMouseMove} className="relative mt-4">
      {projects.map((project, index) => (
        <motion.div
          key={project.name}
          layout
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: index * 0.04 }}
          onMouseEnter={() => setHovered(project)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelect(project)}
          className="group flex cursor-pointer items-center justify-between gap-4 border-b border-white/10 py-6 transition-colors hover:border-[#FF5A2B]/30"
        >
          <div className="flex min-w-0 items-center gap-5">
            <span className="font-[var(--font-mono)] text-xs text-[#6B6F76]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <project.icon className="hidden h-4 w-4 shrink-0 text-[#FF5A2B]/70 sm:block" />
            <h3 className="truncate font-[var(--font-display)] text-xl font-semibold text-[#F3F2EE] transition-colors group-hover:text-[#FF5A2B] sm:text-2xl">
              {project.name}
            </h3>
          </div>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]"
              >
                {tech}
              </span>
            ))}
          </div>

          <ArrowUpRight className="h-5 w-5 shrink-0 text-[#6B6F76] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF5A2B] group-hover:opacity-100" />
        </motion.div>
      ))}

      {!reduceMotion && (
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ x: previewX, y: previewY }}
              className="pointer-events-none fixed left-0 top-0 z-50 hidden h-56 w-72 overflow-hidden rounded-xl border border-white/15 shadow-2xl shadow-black/60 lg:block"
            >
              <img
                src={hovered.preview}
                alt={hovered.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/80 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#FF5A2B]">
                {hovered.category}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main section                                                       */
/* ------------------------------------------------------------------ */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "index">("grid");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.desc.toLowerCase().includes(q) ||
        project.stack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const selectedIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.name === selectedProject.name)
    : -1;

  const goToOffset = (offset: number) => {
    if (selectedIndex === -1) return;
    const next =
      (selectedIndex + offset + filteredProjects.length) %
      filteredProjects.length;
    setSelectedProject(filteredProjects[next]);
  };

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (!selectedProject) return;
      if (event.key === "Escape") setSelectedProject(null);
      if (event.key === "ArrowRight") goToOffset(1);
      if (event.key === "ArrowLeft") goToOffset(-1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedProject, selectedIndex, filteredProjects]);

  return (
    <TooltipProvider>
      <section
        id="projects"
        className="relative overflow-hidden bg-[#0A0A0C] py-28 text-[#F3F2EE]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(255,90,43,0.055),transparent_60%)]" />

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
            selected work
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center font-[var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl"
          >
            Things I&apos;ve <span className="text-[#FF5A2B]">Built</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            viewport={{ once: true }}
            className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-[#8B9098]"
          >
            A collection of AI systems, full-stack products, backend
            architectures, and experiments built while exploring how
            software can solve real problems.
          </motion.p>

          <StatsBar />

          {/* ================= CONTROLS ================= */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-wrap justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1.5 backdrop-blur-md">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-5 py-2.5 font-[var(--font-mono)] text-[10px] uppercase tracking-widest transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-[#FF5A2B] text-[#0A0A0C] shadow-[0_0_20px_rgba(255,90,43,0.15)]"
                      : "text-[#8B9098] hover:text-[#F3F2EE]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 backdrop-blur-md focus-within:border-[#FF5A2B]/40">
                <Search className="h-3.5 w-3.5 text-[#6B6F76]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="search projects..."
                  className="w-32 bg-transparent font-[var(--font-mono)] text-[11px] text-[#F3F2EE] placeholder:text-[#6B6F76] focus:outline-none sm:w-40"
                />
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1.5 backdrop-blur-md">
                <button
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    view === "grid"
                      ? "bg-[#FF5A2B] text-[#0A0A0C]"
                      : "text-[#8B9098] hover:text-[#F3F2EE]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setView("index")}
                  aria-label="Index view"
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    view === "index"
                      ? "bg-[#FF5A2B] text-[#0A0A0C]"
                      : "text-[#8B9098] hover:text-[#F3F2EE]"
                  }`}
                >
                  <Rows3 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* ================= PROJECTS ================= */}
          <AnimatePresence mode="wait">
            {filteredProjects.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-20 text-center font-[var(--font-mono)] text-sm text-[#6B6F76]"
              >
                no projects match &quot;{query}&quot;
              </motion.div>
            ) : view === "grid" ? (
              <motion.div
                key="grid"
                layout
                className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <TiltCard
                      key={project.name}
                      project={project}
                      index={index}
                      onClick={() => setSelectedProject(project)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="index"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <IndexView
                  projects={filteredProjects}
                  onSelect={(p) => setSelectedProject(p)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* ================= BOTTOM NOTE ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="mx-auto mt-16 max-w-2xl text-center"
          >
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
              More experiments are always in progress
            </p>
          </motion.div>
        </div>

        {/* ================= MODAL ================= */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-6 backdrop-blur-md"
            >
              {/* Prev / Next */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToOffset(-1);
                }}
                aria-label="Previous project"
                className="absolute left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0C]/80 text-[#8B9098] backdrop-blur-md transition-colors hover:border-[#FF5A2B]/40 hover:text-[#FF5A2B] md:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToOffset(1);
                }}
                aria-label="Next project"
                className="absolute right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0C]/80 text-[#8B9098] backdrop-blur-md transition-colors hover:border-[#FF5A2B]/40 hover:text-[#FF5A2B] md:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <motion.div
                key={selectedProject.name}
                initial={{ scale: 0.92, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                onClick={(event) => event.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0A0A0C] shadow-2xl"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0C]/80 text-[#8B9098] backdrop-blur-md transition-colors hover:border-[#FF5A2B]/40 hover:text-[#FF5A2B]"
                  aria-label="Close project details"
                >
                  <XCircle size={20} />
                </button>

                <div className="relative h-64 overflow-hidden">
                  <img
                    src={selectedProject.preview}
                    alt={selectedProject.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent" />
                  {selectedIndex !== -1 && (
                    <span className="absolute bottom-4 left-4 font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
                      {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                      {String(filteredProjects.length).padStart(2, "0")}
                    </span>
                  )}
                </div>

                <div className="p-7">
                  <div className="mb-3 flex items-center gap-2">
                    <selectedProject.icon className="h-4 w-4 text-[#FF5A2B]" />
                    <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#FF5A2B]">
                      {selectedProject.category}
                    </span>
                  </div>

                  <h3 className="font-[var(--font-display)] text-3xl font-semibold text-[#F3F2EE]">
                    {selectedProject.name}
                  </h3>

                  <p className="mt-2 font-[var(--font-mono)] text-xs uppercase tracking-wider text-[#FF5A2B]">
                    {selectedProject.highlight}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#B4B8BF]">
                    {selectedProject.desc}
                  </p>

                  <div className="mt-6">
                    <p className="mb-3 font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
                      technology
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.stack.map((tech) => (
                        <Badge
                          key={tech}
                          className="border border-white/10 bg-white/[0.04] text-xs font-normal text-[#B4B8BF]"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {selectedProject.link !== "#" && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-lg bg-[#FF5A2B] px-5 py-2.5 text-sm font-medium text-[#0A0A0C] transition-all hover:bg-[#FF7A50]"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                    {selectedProject.github !== "#" && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#B4B8BF] transition-all hover:border-[#FF5A2B]/40 hover:text-[#F3F2EE]"
                      >
                        <Github size={16} />
                        View Source
                      </a>
                    )}
                  </div>

                  <p className="mt-6 text-center font-[var(--font-mono)] text-[9px] uppercase tracking-widest text-[#3A3D42]">
                    use ← → to browse · esc to close
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </TooltipProvider>
  );
}