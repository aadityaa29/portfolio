"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Send,
  Linkedin,
  Github,
  Sparkles,
  MessageCircle,
  X,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [greeting, setGreeting] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  // ⏰ Smart greeting logic
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning 🌅");
    else if (hour < 18) setGreeting("Good afternoon ☀️");
    else setGreeting("Good evening 🌙");

    const timeout = setTimeout(() => setIsTyping(false), 1500);
    return () => clearTimeout(timeout);
  }, []);

  // ✅ EmailJS logic remains the same
  const onSubmit = async (data: FormData) => {
    setIsSending(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: data.name,
          user_email: data.email,
          message: data.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      toast.success("✅ Message Sent Successfully!", {
        description: "Thanks for reaching out — I’ll get back to you soon!",
        duration: 4000,
        style: {
          background: "#0f172a",
          color: "white",
          border: "1px solid #22d3ee",
          borderRadius: "10px",
        },
      });

      setSent(true);
      reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("⚠️ Failed to Send Message", {
        description:
          "Please try again later or contact me at adityapachouri01@gmail.com",
        duration: 5000,
        style: {
          background: "#450a0a",
          color: "white",
          border: "1px solid #ef4444",
          borderRadius: "10px",
        },
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-28 bg-gradient-to-b from-slate-950 via-slate-900/90 to-slate-950 text-white overflow-hidden"
    >
      {/* Background glow orbs */}
      <motion.div
        className="absolute -top-40 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]"
        animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]"
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />

      {/* Heading */}
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          Let’s <span className="text-cyan-400">Work Together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-slate-400 max-w-xl mx-auto mb-16 text-lg leading-relaxed"
        >
          Have an idea or project in mind? Let’s build something smart and
          scalable together using modern full-stack & AI technology.
        </motion.p>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="relative bg-slate-900/60 border border-slate-800 rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto backdrop-blur-md overflow-hidden"
        >
          {/* Rotating glow layer */}
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.1),_transparent_70%)] opacity-60"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          />

          {sent && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-emerald-400/10 blur-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0] }}
              transition={{ duration: 1.5 }}
            />
          )}

          {/* Form Fields */}
          <div className="relative z-10 space-y-6">
            <div>
              <label className="block text-slate-300 font-medium mb-2">
                Your Name
              </label>
              <input
                {...register("name", { required: true })}
                type="text"
                placeholder="John Doe"
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none transition-all duration-300 hover:border-cyan-400/30"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-2">
                Your Email
              </label>
              <input
                {...register("email", { required: true })}
                type="email"
                placeholder="you@example.com"
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none transition-all duration-300 hover:border-cyan-400/30"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-2">
                Message
              </label>
              <textarea
                {...register("message", { required: true })}
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none transition-all duration-300 resize-none hover:border-cyan-400/30"
              />
            </div>

            <div className="flex justify-center">
              <Button
                type="submit"
                disabled={isSending}
                className={`relative bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 font-semibold px-8 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 shadow-md hover:shadow-cyan-400/30 ${
                  sent ? "scale-105" : ""
                }`}
              >
                {isSending ? "Sending..." : sent ? "Sent!" : "Send Message"}
                <Send size={18} />
                {sent && (
                  <motion.span
                    className="absolute -right-6 text-cyan-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0], y: [0, -10, 0] }}
                    transition={{ duration: 1.2 }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.span>
                )}
              </Button>
            </div>
          </div>
        </motion.form>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center gap-8 mt-12 text-slate-400"
        >
          <a href="mailto:adityapachouri01@gmail.com" className="hover:text-cyan-400 transition">
            <Mail size={24} />
          </a>
          <a href="https://www.linkedin.com/in/adityapachouri/" target="_blank" className="hover:text-cyan-400 transition">
            <Linkedin size={24} />
          </a>
          <a href="https://github.com/aadityaa29" target="_blank" className="hover:text-cyan-400 transition">
            <Github size={24} />
          </a>
        </motion.div>
      </div>

      {/* 🤖 Floating AI Assistant */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.button
          onClick={() => setIsChatOpen(!isChatOpen)}
          whileHover={{ scale: 1.1 }}
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 font-semibold px-5 py-3 rounded-full shadow-lg flex items-center gap-2 hover:shadow-cyan-400/40 transition-all"
        >
          <MessageCircle size={20} />
          {isChatOpen ? "Close" : "Ask Aditya"}
        </motion.button>

        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-16 right-0 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-72 p-5 backdrop-blur-lg"
            >
              {/* Greeting + Animation */}
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-cyan-400 flex items-center gap-2">
                  <Clock size={16} /> {greeting}
                </h4>
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="text-slate-300 text-sm mb-4">
                {isTyping ? (
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    Aditya’s assistant is typing<span className="animate-pulse">...</span>
                  </motion.span>
                ) : (
                  "Hey there! 👋 I’m Aditya’s assistant — feel free to connect directly."
                )}
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href="mailto:adityapachouri01@gmail.com"
                  className="bg-slate-800 hover:bg-slate-700 text-cyan-400 text-sm px-4 py-2 rounded-lg flex items-center gap-2 transition"
                >
                  <Mail size={16} /> Email Me
                </a>
                <a
                  href="https://www.linkedin.com/in/adityapachouri/"
                  target="_blank"
                  className="bg-slate-800 hover:bg-slate-700 text-cyan-400 text-sm px-4 py-2 rounded-lg flex items-center gap-2 transition"
                >
                  <Linkedin size={16} /> Connect on LinkedIn
                </a>
                <a
                  href="#contact"
                  className="bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 text-sm px-4 py-2 rounded-lg font-semibold shadow-md hover:shadow-cyan-400/30 transition"
                >
                  💬 Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
