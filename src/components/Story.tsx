"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { storyTimeline } from "@/data/resume";

export default function Story() {
  return (
    <SectionWrapper id="story">
      <div className="section-header">
        <span className="section-number">03</span>
        <span className="section-word">Story</span>
      </div>
      <h2 className="editorial-heading text-4xl md:text-5xl lg:text-6xl mt-4 mb-16 leading-[1.1]">
        How I <span className="text-accent">got here.</span>
      </h2>

      <ol className="timeline space-y-12 md:space-y-4">
        {storyTimeline.map((entry, i) => {
          const left = i % 2 === 0;
          return (
            <motion.li
              key={entry.title}
              className="relative pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div
                className={
                  left
                    ? "md:col-start-1 md:text-right"
                    : "md:col-start-2"
                }
              >
                <span className="timeline-tag">{entry.tag}</span>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
                  {entry.date}
                </p>
                <h3 className="editorial-heading text-xl md:text-2xl mt-1 mb-2">
                  {entry.title}
                </h3>
                <p
                  className={`text-[0.95rem] leading-[1.7] text-[var(--color-muted)] max-w-md ${
                    left ? "md:ml-auto" : ""
                  }`}
                >
                  {entry.body}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </SectionWrapper>
  );
}
