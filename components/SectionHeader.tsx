"use client";
import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  title: string;
}

export function SectionHeader({ eyebrow, title }: Props) {
  return (
    <div className="mb-10">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="mb-3 flex items-center gap-3"
      >
        <span className="h-[2px] w-7 rounded bg-accent" />
        <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-accent-ink">
          {eyebrow}
        </span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display text-[clamp(1.6rem,3.4vw,2.2rem)] font-bold tracking-tight"
      >
        {title}
      </motion.h2>
    </div>
  );
}
