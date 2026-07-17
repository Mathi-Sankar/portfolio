"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Projects" title="Things I've built" />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.link}
              target="_blank"
              rel="noopener"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-raise p-8 shadow-soft transition-colors hover:border-accent"
            >
              {/* Gradient sheen on hover */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/5 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-wide">{p.name}</h3>
                  <div className="mt-1 font-mono text-xs text-accent-ink">{p.subtitle}</div>
                </div>
                <ExternalLink
                  size={18}
                  className="text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              </div>

              <p className="mb-4 text-sm text-ink-soft">{p.description}</p>

              <ul className="mb-6 space-y-1.5">
                {p.points.map((pt, idx) => (
                  <li key={idx} className="relative pl-5 text-sm text-ink-soft">
                    <span className="absolute left-0 text-accent">▹</span>
                    {pt}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-accent-soft/50 px-2.5 py-1 font-mono text-xs text-ink-soft"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
