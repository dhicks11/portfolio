"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { modes } from "@/data/resume";

export default function Modes() {
  return (
    <SectionWrapper id="modes">
      <div className="section-header">
        <span className="section-number">02</span>
        <span className="section-word">How I work</span>
      </div>
      <h2 className="editorial-heading text-4xl md:text-5xl lg:text-6xl mt-4 mb-14 leading-[1.1]">
        Three modes, <span className="text-accent">one person.</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 md:items-start">
        {modes.map((mode, i) => (
          <motion.article
            key={mode.title}
            className={`hard-card overflow-hidden ${i === 1 ? "md:mt-8" : ""}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
          >
            <div
              className={`window-bar ${
                i === 1
                  ? "bg-[var(--color-accent)] text-[var(--color-background)]"
                  : "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
              }`}
            >
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="window-dot" />
                <span className="window-dot" />
                <span className="window-dot" />
              </span>
              <span>{mode.file}</span>
            </div>
            <div className="p-6 md:p-7">
              <h3 className="editorial-heading text-3xl text-accent mb-3">
                {mode.title}
              </h3>
              <p className="text-[0.95rem] leading-[1.7] mb-5">{mode.body}</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
                {mode.proof}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
