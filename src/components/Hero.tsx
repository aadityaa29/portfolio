"use client";

import { useCallback } from "react";
import { loadFull } from "tsparticles";
import Particles from "react-tsparticles";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import Marquee from "react-fast-marquee";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  // Setup tsparticles instance
  const particlesInit = useCallback(async (engine: any) => {
    await loadFull(engine);
  }, []);

  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden text-center px-6 bg-slate-950 text-white"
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
              distance: 120,
              enable: true,
              opacity: 0.2,
              width: 1,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: { default: "bounce" },
              random: true,
              speed: 1.2,
              straight: false,
            },
            number: { density: { enable: true, area: 800 }, value: 70 },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 4 } },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 z-0"
      />

      {/* 🌠 Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-extrabold mb-6"
        >
          Hi, I’m{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Aditya Pachouri
          </span>
        </motion.h1>

        {/* 🪄 Typing Animation */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-xl md:text-2xl text-slate-300 mb-6 font-medium"
        >
          <ReactTyped 
            strings={[
              "I build AI-powered Web Apps 💻",
              "I design intelligent experiences 🧠",
              "I create scalable full-stack solutions 🚀",
            ]}
            typeSpeed={40}
            backSpeed={25}
            loop
          />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex gap-4 flex-wrap justify-center mt-6"
        >
          <Button
            asChild
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl text-lg shadow-lg hover:shadow-cyan-500/40 transition-all duration-300"
          >
            <a href="#projects">View Projects</a>
          </Button>

          <Button
            asChild
            variant="outline"
            className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-6 py-3 rounded-xl text-lg transition-all duration-300"
          >
            <a href="#contact" className="flex items-center gap-2">
              Hire Me <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </motion.div>
      </div>

      {/* ⚙️ Tech Stack Carousel */}
      <div className="absolute bottom-10 w-full z-20">
        <Marquee speed={60} gradient={false}>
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
          ].map((tech, index) => (
            <span
              key={index}
              className="mx-6 text-cyan-300 text-lg md:text-xl font-semibold opacity-80 hover:opacity-100 transition-opacity"
            >
              {tech}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
