"use client";
import { motion } from "framer-motion";
import { Download, Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { profile, stats } from "@/lib/data";
import { CopyEmail } from "./CopyEmail";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 1.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero() {
  return (
    <header
      id="top"
      className="relative overflow-hidden pt-36 pb-24 md:pt-40 md:pb-32"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
        <motion.div
          animate={{ y: [0, -25, 0], x: [0, 12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] top-[30%] h-40 w-40 rounded-full bg-accent-ink/25 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[55%] h-32 w-32 rounded-full bg-accent/25 blur-3xl"
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-6xl px-6"
      >
        <motion.h1
          variants={item}
          className="font-display text-[clamp(2.4rem,6vw,4rem)] font-extrabold leading-[1.05] tracking-tight"
        >
          {profile.name}
          <br />
          <span className="text-gradient">Full-Stack Developer</span>
          <span className="text-ink-soft"> & Software Engineer</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-3xl text-[clamp(1rem,1.6vw,1.1rem)] leading-relaxed text-ink-soft"
        >
          {profile.summary}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-accent px-6 py-3 text-sm font-semibold text-white shadow-lift transition-transform hover:-translate-y-0.5"
          >
            Get in touch
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Download size={16} />
            Download resume
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-5 text-sm">
          <CopyEmail
            className="inline-flex items-center gap-2 font-mono text-ink-faint transition-colors hover:text-accent"
            successClassName="text-accent"
          >
            <Mail size={14} /> {profile.email}
          </CopyEmail>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 font-mono text-ink-faint transition-colors hover:text-accent"
          >
            <Github size={14} /> github
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 font-mono text-ink-faint transition-colors hover:text-accent"
          >
            <Linkedin size={14} /> linkedin
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-14 grid max-w-2xl grid-cols-2 gap-8 md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.lbl}>
              <div className="font-display text-2xl font-bold text-gradient md:text-3xl">
                {s.num}
              </div>
              <div className="mt-1 text-xs text-ink-faint">{s.lbl}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </header>
  );
}
