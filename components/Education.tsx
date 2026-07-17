"use client";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { education, achievements } from "@/lib/data";
import { renderRich } from "@/lib/rich";

export function Education() {
  const cards = [
    ...education.map((e) => ({
      title: e.degree,
      meta: `${e.institution}${e.meta ? " · " + e.meta : ""}`,
      body: e.detail,
    })),
    ...achievements.map((a) => ({
      title: a.title,
      meta: a.tag,
      body: a.detail,
    })),
  ];

  return (
    <section id="education" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Background" title="Education & Achievements" />
        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl border border-line bg-raise p-6 transition-colors hover:border-accent/50"
            >
              <h3 className="text-base font-semibold">{c.title}</h3>
              <div className="mt-1 font-mono text-xs text-ink-faint">{c.meta}</div>
              <p className="mt-2.5 text-sm text-ink-soft">{renderRich(c.body)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
