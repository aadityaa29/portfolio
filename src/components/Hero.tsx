"use client";

import { useCallback } from "react";
import { loadFull } from "tsparticles";
import Particles from "react-tsparticles";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import Marquee from "react-fast-marquee";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const particlesInit = useCallback(async (engine: any) => {
    await loadFull(engine);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-slate-950 text-white text-center px-6"
    >
      {/* 🌌 Particle Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: false },
          background: { color: "transparent" },
          fpsLimit: 60,
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              onClick: { enable: true, mode: "push" },
              resize: true,
            },
            modes: {
              repulse: { distance: 100, duration: 0.4 },
              push: { quantity: 3 },
            },
          },
          particles: {
            color: { value: "#38bdf8" },
            links: {
              color: "#38bdf8",
              distance: 130,
              enable: true,
              opacity: 0.25,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: { default: "bounce" },
              random: true,
              speed: 1,
              straight: false,
            },
            number: { density: { enable: true, area: 900 }, value: 80 },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 4 } },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 z-0"
      />

      {/* 🌠 Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-4xl mx-auto mt-10 md:mt-0">
        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 text-sm md:text-base text-cyan-400/80 uppercase tracking-widest mb-4"
        >
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>Full Stack & AI Developer</span>
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-4"
        >
          Hi, I’m{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 bg-clip-text text-transparent drop-shadow-lg">
            Aditya Pachouri
          </span>
        </motion.h1>

        {/* Typing Animation */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg md:text-2xl text-slate-300 mb-8 font-medium"
        >
          <ReactTyped
            strings={[
              "I build AI-powered Web Apps 💻",
              "I design intelligent digital experiences 🧠",
              "I create scalable full-stack solutions 🚀",
            ]}
            typeSpeed={45}
            backSpeed={25}
            loop
          />
        </motion.p>

        {/* Supporting Line */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-slate-400 max-w-2xl text-base md:text-lg leading-relaxed"
        >
          Passionate about merging <span className="text-cyan-400">AI</span> and{" "}
          <span className="text-cyan-400">web technologies</span> to help startups
          and businesses turn their ideas into intelligent digital realities.
        </motion.p>

        {/* CTA Buttons (Balanced + Highlighted) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mt-10"
        >
          {/* View Projects Button */}
          <Button
            asChild
            className="relative overflow-hidden bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-semibold px-8 py-3 rounded-xl text-lg shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 w-48 h-14 group"
          >
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 w-full h-full cursor-pointer block"
            >
              <span className="group-hover:scale-105 transition-transform duration-200">
                View Projects
              </span>
            </a>
          </Button>

          {/* Hire Me Button */}
          <Button
            asChild
            variant="outline"
            className="relative overflow-hidden border border-cyan-400 text-cyan-400 hover:text-slate-950 hover:bg-gradient-to-r from-cyan-500 to-emerald-400 px-8 py-3 rounded-xl text-lg font-semibold shadow-md hover:shadow-emerald-400/40 transition-all duration-300 w-48 h-14 group"
          >
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 w-full h-full cursor-pointer block"
            >
              <span className="group-hover:scale-105 transition-transform duration-200">
                Hire Me
              </span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </motion.div>

        {/* 🌈 Floating Glow Accent */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl top-[30%] left-[15%] hidden md:block"
        />
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl bottom-[20%] right-[10%] hidden md:block"
        />
      </div>

      {/* 🧠 Tech Stack Marquee */}
      <div className="absolute bottom-6 w-full z-20">
        <Marquee speed={55} gradient={false} pauseOnHover>
          {[
            "Next.js",
            "React",
            "Node.js",
            "Firebase",
            "Tailwind CSS",
            "Python",
            "FastAPI",
            "Gemini API",
            "MySQL",
            "TypeScript",
            "ML Models",
            "Vercel",
            "Framer Motion",
          ].map((tech, index) => (
            <span
              key={index}
              className="mx-6 text-cyan-300 text-base md:text-lg font-semibold opacity-80 hover:opacity-100 hover:text-emerald-400 transition-all duration-200"
            >
              {tech}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
