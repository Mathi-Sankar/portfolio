"use client";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { quickFacts } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="About" title="A little about me" />
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-4 text-ink-soft"
          >
            <p>
              I build software across the whole spectrum — Python/React web stacks, C#/.NET
              desktop environments, and AWS cloud infrastructure. Over three internships I&apos;ve
              moved between very different problem spaces: HR automation tools, high-performance
              enterprise data applications, and a full platform migration of a mission-critical
              desktop tool.
            </p>
            <p>
              At KLA, I modernized a legacy enterprise tool from Oracle JDK 8 to OpenJDK 25
              with JavaFX 25 — eliminating licensing constraints without breaking existing
              functionality — and earlier built a C#/WPF application that cut data retrieval
              latency by 40% for the client engineering team.
            </p>
            <p>
              Outside of work, I take data-driven ideas from prototype to production: an
              ML-powered trading platform and a semantic search engine over Indian Supreme
              Court judgments.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="glass-strong rounded-2xl p-6 shadow-soft"
          >
            <h3 className="mb-4 text-sm font-semibold">Quick facts</h3>
            <ul className="space-y-0">
              {quickFacts.map((f, i) => (
                <li
                  key={f.label}
                  className={`flex justify-between gap-3 py-2.5 text-sm ${
                    i < quickFacts.length - 1 ? "border-b border-dashed border-line" : ""
                  }`}
                >
                  <span className="text-ink-soft">{f.label}</span>
                  <span className="font-semibold text-ink">{f.value}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
