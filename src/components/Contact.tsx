"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Send, Linkedin, Github } from "lucide-react";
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
      className="py-24 bg-slate-950 text-white border-t border-slate-800"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Let’s <span className="text-cyan-400">Work Together</span>
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-slate-400 max-w-xl mx-auto mb-12"
        >
          Have an idea, startup, or project? Let’s collaborate to build
          something intelligent and scalable using modern full-stack and AI
          technologies.
        </motion.p>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl shadow-lg p-8 text-left max-w-2xl mx-auto"
        >
          <div className="mb-5">
            <label className="block text-slate-300 font-medium mb-2">
              Your Name
            </label>
            <input
              {...register("name", { required: true })}
              type="text"
              placeholder="John Doe"
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none transition"
            />
          </div>

          <div className="mb-5">
            <label className="block text-slate-300 font-medium mb-2">
              Your Email
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="you@example.com"
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none transition"
            />
          </div>

          <div className="mb-6">
            <label className="block text-slate-300 font-medium mb-2">
              Message
            </label>
            <textarea
              {...register("message", { required: true })}
              rows={4}
              placeholder="Tell me about your project..."
              className="w-full bg-slate-800/60 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 outline-none transition resize-none"
            />
          </div>

          <div className="flex justify-center">
            <Button
              type="submit"
              disabled={isSending}
              className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2"
            >
              {isSending ? "Sending..." : sent ? "Sent!" : "Send Message"}
              <Send size={18} />
            </Button>
          </div>
        </motion.form>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-10 text-slate-400">
          <a
            href="mailto:adityapachouri01@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            <Mail size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/adityapachouri/"
            target="_blank"
            className="hover:text-cyan-400 transition"
          >
            <Linkedin size={22} />
          </a>
          <a
            href="https://github.com/aadityaa29"
            target="_blank"
            className="hover:text-cyan-400 transition"
          >
            <Github size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
