"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

interface VolunteerEntry {
  organization: string;
  activity: string;
  date: string;
  location?: string;
  hours?: number;
  upcoming?: boolean;
  image?: string;
}

const volunteerWork: VolunteerEntry[] = [
  {
    organization: "Boys 2 Men AI Workshop",
    activity:
      "Delivered an AI literacy workshop to 30+ young men in Halifax County — covering practical AI tools, career paths in tech, and hands-on demos.",
    location: "Roanoke Rapids, NC",
    date: "May 2026",
    image: "/community/boys2men-workshop.jpg",
  },
  {
    organization: "Northampton County Schools — AI Workshop",
    activity:
      "Partnered with Northampton County Schools to deliver an AI education session for students, focused on real-world applications and pathways into tech careers.",
    location: "Northampton County, NC",
    date: "Jul. 2026",
  },
  {
    organization: "First Presbyterian Church",
    activity: "Packing plates for the homeless and less fortunate",
    hours: 2,
    date: "Mar. 2026",
  },
];

const services = [
  {
    title: "College Transition Guidance",
    description:
      "Helping high school students navigate the leap to college — from applications and scholarships to what the first semester actually looks like. I made this transition from a rural community and want to make it smoother for the next generation.",
  },
  {
    title: "Motivational Speaking",
    description:
      "Sharing my journey from Northampton County to NC A&T, hackathon stages, and the tech industry. Available for schools, youth programs, and community organizations looking to inspire the next wave of builders.",
  },
  {
    title: "General Consultations",
    description:
      "One-on-one conversations about getting into tech, choosing a major, building a portfolio, or starting your first project. No question is too basic — I'm here to help you get started.",
  },
];

export default function Community() {
  return (
    <SectionWrapper id="community">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <div>
          <div className="section-header">
            <span className="section-number">04</span>
            <span className="section-word">Give Back</span>
          </div>
          <h2 className="editorial-heading text-4xl md:text-5xl lg:text-6xl mt-4 leading-[1.1]">
            Building a
            <br />
            <span className="text-accent">Bridge Home</span>
          </h2>
        </div>
        <p className="text-[var(--color-muted)] max-w-md text-base leading-[1.75]">
          I&apos;m building a gateway program to give back to my community —
          making the path from where I started to where I am now a little
          clearer for those coming next.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            className="bento-card p-8 md:p-10 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
          >
            <span className="text-5xl font-bold text-accent/15 leading-none block mb-4 font-mono">
              0{i + 1}
            </span>
            <h3 className="editorial-heading text-xl mb-3">{service.title}</h3>
            <p className="text-foreground leading-[1.75] flex-1">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Volunteer Service Log */}
      <motion.div
        className="mt-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
      >
        <h3 className="editorial-heading text-2xl mb-6">Community Service</h3>
        <div className="space-y-4">
          {volunteerWork.map((item) => (
            <div
              key={`${item.organization}-${item.date}`}
              className="bento-card overflow-hidden"
            >
              {item.image && (
                <div className="relative w-full h-48 md:h-64">
                  <Image
                    src={item.image}
                    alt={`${item.organization} — group photo`}
                    fill
                    sizes="(max-width: 768px) 100vw, 80vw"
                    className="object-cover object-center"
                  />
                </div>
              )}
              <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-start gap-4 border-l-2 border-accent pl-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="editorial-heading text-lg">
                        {item.organization}
                      </p>
                      {item.upcoming && (
                        <span className="award-badge">Upcoming!</span>
                      )}
                    </div>
                    <p className="text-foreground leading-[1.75]">
                      {item.activity}
                    </p>
                    {item.location && (
                      <p className="text-xs text-[var(--color-muted)] mt-1 font-mono">
                        {item.location}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-[var(--color-muted)] md:text-right shrink-0">
                  {item.hours && (
                    <span className="tag-pill">{item.hours} hrs</span>
                  )}
                  <span className="font-mono">{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="mt-10 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <Link href="/contact" className="btn-pill btn-outline">
          Book a Consultation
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
      </motion.div>
    </SectionWrapper>
  );
}
