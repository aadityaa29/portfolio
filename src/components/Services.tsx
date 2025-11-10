"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Brain, Code, Server, Rocket } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Integration for Web Apps",
    desc: "Empower your product with intelligent AI features — chatbots, recommendation systems, or predictive insights — seamlessly integrated into your existing app.",
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
  },
  {
    icon: Code,
    title: "Full Stack App Development",
    desc: "Design and build modern, scalable web apps using Next.js, React, Node.js, and Firebase — optimized for performance and UX.",
    gradient: "from-purple-500/20 via-indigo-500/10 to-transparent",
  },
  {
    icon: Server,
    title: "Backend APIs & Dashboards",
    desc: "Create secure and efficient REST/GraphQL APIs, admin dashboards, and data pipelines to manage your business logic and analytics.",
    gradient: "from-teal-500/20 via-emerald-500/10 to-transparent",
  },
  {
    icon: Rocket,
    title: "Deployment & Optimization",
    desc: "Deploy apps to Vercel, Firebase, or AWS with CI/CD, SEO, and performance optimization for lightning-fast digital experiences.",
    gradient: "from-pink-500/20 via-rose-500/10 to-transparent",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-slate-950 text-white border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          My <span className="text-cyan-400">Services</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-slate-400 max-w-2xl mx-auto mb-12"
        >
          I help startups and brands turn ideas into high-performing, scalable,
          and intelligent web applications — from concept to deployment.
        </motion.p>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* Gradient glow */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-tr ${service.gradient} opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-700`}
              />

              <Card className="relative bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 shadow-md backdrop-blur-sm transition-all duration-500 h-full">
                <CardHeader className="flex flex-col items-center justify-center mt-4">
                  <service.icon className="w-10 h-10 text-cyan-400 mb-3 group-hover:scale-110 transition-transform duration-300" />
                  <CardTitle className="text-xl font-semibold text-cyan-400">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm leading-relaxed mt-4">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
