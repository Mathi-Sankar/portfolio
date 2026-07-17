"use client";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { experience } from "@/lib/data";
import { renderRich } from "@/lib/rich";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Experience" title="Where I've worked" />
        <div className="relative pl-8">
          {/* Timeline line */}
          <div className="absolute left-2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-accent via-accent/50 to-line" />

          {experience.map((job, idx) => (
            <motion.div
              key={job.version}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pb-12 last:pb-0"
            >
              {/* Dot */}
              <div className="absolute -left-[30px] top-2 h-3 w-3 rounded-full border-[3px] border-accent bg-bg" />

              <span className="mb-3 inline-block rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs text-accent-ink">
                {job.version} · {job.date}
              </span>
              <h3 className="text-lg font-semibold">{job.role}</h3>
              <div className="mb-4 text-sm text-ink-soft">
                <b className="text-ink">{job.org}</b> · {job.location}
              </div>
              <ul className="space-y-2">
                {job.points.map((p, i) => (
                  <li key={i} className="relative pl-5 text-[0.94rem] text-ink-soft">
                    <span className="absolute left-0 text-accent">▹</span>
                    {renderRich(p)}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
