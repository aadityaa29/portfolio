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
  ArrowUpRight,
  Radio,
} from "lucide-react";
import { toast } from "sonner";

type FormData = {
  name: string;
  email: string;
  message: string;
};

const SOCIALS = [
  {
    icon: Mail,
    label: "Email",
    value: "adityapachouri01@gmail.com",
    href: "mailto:adityapachouri01@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/adityapachouri",
    href: "https://www.linkedin.com/in/adityapachouri/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "/aadityaa29",
    href: "https://github.com/aadityaa29",
  },
];

const TOAST_STYLE = {
  success: {
    background: "#0A0A0C",
    color: "#F3F2EE",
    border: "1px solid rgba(255,90,43,0.4)",
    borderRadius: "12px",
  },
  error: {
    background: "#0A0A0C",
    color: "#F3F2EE",
    border: "1px solid rgba(239,68,68,0.4)",
    borderRadius: "12px",
  },
};

/* ------------------------------------------------------------------ */
/*  Contact form panel                                                 */
/* ------------------------------------------------------------------ */
function ContactForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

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

      toast.success("Message sent successfully", {
        description: "Thanks for reaching out — I'll get back to you soon.",
        duration: 4000,
        style: TOAST_STYLE.success,
      });

      setSent(true);
      reset();
      setTimeout(() => setSent(false), 3000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message", {
        description:
          "Please try again later, or email me directly at adityapachouri01@gmail.com",
        duration: 5000,
        style: TOAST_STYLE.error,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm"
    >
      {/* Terminal header */}
      <div className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-2 font-[var(--font-mono)] text-[11px] text-[#6B6F76]">
          aditya@dev:~/contact
        </span>
      </div>

      {sent && (
        <motion.div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FF5A2B]/10 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5 }}
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 p-8">
        <p className="mb-6 font-[var(--font-mono)] text-xs text-[#6B6F76]">
          $ send --message
        </p>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
              Your Name
            </label>
            <input
              {...register("name", { required: true })}
              type="text"
              placeholder="John Doe"
              className="w-full rounded-lg border border-white/10 bg-white/[0.02] p-3 text-sm text-[#F3F2EE] placeholder-[#4A4D52] outline-none transition-colors duration-300 focus:border-[#FF5A2B]/50 focus:ring-1 focus:ring-[#FF5A2B]/30"
            />
          </div>

          <div>
            <label className="mb-2 block font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
              Your Email
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-white/10 bg-white/[0.02] p-3 text-sm text-[#F3F2EE] placeholder-[#4A4D52] outline-none transition-colors duration-300 focus:border-[#FF5A2B]/50 focus:ring-1 focus:ring-[#FF5A2B]/30"
            />
          </div>

          <div>
            <label className="mb-2 block font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
              Message
            </label>
            <textarea
              {...register("message", { required: true })}
              rows={4}
              placeholder="Tell me about your project, role, or idea..."
              className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.02] p-3 text-sm text-[#F3F2EE] placeholder-[#4A4D52] outline-none transition-colors duration-300 focus:border-[#FF5A2B]/50 focus:ring-1 focus:ring-[#FF5A2B]/30"
            />
          </div>

          <Button
            type="submit"
            disabled={isSending}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#FF5A2B] font-medium text-[#0A0A0C] transition-all duration-300 hover:bg-[#FF7A50] disabled:opacity-60"
          >
            {isSending ? "Sending..." : sent ? "Sent" : "Send Message"}
            {sent ? (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center"
              >
                <Sparkles className="h-4 w-4" />
              </motion.span>
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Info + socials panel                                               */
/* ------------------------------------------------------------------ */
function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      viewport={{ once: true }}
      className="flex flex-col gap-6"
    >
      {/* availability card */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-emerald-400">
            available for work
          </span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#B4B8BF]">
          Open to internships, freelance projects, and collaborations.
          Usually replies within a day.
        </p>
      </div>

      {/* direct links */}
      <div className="flex flex-col gap-3">
        {SOCIALS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target={social.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:border-[#FF5A2B]/40 hover:bg-white/[0.035]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.04] text-[#8B9098] transition-colors group-hover:bg-[#FF5A2B]/10 group-hover:text-[#FF5A2B]">
                <social.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
                  {social.label}
                </p>
                <p className="text-sm text-[#F3F2EE]">{social.value}</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#6B6F76] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF5A2B] group-hover:opacity-100" />
          </a>
        ))}
      </div>

      {/* quote / note */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[#6B6F76]">
          note
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#8B9098]">
          The clearer the brief, the faster I can tell you if it&apos;s a
          fit — feel free to include scope, timeline, or role details.
        </p>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating terminal-style chat widget                                */
/* ------------------------------------------------------------------ */
function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [greeting, setGreeting] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setIsTyping(true);
    const timeout = setTimeout(() => setIsTyping(false), 1100);
    return () => clearTimeout(timeout);
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-16 right-0 w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0C] shadow-2xl shadow-black/60"
          >
            {/* terminal chrome */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close"
                className="text-[#6B6F76] transition-colors hover:text-[#FF5A2B]"
              >
                <X size={15} />
              </button>
            </div>

            <div className="p-5">
              <p className="flex items-center gap-2 font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#FF5A2B]">
                <Clock size={13} />
                {greeting}
              </p>

              <p className="mt-3 min-h-[36px] text-sm leading-relaxed text-[#B4B8BF]">
                {isTyping ? (
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="font-[var(--font-mono)] text-xs text-[#6B6F76]"
                  >
                    assistant is typing...
                  </motion.span>
                ) : (
                  "Hey — I'm not around right now, but here's the fastest way to reach Aditya directly."
                )}
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <a
                  href="mailto:adityapachouri01@gmail.com"
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F3F2EE] transition-colors hover:border-[#FF5A2B]/40 hover:text-[#FF5A2B]"
                >
                  <Mail size={15} /> Email directly
                </a>
                <a
                  href="https://www.linkedin.com/in/adityapachouri/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#F3F2EE] transition-colors hover:border-[#FF5A2B]/40 hover:text-[#FF5A2B]"
                >
                  <Linkedin size={15} /> Connect on LinkedIn
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 rounded-lg bg-[#FF5A2B] px-3.5 py-2.5 text-sm font-medium text-[#0A0A0C] transition-colors hover:bg-[#FF7A50]"
                >
                  <Send size={15} /> Use the form instead
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0A0C] px-5 py-3 font-medium text-[#F3F2EE] shadow-lg shadow-black/40 backdrop-blur-md transition-colors hover:border-[#FF5A2B]/40"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <MessageCircle size={17} className="text-[#FF5A2B]" />
        <span className="font-[var(--font-mono)] text-xs uppercase tracking-widest">
          {isOpen ? "Close" : "Ask Aditya"}
        </span>
      </motion.button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main section                                                       */
/* ------------------------------------------------------------------ */
export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0A0A0C] py-28 text-[#F3F2EE]"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,90,43,0.06),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-4 flex items-center justify-center gap-2 font-[var(--font-mono)] text-xs uppercase tracking-widest text-[#8B9098]"
        >
          <span className="text-[#FF5A2B]">//</span>
          get in touch
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          viewport={{ once: true }}
          className="text-center font-[var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl"
        >
          Let&apos;s Work <span className="text-[#FF5A2B]">Together</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-[#8B9098]"
        >
          Have an idea, a role, or a project in mind? Send a message or reach
          out directly — I read everything myself.
        </motion.p>

        {/* ================= FORM + INFO ================= */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>

      <FloatingChat />
    </section>
  );
}