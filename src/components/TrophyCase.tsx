"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { trophies } from "@/data/resume";

export default function TrophyCase() {
  return (
    <SectionWrapper id="wins">
      <div className="section-header">
        <span className="section-number">04</span>
        <span className="section-word">Wins</span>
      </div>
      <h2 className="editorial-heading text-4xl md:text-5xl lg:text-6xl mt-4 mb-14 leading-[1.1]">
        Trophy <span className="text-accent">case.</span>
      </h2>

      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {trophies.map((t, i) => (
          <motion.li
            key={t.title}
            className={`hard-card aspect-square p-5 flex flex-col justify-between ${
              i === 0 ? "bg-[var(--color-accent-soft)]" : ""
            }`}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: "easeOut" }}
          >
            <span className="font-[family-name:var(--font-display)] font-bold text-3xl md:text-4xl text-accent leading-none">
              {t.rank}
            </span>
            <div>
              <p className="font-semibold leading-tight text-[0.95rem] md:text-base">
                {t.title}
              </p>
              <p className="mt-1 font-mono text-[10px] md:text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
                {t.detail}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
