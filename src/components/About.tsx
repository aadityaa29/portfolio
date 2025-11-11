"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  FileDown,
  Code2,
  Cpu,
  Brain,
  Database,
  Rocket,
  Briefcase,
  Award,
  GraduationCap,
} from "lucide-react";

export default function About() {
  const sectionRef = useRef(null);
  const controls = useAnimation();
  const inView = useInView(sectionRef, { once: false, amount: 0.2 });

  useEffect(() => {
    if (inView) controls.start("visible");
    else controls.start("hidden");
  }, [inView, controls]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900/90 to-slate-950 py-28 text-white"
    >
      {/* 🔮 Background Effects */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-400/10 blur-[140px] rounded-full" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* 🧭 Header */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-6"
        >
          Who <span className="text-cyan-400">I Am</span>
        </motion.h2>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-slate-400 text-center max-w-3xl mx-auto text-lg mb-12"
        >
          I’m <span className="text-cyan-400 font-semibold">Aditya Pachouri</span>, a{" "}
          <span className="text-cyan-400 font-semibold">Full Stack & AI Developer</span>{" "}
          passionate about creating intelligent, modern web solutions that feel as natural
          as they are powerful. I turn innovative ideas into high-performing products.
        </motion.p>

        {/* Resume Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-20"
        >
          <Link
            href="/adityapachouriresume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-semibold px-7 py-3.5 rounded-xl shadow-lg hover:shadow-cyan-400/40 transition-all duration-300"
          >
            <FileDown className="w-5 h-5" /> Download Resume
          </Link>
        </motion.div>

        {/* Core + Timeline Layout */}
        <div className="grid lg:grid-cols-2 gap-20">
          {/* === LEFT: Technical Core === */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false }}
            className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 shadow-lg backdrop-blur-md relative overflow-hidden"
          >
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-400/10 rounded-full blur-3xl" />

            <h3 className="text-2xl font-bold mb-8 text-cyan-400 flex items-center gap-2">
              <Rocket className="w-6 h-6 text-cyan-400" /> My Technical Core
            </h3>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <Code2 className="w-6 h-6 text-cyan-400" />,
                  title: "Frontend Craftsmanship ✨",
                  desc: "Modern, smooth UIs with Next.js, React, and Tailwind CSS for stunning user experiences.",
                },
                {
                  icon: <Database className="w-6 h-6 text-cyan-400" />,
                  title: "Backend & APIs ⚙️",
                  desc: "Scalable, clean, and secure APIs built with Node.js, Express, Firebase, and FastAPI.",
                },
                {
                  icon: <Brain className="w-6 h-6 text-cyan-400" />,
                  title: "AI & Machine Learning 🧠",
                  desc: "Integrating ML models via TensorFlow, Python, and Gemini API for data-driven automation.",
                },
                {
                  icon: <Cpu className="w-6 h-6 text-cyan-400" />,
                  title: "Deployment & DevOps 🚀",
                  desc: "Reliable CI/CD workflows with Docker, Vercel, and AWS ensuring seamless scalability.",
                },
              ].map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  viewport={{ once: false }}
                  className="group bg-slate-950/40 border border-slate-800 rounded-xl p-5 hover:border-cyan-400/40 hover:shadow-cyan-400/25 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="p-3 bg-slate-800/60 rounded-xl group-hover:bg-cyan-500/10 transition">
                      {skill.icon}
                    </div>
                    <h4 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition">
                      {skill.title}
                    </h4>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* === RIGHT: Free-floating Timeline === */}
          <div className="relative flex flex-col items-start">
            {/* Glowing vertical line */}
            <motion.div
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-emerald-400 to-cyan-400 rounded-full"
            />

            {[
              {
                icon: <GraduationCap className="w-5 h-5 text-emerald-400" />,
                title: "B.Tech — Jaypee Institute of Information Technology, Noida",
                period: "2023 – 2027",
                desc: "Pursuing Computer Science with specialization in Full Stack & AI Development.",
              },
              {
                icon: <Briefcase className="w-5 h-5 text-cyan-400" />,
                title: "Web Developer Internship — Cura",
                period: "May 2025 – Jul 2025",
                desc: "Developed & improved full-stack features using Next.js, React, and Tailwind CSS.",
              },
              {
                icon: <Award className="w-5 h-5 text-cyan-400" />,
                title: "Postman API Fundamentals Expert",
                period: "Jul 2025",
                desc: "Credential ID: 6885f3b6f5debc20269779b8.",
              },
              {
                icon: <Award className="w-5 h-5 text-cyan-400" />,
                title: "Generative AI & ChatGPT — GeeksforGeeks",
                period: "Jul 2025",
                desc: "Credential ID: e7bd4561fa92fa94787bb8e86a346a9e.",
              },
              {
                icon: <Award className="w-5 h-5 text-cyan-400" />,
                title: "Social Winter of Code (SWOC)",
                period: "Mar 2025",
                desc: "Open-source contribution program — Node.js, React.js & Firebase.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 60 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: false, amount: 0.3 }}
                className="relative pl-12 mb-10"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 3, delay: i * 0.2 }}
                  className="absolute -left-[14px] top-1 bg-slate-950 border border-cyan-400 w-7 h-7 rounded-full flex items-center justify-center shadow-md"
                >
                  {item.icon}
                </motion.div>
                <h4 className="font-semibold text-lg">{item.title}</h4>
                <p className="text-sm text-cyan-400 mb-1">{item.period}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          viewport={{ once: false }}
          className="text-center mt-24 text-slate-400 italic max-w-2xl mx-auto"
        >
          “Every great product starts with curiosity, grows with logic, and shines through design.”
        </motion.p>
      </div>
    </section>
  );
}
