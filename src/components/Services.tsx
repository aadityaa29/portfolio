"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Brain, Code, Server, Rocket, XCircle, Send } from "lucide-react";
import Link from "next/link";

interface Service {
  icon: any;
  title: string;
  desc: string;
  details: string;
  tools: string[];
  gradient: string;
}

const services: Service[] = [
  {
    icon: Brain,
    title: "AI Integration for Web Apps",
    desc: "Empower your products with intelligent AI features — chatbots, recommendation systems, or predictive insights.",
    details:
      "From concept to production, I integrate ML models, LLMs, and APIs like Gemini or OpenAI into web apps, making them smarter and adaptive — tailored for your business needs.",
    tools: ["Gemini API", "FastAPI", "TensorFlow", "Python", "Firebase"],
    gradient: "from-cyan-500/20 via-blue-400/10 to-transparent",
  },
  {
    icon: Code,
    title: "Full Stack App Development",
    desc: "End-to-end modern, scalable web app development using Next.js, React, Node.js, and Firebase.",
    details:
      "I architect and develop complete web applications with secure authentication, APIs, and smooth UI — combining modern frameworks and cloud technologies.",
    tools: ["Next.js", "React", "Node.js", "Tailwind CSS", "Firebase"],
    gradient: "from-purple-500/20 via-indigo-500/10 to-transparent",
  },
  {
    icon: Server,
    title: "Backend APIs & Dashboards",
    desc: "Develop secure REST or GraphQL APIs, admin dashboards, and backend systems with advanced data handling.",
    details:
      "I build efficient backend systems that handle complex logic with real-time analytics, admin dashboards, and optimized data management.",
    tools: ["Express", "MongoDB", "Prisma", "MySQL", "Postman"],
    gradient: "from-teal-500/20 via-emerald-400/10 to-transparent",
  },
  {
    icon: Rocket,
    title: "Deployment & Optimization",
    desc: "Deploy on Vercel, Firebase, or AWS with CI/CD, SEO, and performance tuning for lightning-fast experiences.",
    details:
      "I handle complete deployment pipelines — optimizing load speed, SEO, and security — ensuring your app scales reliably in production.",
    tools: ["Vercel", "AWS", "Docker", "CI/CD", "Cloudflare"],
    gradient: "from-pink-500/20 via-rose-400/10 to-transparent",
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section
      id="services"
      className="relative py-28 bg-gradient-to-b from-slate-950 via-slate-900/90 to-slate-950 text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse-slow" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            What <span className="text-cyan-400">I Offer</span>
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto mb-8 h-[3px] w-24 origin-left bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
          />

          <p className="text-slate-400 max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
            I develop modern, scalable, and intelligent web applications —
            helping businesses integrate AI and automation into their digital presence.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -6 }}
              viewport={{ once: true }}
              className="relative group cursor-default"
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${service.gradient} opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-700`}
              />

              <Card className="relative bg-slate-900/60 border border-slate-800 hover:border-cyan-400/50 shadow-lg backdrop-blur-md transition-all duration-500 h-full rounded-2xl overflow-hidden group-hover:shadow-cyan-400/20">
                <CardHeader className="flex flex-col items-center justify-center mt-4">
                  <div className="p-4 bg-slate-800/40 rounded-full mb-4 group-hover:bg-cyan-500/10 transition">
                    <service.icon className="w-10 h-10 text-cyan-400" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-cyan-400 group-hover:text-white transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-slate-300 text-sm leading-relaxed mt-3 px-4 mb-6">
                    {service.desc}
                  </p>

                  {/* Learn More Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => setSelectedService(service)}
                    className="bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 px-4 py-2 rounded-lg text-sm font-semibold shadow-md hover:shadow-cyan-400/40 transition-all duration-300"
                  >
                    Learn More
                  </motion.button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dynamic Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative bg-slate-900/80 border border-slate-700 rounded-2xl shadow-2xl max-w-md w-[90%] p-6 overflow-hidden"
            >
              {/* ✨ Dynamic Animated Background */}
              <motion.div
                className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#22d3ee_0%,_transparent_70%)] opacity-20"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              />

              {/* Pulsing Glow Ring */}
              <motion.div
                className="absolute -top-16 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500/20 to-emerald-400/20 blur-[100px]"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />

              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-cyan-400 transition"
              >
                <XCircle size={22} />
              </button>

              {/* Modal Content */}
              <div className="relative flex flex-col items-center mb-4 z-10">
                <div className="p-3 bg-slate-800/50 rounded-full mb-3 border border-cyan-400/20 shadow-cyan-400/10">
                  <selectedService.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">
                  {selectedService.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed text-center max-w-md">
                  {selectedService.details}
                </p>
              </div>

              {/* Tools */}
              <div className="relative flex flex-wrap gap-2 justify-center mb-6 z-10">
                {selectedService.tools.map((tool, i) => (
                  <span
                    key={i}
                    className="bg-slate-800/60 border border-slate-700 text-slate-300 px-3 py-1 text-xs rounded-full"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="relative flex justify-center gap-4 z-10">
                <Link
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 px-5 py-2 rounded-lg text-sm font-semibold shadow-md hover:shadow-cyan-400/40 transition-all duration-300"
                >
                  <Send size={16} /> Hire Me
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedService(null)}
                  className="bg-slate-800 border border-slate-700 text-slate-300 px-5 py-2 rounded-lg text-sm font-semibold hover:border-cyan-400/40 transition-all duration-300"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
