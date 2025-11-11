"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/projects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 scroll-smooth antialiased selection:bg-sky-500/30 selection:text-sky-100">
      {/* Header */}
      <header>
        <Navbar />
      </header>

      {/* Main Content */}
      <section id="hero">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="contact">
        <Contact />
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-slate-800 text-slate-500 text-sm tracking-wide">
        © {new Date().getFullYear()} <span className="text-sky-400">Aditya Pachouri</span>. All rights reserved.
      </footer>
    </main>
  );
}
