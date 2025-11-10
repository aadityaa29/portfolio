"use client";

import { motion } from "framer-motion";
import { Brain, Code, Database, Cpu } from "lucide-react";

const skills = [
  {
    icon: <Code className="w-8 h-8 text-cyan-400" />,
    title: "Frontend Development",
    desc: "Building responsive, modern, and performant interfaces using React, Next.js, and Tailwind CSS.",
    tools: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Vite"],
  },
  {
    icon: <Database className="w-8 h-8 text-cyan-400" />,
    title: "Backend & APIs",
    desc: "Creating secure and scalable REST APIs using Node.js, Express, Firebase, and SQL/NoSQL databases.",
    tools: ["Node.js", "Express", "Firebase", "MongoDB", "MySQL"],
  },
  {
    icon: <Brain className="w-8 h-8 text-cyan-400" />,
    title: "AI & Machine Learning",
    desc: "Integrating intelligent models, ML pipelines, and APIs like Gemini, OpenAI, and custom Python models.",
    tools: ["Python", "TensorFlow", "Scikit-Learn", "Gemini API", "FastAPI"],
  },
  {
    icon: <Cpu className="w-8 h-8 text-cyan-400" />,
    title: "Tools & Deployment",
    desc: "Streamlining development using Git, Docker, CI/CD pipelines, and cloud hosting with Vercel or AWS.",
    tools: ["Git", "Docker", "Vercel", "AWS", "Postman"],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-slate-950 text-white border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          About <span className="text-cyan-400">Me</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-slate-400 max-w-3xl mx-auto mb-16 text-lg"
        >
          I’m <span className="text-cyan-400 font-semibold">Aditya Pachouri</span>, a passionate{" "}
          <span className="text-cyan-400 font-semibold">Full Stack & AI Developer</span> currently pursuing B.Tech at JIIT Noida. 
          I specialize in blending modern web technologies with machine learning — 
          crafting intelligent, scalable, and visually stunning digital solutions that deliver real impact.
        </motion.p>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-cyan-400/20 hover:border-cyan-400/30 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">{skill.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-slate-400 text-sm mb-4">{skill.desc}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {skill.tools.map((tool, i) => (
                  <span
                    key={i}
                    className="text-xs bg-slate-800/60 px-3 py-1 rounded-full border border-slate-700 text-slate-300 hover:text-cyan-400 transition"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
