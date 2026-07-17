"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Send } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { profile } from "@/lib/data";
import { CopyEmail } from "./CopyEmail";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const send = () => {
    const subject = encodeURIComponent(
      `Portfolio contact from ${name || "a visitor"}`,
    );
    const body = encodeURIComponent(
      `${msg}\n\n— ${name}${email ? ` (${email})` : ""}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section id="contact" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Contact" title="Get in touch" />
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-6 text-ink-soft">
              I&apos;m currently open to software engineering opportunities. Whether it&apos;s a
              role, a project, or just a question about my work — my inbox is open.
            </p>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-accent" />
                <CopyEmail className="text-ink transition-colors hover:text-accent">
                  {profile.email}
                </CopyEmail>
              </div>
              <div className="flex items-center gap-3">
                <Github size={16} className="text-accent" />
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener"
                  className="text-ink transition-colors hover:text-accent"
                >
                  github.com/Mathi-Sankar
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Linkedin size={16} className="text-accent" />
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener"
                  className="text-ink transition-colors hover:text-accent"
                >
                  linkedin.com/in/mathi-sankar-mr
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-accent" />
                <span className="text-ink-soft">{profile.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-strong rounded-2xl p-8 shadow-soft"
          >
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border-[1.5px] border-line bg-bg px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border-[1.5px] border-line bg-bg px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold">Message</label>
                <textarea
                  rows={5}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Hi Mathi, we'd like to talk about…"
                  className="w-full resize-y rounded-lg border-[1.5px] border-line bg-bg px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                />
              </div>
              <button
                onClick={send}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-accent px-6 py-3 text-sm font-semibold text-white shadow-lift transition-transform hover:-translate-y-0.5"
              >
                {sent ? "Opening mail app…" : "Send message"}
                <Send size={15} />
              </button>
              <p className="text-xs text-ink-faint">
                Opens your email client with the message pre-filled — no data leaves this
                page.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
