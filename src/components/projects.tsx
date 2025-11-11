"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ExternalLink, Github, XCircle, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

// ✅ Define Project type
interface Project {
  category: string;
  name: string;
  desc: string;
  stack: string[];
  link: string;
  github: string;
  preview: string;
}

const allProjects: Project[] = [
  
  {
    category: "AI",
    name: "Mental Health Analysis",
    desc: "Social media-based ML model predicting user’s emotional health using NLP and FastAPI.",
    stack: ["FastAPI", "Next.js", "Firebase", "ML"],
    link: "#",
    github: "#",
    preview:
      "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
  },
  {
    category: "UI",
    name: "Travel Genie",
    desc: "AI travel planner suggesting custom itineraries globally using Gemini API and Google Maps.",
    stack: ["React", "Node.js", "Firebase", "Gemini API"],
    link: "https://travel-planner-ai.netlify.app/",
    github: "https://github.com/aadityaa29/Travel_Planner_CodeJam",
    preview:
      "/travel.png",
  },
  {
    category: "Web",
    name: "CraveCart (FOOD ORDERING SYSTEM)",
    desc: "A complete food ordering system built with PHP, MySQL, and custom UI — replicating Zomato’s workflow.",
    stack: ["PHP", "MySQL", "HTML", "CSS"],
    link: "https://github.com/aadityaa29/Crave-Cart-Project",
    github: "https://github.com/aadityaa29/Crave-Cart-Project",
    preview:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
  },
  {
    category: "Web",
    name: "Blog Platform",
    desc: "Full authentication-based blog system where users can read, post, and manage blogs seamlessly.",
    stack: ["Next.js", "TypeScript", "Firebase"],
    link: "https://github.com/aadityaa29/Coffee-aur-Code",
    github: "https://github.com/aadityaa29/Coffee-aur-Code",
    preview:
      "/bllog.png",
  },
   {
    category: "AI",
    name: "MaatriMitra AI",
    desc: "AI maternal care assistant helping rural women get pregnancy guidance with ML and Firebase.",
    stack: ["Next.js", "Firebase", "ML", "Tailwind"],
    link: "https://github.com/aadityaa29/MaatriMtra-AI",
    github: "https://github.com/aadityaa29/MaatriMtra-AI",
    preview:
      "/maatrimitra-ai.png",
  },
  
];

const categories = ["All", "AI", "Web", "UI"];

/* Sub-component for each project card */
function ProjectCard({
  project,
  onClick,
  index,
}: {
  project: Project;
  onClick: () => void;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        delay: index * 0.1,
        type: "spring",
        stiffness: 80,
      }}
      whileHover={{ scale: 1.03 }}
      onClick={onClick}
      className="relative group rounded-2xl overflow-hidden bg-slate-900/60 border border-slate-800 hover:border-cyan-400/40 cursor-pointer shadow-lg backdrop-blur-md transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={project.preview}
          alt={project.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        {project.category === "AI" && (
          <div className="absolute top-3 left-3">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut",
              }}
              className="bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-xs px-3 py-1 rounded-full font-semibold shadow-cyan-400/30 shadow-sm"
            >
              <Zap className="inline-block w-3 h-3 mr-1" />
              AI Demo
            </motion.div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-6 text-left">
        <h3 className="text-lg font-semibold text-cyan-400 flex justify-between items-center">
          {project.name}
          <ExternalLink
            size={18}
            className="text-slate-400 group-hover:text-cyan-400"
          />
        </h3>
        <p className="text-slate-400 text-sm mt-2">{project.desc}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          <TooltipProvider>
            {project.stack.map((tech) => (
              <Tooltip key={tech}>
                <TooltipTrigger asChild>
                  <Badge className="bg-slate-800/60 border border-slate-700 text-xs text-slate-300 hover:border-cyan-400/30 transition">
                    {tech}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent side="top">{tech} — Tech used</TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  // Close modal on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section
      id="projects"
      className="relative py-28 bg-gradient-to-b from-slate-950 via-slate-900/90 to-slate-950 text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          Featured <span className="text-cyan-400">Projects</span>
        </motion.h2>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12 bg-slate-900/50 border border-slate-700 rounded-2xl p-2 w-fit mx-auto space-x-2 backdrop-blur-md">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-cyan-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              drag
              dragElastic={0.1}
              dragConstraints={{ top: -20, bottom: 20, left: -20, right: 20 }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-w-2xl w-[90%] p-6 relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-cyan-400 transition"
              >
                <XCircle size={24} />
              </button>

              <img
                src={selectedProject.preview}
                alt={selectedProject.name}
                className="rounded-xl w-full h-56 object-cover mb-6"
              />
              <h3 className="text-2xl font-semibold text-cyan-400 mb-2">
                {selectedProject.name}
              </h3>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                {selectedProject.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.stack.map((tech) => (
                  <Badge
                    key={tech}
                    className="bg-slate-800/60 border border-slate-700 text-xs text-slate-300"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={selectedProject.link}
                  target="_blank"
                  className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 px-4 py-2 rounded-lg font-medium hover:shadow-cyan-400/30 transition"
                >
                  <ExternalLink size={18} /> Live Demo
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  className="flex items-center gap-2 bg-slate-800 text-slate-300 px-4 py-2 rounded-lg border border-slate-700 hover:border-cyan-400/40 transition"
                >
                  <Github size={18} /> GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
