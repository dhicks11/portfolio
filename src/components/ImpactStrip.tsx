"use client";

import { motion } from "framer-motion";
import { impactStats } from "@/data/resume";

export default function ImpactStrip() {
  return (
    <section
      aria-label="Impact in numbers"
      className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto pt-20 md:pt-24"
    >
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {impactStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="hard-card p-4 md:p-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.45, ease: "easeOut" }}
          >
            <p className="font-[family-name:var(--font-display)] font-bold text-2xl md:text-3xl leading-none text-accent">
              {stat.value}
            </p>
            <p className="mt-2 text-xs leading-snug text-[var(--color-muted)]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
