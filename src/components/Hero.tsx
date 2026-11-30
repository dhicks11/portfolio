"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo, highlights, credentialTicker } from "@/data/resume";

const swapWords = ["Engineer", "Builder", "Creator", "Innovator"];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const [currentWord, setCurrentWord] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % swapWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Photo — full-bleed on the right, dissolving into the page (desktop only) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[44%] pointer-events-none">
        <div className="relative w-full h-full hero-photo-mask">
          {!imageError ? (
            <Image
              src="/profile.jpg"
              alt={`${personalInfo.name}, ${personalInfo.title}`}
              fill
              preload
              sizes="44vw"
              className="object-cover hero-photo-img"
              style={{ objectPosition: "50% 15%" }}
              onError={() => setImageError(true)}
            />
          ) : null}
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/[0.07] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-24 pb-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-7xl mx-auto w-full lg:max-w-[56%]"
        >
          <div className="border-l-2 border-[var(--color-accent)] pl-5 lg:pl-9">
            <motion.div variants={item} className="section-header mb-3.5">
              <span className="section-number">01</span>
              <span className="section-word">Portfolio</span>
            </motion.div>

            <motion.div
              variants={item}
              className="inline-flex items-center gap-2.5 mb-5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-mono text-[var(--color-muted)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Currently: R&amp;D Intern @ JMP (SAS) &middot; Shipping Hicks Digital client work
            </motion.div>

            <motion.h1
              variants={item}
              className="editorial-heading text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.2rem] leading-[1.02] tracking-tight mb-5"
            >
              <span className="text-foreground">
                {personalInfo.name.split(" ")[0]}
              </span>
              <br />
              <span className="text-foreground">
                {personalInfo.name.split(" ")[1]}
              </span>
              <span className="text-[var(--color-hint)] mx-3 font-light">
                /
              </span>
              <span
                className="relative inline-block h-[1.2em] overflow-hidden"
                style={{ verticalAlign: "-0.2em" }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={swapWords[currentWord]}
                    className="inline-block text-accent leading-[1.2] pr-[0.08em]"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    {swapWords[currentWord]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-foreground text-lg md:text-xl max-w-xl leading-[1.65] mb-7"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-3 mb-8">
              <Link href="/contact" className="btn-pill btn-primary">
                Get in Touch
              </Link>
              <a
                href="https://calendly.com/daylenhicks10"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-outline"
                aria-label="Book a call on Calendly"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Book a Call
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="grid grid-cols-2 md:grid-cols-4 max-w-2xl rounded-md border border-[var(--color-border)] overflow-hidden"
            >
              {highlights.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`text-center px-3 py-4 md:px-4 md:py-5 bg-[var(--color-surface)] ${
                    i < highlights.length - 1
                      ? "border-r border-[var(--color-border)]"
                      : ""
                  } ${stat.glow ? "bg-[var(--color-accent-soft)]" : ""}`}
                >
                  <p
                    className={`stat-number text-xl md:text-[1.6rem] ${
                      stat.glow ? "" : "text-foreground"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="stat-label mt-1 text-[0.6rem] md:text-[0.65rem]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Credentials strip — fills the lower whitespace, doubles as a quick-scan summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 border-t border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 h-14 flex items-center gap-6 md:gap-10 overflow-x-auto font-mono text-[11px] md:text-xs text-[var(--color-muted)] tracking-wide whitespace-nowrap">
          {credentialTicker.map((c) => (
            <span key={c.label} className="shrink-0">
              {c.label} &middot;{" "}
              <span className="text-foreground font-medium">{c.value}</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
