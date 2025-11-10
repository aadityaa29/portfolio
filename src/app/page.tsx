"use client";

import Hero from "@/components/Hero";
import Projects from "@/components/projects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import About from "@/components/About";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white scroll-smooth">
      <Navbar/>
      <Hero />
      <Projects />
      <About/>
      <Services />
      <Contact />
      <footer className="text-center py-6 border-t border-slate-800 text-slate-500 text-sm">
        © {new Date().getFullYear()} Aditya Pachouri. All rights reserved.
      </footer>
    </main>
  );
}
