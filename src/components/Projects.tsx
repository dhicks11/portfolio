"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import VideoEmbed from "./VideoEmbed";
import { projects } from "@/data/resume";

interface ProjectsProps {
  limit?: number;
  showViewAll?: boolean;
  isMainHeading?: boolean;
}

export default function Projects({ limit, showViewAll = false, isMainHeading = false }: ProjectsProps) {
  const shown = limit ? projects.slice(0, limit) : projects;
  const HeadingTag = isMainHeading ? "h1" : "h2";
  return (
    <SectionWrapper id="projects">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <div>
          <div className="section-header">
            <span className="section-number">01</span>
            <span className="section-word">Work</span>
          </div>
          <HeadingTag className="editorial-heading text-4xl md:text-5xl lg:text-6xl mt-4 leading-[1.1]">
            Featured
            <br />
            <span className="text-accent">Projects</span>
          </HeadingTag>
        </div>
        <p className="text-[var(--color-muted)] max-w-md text-base leading-[1.75]">
          A selection of projects built at hackathons and beyond — from
          AI-powered platforms to surgical robot dashboards.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {shown.map((project, i) => (
          <motion.div
            key={project.name}
            className={`bento-card group relative overflow-hidden ${
              i === 0 ? "md:col-span-2" : ""
            }`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
          >
            <div className="p-8 md:p-10">
              {/* Top row: badge + date + arrow */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="project-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {project.event && (
                    <span className="award-badge">{project.event}</span>
                  )}
                  <span className="text-xs text-[var(--color-muted)] font-mono">
                    {project.date}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full border border-[var(--color-border)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:border-accent group-hover:bg-[var(--color-accent-soft)]">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-accent"
                    aria-hidden="true"
                  >
                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                  </svg>
                </div>
              </div>

              <h3 className="editorial-heading text-2xl md:text-3xl lg:text-4xl mt-4 mb-5 group-hover:text-accent transition-colors duration-200">
                {project.name}
              </h3>

              {/* Demo video embed if available */}
              {project.videoEmbedUrl && (
                <VideoEmbed
                  embedUrl={project.videoEmbedUrl}
                  title={`${project.name} — demo video`}
                />
              )}

              {/* Project image if available */}
              {project.image && (
                <div className="relative mb-6 rounded-lg overflow-hidden border border-[var(--color-border)] h-48 md:h-64">
                  <Image
                    src={project.image}
                    alt={`${project.name} — product screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              )}

              {/* Photo gallery if available */}
              {project.gallery && project.gallery.length > 0 && (
                <div
                  className={`grid gap-3 mb-6 ${
                    project.gallery.length === 1
                      ? "grid-cols-1"
                      : "grid-cols-2 md:grid-cols-3"
                  }`}
                >
                  {project.gallery.map((src, gi) => (
                    <div
                      key={src}
                      className="relative rounded-lg overflow-hidden border border-[var(--color-border)] h-40 md:h-52"
                    >
                      <Image
                        src={src}
                        alt={`${project.name} — photo ${gi + 1}`}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="text-foreground leading-[1.75] mb-6 max-w-2xl space-y-2.5">
                {project.bullets.map((bullet, j) => (
                  <p key={j}>{bullet}</p>
                ))}
              </div>

              {project.metrics && project.metrics.length > 0 && (
                <ul className="flex flex-wrap gap-3 mb-6" aria-label="Key results">
                  {project.metrics.map((m) => (
                    <li key={m.label} className="metric-chip">
                      <span className="metric-chip-value">{m.value}</span>
                      <span className="metric-chip-label">{m.label}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="tag-pill">
                    {t}
                  </span>
                ))}
              </div>

              {/* Action links row */}
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-link"
                    aria-label={`Visit ${project.name} live site`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/90" />
                    Live Site
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M7 17l9.2-9.2M17 17V7H7" />
                    </svg>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-link"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    GitHub
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M7 17l9.2-9.2M17 17V7H7" />
                    </svg>
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-link"
                    aria-label={`Watch ${project.name} demo video`}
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
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Watch Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {showViewAll && (
        <div className="mt-12 text-center">
          <Link href="/projects" className="btn-pill btn-outline">
            View All Projects
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </Link>
        </div>
      )}
    </SectionWrapper>
  );
}
