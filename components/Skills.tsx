"use client";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Skills" title="Technologies I work with" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-line bg-raise p-6 transition-colors hover:border-accent/50"
            >
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-line bg-accent-soft/50 px-2.5 py-1 font-mono text-xs text-ink-soft"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
