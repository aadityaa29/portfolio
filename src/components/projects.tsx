"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { ExternalLink } from "lucide-react";

const allProjects = [
  {
    category: "AI",
    name: "MaatriMitra AI",
    desc: "An AI maternal care assistant helping rural women get pregnancy guidance with ML and Firebase.",
    stack: ["Next.js", "Firebase", "ML", "Tailwind"],
    link: "#",
    preview:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7f41f?auto=format&fit=crop&w=800&q=80",
    gradient: "from-cyan-500/20 via-teal-400/10 to-transparent",
  },
  {
    category: "AI",
    name: "Mental Health Analysis",
    desc: "Social media-based ML model predicting user’s emotional health using NLP and FastAPI.",
    stack: ["FastAPI", "Next.js", "Firebase", "ML"],
    link: "#",
    preview:
      "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
    gradient: "from-pink-500/20 via-purple-400/10 to-transparent",
  },
  {
    category: "Web",
    name: "CraveCart (Zomato Clone)",
    desc: "A complete food ordering system built with PHP, MySQL, and custom UI — replicating Zomato’s workflow.",
    stack: ["PHP", "MySQL", "HTML", "CSS"],
    link: "#",
    preview:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    gradient: "from-rose-500/20 via-red-400/10 to-transparent",
  },
  {
    category: "Web",
    name: "Blog Platform",
    desc: "A full authentication-based blog system where users can read, post, and manage blogs seamlessly.",
    stack: ["Next.js", "TypeScript", "Firebase"],
    link: "#",
    preview:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    gradient: "from-amber-500/20 via-orange-400/10 to-transparent",
  },
  {
    category: "UI",
    name: "Travel Genie",
    desc: "AI travel planner suggesting custom itineraries globally based on user’s budget using Gemini API and Google Maps.",
    stack: ["React", "Node.js", "Firebase", "Gemini API"],
    link: "#",
    preview:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    gradient: "from-indigo-500/20 via-blue-400/10 to-transparent",
  },
];

const categories = ["All", "AI", "Web", "UI"];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-950 text-white border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Featured <span className="text-cyan-400">Projects</span>
        </motion.h2>

        <p className="text-slate-400 max-w-2xl mx-auto mb-10">
          Filter by category and hover on a project to preview details.
        </p>

        {/* Tabs for categories */}
        <Tabs defaultValue="All" className="mb-10">
          <TabsList className="bg-slate-800/50 border border-slate-700 p-2 rounded-xl">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white text-slate-300 px-4 py-2 rounded-lg transition"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((cat) => (
            <TabsContent
              key={cat}
              value={cat}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-10"
            >
              {allProjects
                .filter((p) => cat === "All" || p.category === cat)
                .map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.03 }}
                    className="relative group"
                  >
                    {/* Gradient background hover */}
                    <div
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${project.gradient} opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-700`}
                    />

                    {/* HoverCard */}
                    <HoverCard>
                      <HoverCardTrigger asChild>
                        <Card className="relative bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 shadow-md backdrop-blur-sm transition-all duration-500 overflow-hidden">
                          <CardHeader>
                            <CardTitle className="flex justify-between items-center text-cyan-400 text-lg font-semibold">
                              {project.name}
                              <a
                                href={project.link}
                                target="_blank"
                                className="text-slate-400 hover:text-cyan-400 transition"
                              >
                                <ExternalLink size={18} />
                              </a>
                            </CardTitle>
                          </CardHeader>

                          <CardContent>
                            <p className="text-slate-300 mb-4 text-sm leading-relaxed">
                              {project.desc}
                            </p>

                            <div className="flex flex-wrap gap-2">
                              <TooltipProvider>
                                {project.stack.map((tech) => (
                                  <Tooltip key={tech}>
                                    <TooltipTrigger asChild>
                                      <Badge
                                        variant="secondary"
                                        className="bg-slate-800/60 border border-slate-700 text-slate-300 text-xs cursor-default"
                                      >
                                        {tech}
                                      </Badge>
                                    </TooltipTrigger>
                                    <TooltipContent side="top">
                                      {tech} — Tech used in this project
                                    </TooltipContent>
                                  </Tooltip>
                                ))}
                              </TooltipProvider>
                            </div>
                          </CardContent>
                        </Card>
                      </HoverCardTrigger>

                      <HoverCardContent className="bg-slate-900 border-slate-800 shadow-2xl rounded-xl p-2">
                        <img
                          src={project.preview}
                          alt={project.name}
                          className="rounded-lg w-full h-36 object-cover"
                        />
                      </HoverCardContent>
                    </HoverCard>
                  </motion.div>
                ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
