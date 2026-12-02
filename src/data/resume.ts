export const personalInfo = {
  name: "Daylen Hicks",
  title: "Software Engineer & AI Developer",
  email: "hicksdigital.dev@gmail.com",
  github: "https://github.com/dhicks11",
  linkedin: "https://linkedin.com/in/daylenhicks",
  bio: "I'm a Computer Science student at NC A&T. I built Kairos, an AI-agent security platform that won 1st place at HackNCAT 10.0, and I Got Next, a pickup basketball platform live across multiple cities. I'm an R&D intern at JMP (SAS Institute), and I run Hicks Digital on the side, building sites and automations for small businesses.",
};

export const highlights = [
  { value: "1st", label: "HackNCAT 10.0", glow: true },
  { value: "$10K", label: "HBCU Challenge Win" },
  { value: "3.6", label: "GPA at NC A&T" },
];

export const credentialTicker = [
  { label: "Founder", value: "Hicks Digital" },
  { label: "R&D Intern", value: "JMP (SAS Institute)" },
  { label: "1st Place", value: "HackNCAT 10.0" },
];

export const skills = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML/CSS", "Perl", "XML/DITA"],
  },
  {
    category: "Frameworks",
    items: ["React", "Next.js", "Node.js", "FastAPI"],
  },
  {
    category: "Developer Tools",
    items: ["Git", "GitHub", "Jenkins", "Perforce (P4V)", "Jira", "Confluence", "Oxygen XML", "VS Code", "Vercel", "Supabase", "Docker", "Airtable"],
  },
  {
    category: "Libraries & Platforms",
    items: ["Firebase", "Streamlit", "NumPy", "Pandas", "Plotly", "Tableau", "Stripe", "AI Tools (Claude, Gemini, ChatGPT)"],
  },
  {
    category: "Cloud & Deployment",
    items: ["AWS (EC2, Amazon Bedrock)", "Firebase", "Vercel", "Google Cloud Platform", "Railway"],
  },
  {
    category: "AI & System Design",
    items: [
      "Responsible AI",
      "Human-in-the-Loop Systems",
      "LLM Evaluation & RLHF",
      "Prompt Engineering",
    ],
  },
];

export const experience = [
  {
    company: "JMP Statistical Discovery (SAS Institute)",
    role: "Technical Writing Intern, R&D DevOps",
    location: "Cary, NC",
    dates: "May 2026 – Present",
    tech: "Python, JSL, Perl, XML/DITA, Oxygen XML, Perforce, Jira, Confluence",
    bullets: [
      "Engineered Python menucascade automation for the FrameMaker-to-oXygen XML/DITA migration — a production run converted 1,574 menu paths across 52 files with 0 failures; featured in the JMP R&D Development Update",
      "Built XML/DITA analysis tooling that scanned 1,826 files and 271,066 element instances to surface unused-element review candidates; a companion linter across 21 books caught a counting error before it shipped",
      "JMP-12987: standardized date formats across 37 JMP sample data tables and 72 columns; final validation showed no remaining flagged tables and unchanged row and column structures",
      "JMPDOC-3428: grew a screenshot task into a centralized comparison and review workflow for JMP 2027 accessibility and UI changes, with automated comparison statuses, side-by-side and difference review, retake tracking, and manual-review fallbacks",
      "Used AI as an engineering accelerator (prototyping, edge cases, unfamiliar tech) while owning success criteria, testing against real documentation, and validation; subject-matter experts reviewed every tool before production use. Turned manual steps into dry-run workflows, linters, dashboards, and audit reports",
    ],
  },
  {
    company: "I Got Next",
    role: "Founder & Lead Developer",
    location: "Remote",
    dates: "Jan. 2026 – Present",
    tech: "Next.js, TypeScript, React, Firebase, Stripe, Google Maps API, Airtable",
    bullets: [
      "Built and scaled a full-stack pickup basketball platform live across multiple cities; shipped 18 routes including player map, facility dashboard, admin panel, and public profiles",
      "Engineered B2B Stripe pipeline targeting YMCAs and parks & rec departments with 3 facility pricing tiers ($199–$699/mo) and a $5.99/mo player Pro tier; integrated Airtable for facility lead capture and CRM",
    ],
    liveUrl: "https://igotnextapp.vercel.app",
  },
  {
    company: "Hicks Digital",
    role: "Founder | Web Development, AI Consulting & Workshops",
    location: "Remote / Greensboro, NC",
    dates: "Jan. 2026 – Present",
    bullets: [
      "Designed and shipped a 5-page marketing site for R. Hicks Landscaping LLC (Hampton Roads, VA) — service pages, online booking, a photo gallery, and click-to-call/email contact — giving a local landscaping business a professional web presence and lead funnel",
      "Delivered AI literacy workshop to 30+ students (Boys 2 Men, Roanoke Rapids, May 2026); drafted GoHighLevel automation proposal for GROW nonprofit serving Halifax County",
      "Executed 25+ cold outreach campaigns across 2 counties; secured paid brand partnerships and AI consulting engagements with local businesses",
    ],
    liveUrl: "https://daylenhicks.com/services",
  },
  {
    company: "North Carolina A&T State University — Aggie Suites F",
    role: "Resident Assistant",
    location: "Greensboro, NC",
    dates: "Jul. 2026 – Present",
    bullets: [
      "Incoming Resident Assistant responsible for well-being, academic success, and community development of residents in Aggie Suites F",
      "Planned programming includes an AI & Career Readiness Workshop Series and monthly community-building events to support resident engagement and retention",
    ],
  },
  {
    company: "Handshake",
    role: "LLM / Generative AI Engineer",
    location: "Remote",
    dates: "Feb. 2026 – Present",
    bullets: [
      "Benchmark output quality across 3 LLMs (Claude, Gemini, ChatGPT) using structured evaluation criteria, identifying performance gaps and selecting optimal models for production use cases",
      "Perform RLHF-style feedback by rating and ranking hundreds of model responses; clean and curate training datasets to reduce noise and improve pipeline accuracy",
    ],
  },
  {
    company: "Northampton County Schools",
    role: "Tech Leader & FRC Team Captain",
    location: "Gaston, NC",
    dates: "Aug. 2024 – May 2025",
    bullets: [
      "Chartered the school's inaugural FIRST Robotics Competition team (RoboJags), leading 10+ members to two Rookie All-Star awards, a state championship, and the FRC World Championship in Houston, TX; secured a NASA robotics grant and NC A&T sponsorship",
    ],
    articleUrl: "https://www.roanoke-chowannewsherald.com/news/northamptons-robojags-team-competes-in-world-championship-203047",
  },
];

interface Project {
  name: string;
  event: string;
  date: string;
  tech: string[];
  bullets: string[];
  liveUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  videoEmbedUrl?: string;
  image?: string;
  gallery?: string[];
  metrics?: { value: string; label: string }[];
}

export const projects: Project[] = [
  {
    name: "Kairos",
    event: "1st Place, HackNCAT 10.0 — Cisco Track",
    date: "Nov. 2026",
    tech: ["FastAPI", "Python 3.13", "Next.js", "React", "Supabase", "PostgreSQL", "Railway", "Groq"],
    bullets: [
      "Built the core backend of an AI-agent security platform in a 4-person, 3-day hackathon — won 1st place in Cisco's \"Securing the Future of Human-AI Coexistence\" track at HackNCAT 10.0 (Architect tier)",
      "Designed a 9-table Postgres schema with row-level security and shipped 7 production migrations on Supabase, deployed via FastAPI on Railway",
      "Built a rule-based correlation engine that links login, phishing, and AI-agent alerts into one incident with code-computed risk scores — so an AI that gets fooled can't talk its way down to a lower threat level",
      "Implemented a tamper-evident audit log using a SHA-256 hash chain, with an API endpoint that finds the first altered record",
      "Built a human-in-the-loop approval system — phone approvals that time out, a two-person rule, conflict-of-interest checks, and reversible containment (lock, freeze, kill switch)",
      "Added fail-closed role-based access control and a two-person false-positive workflow; wrote 66 engine tests across 7 merged PRs (~3,500 lines, 78 files)",
    ],
    githubUrl: "https://github.com/SWEthan098/HackNCAT-10.0",
    metrics: [
      { value: "1st", label: "Cisco track" },
      { value: "66", label: "engine tests" },
      { value: "9", label: "Postgres tables" },
    ],
    videoEmbedUrl: "https://www.youtube.com/embed/RPMzkU6-tSg",
  },
  {
    name: "TruBen — Benefits, Made Clear",
    event: "Truist Ascent Immersion",
    date: "Oct. 2026",
    tech: ["React", "Vite", "Tailwind", "FastAPI", "Retrieval (RAG)", "Mock Workday API"],
    bullets: [
      "AI benefits guide for new hires that follows Discover, Understand, Decide: a short quiz shows which benefits apply, plain-language answers cite the source document, page, and passage, and three packages (Essential, Balanced, Comprehensive) lead to a personal enrollment checklist",
      "Answers only from approved documents and hands off to HR when the answer is not there; built on synthetic data and a mocked Workday API, with an accessible list view alongside chat",
    ],
    image: "/projects/truben.png",
  },
  {
    name: "JMP Documentation Automation Suite",
    event: "JMP Statistical Discovery (SAS)",
    date: "May – Aug. 2026",
    tech: ["Python", "JSL", "XML/DITA", "Oxygen XML", "Perforce", "Dashboards"],
    bullets: [
      "Menucascade conversion (1,574 paths, 52 files, 0 failures), XML/DITA analyzer (1,826 files, 271,066 element instances), XML Book Analyzer linter (21 books), and a centralized screenshot comparison workflow for JMP 2027",
      "Built dry-run, audit logging, and validation into each tool, then shared results through dashboards and structured audit reports for team review",
    ],
    metrics: [
      { value: "1,574", label: "paths converted" },
      { value: "0", label: "failures" },
      { value: "1,826", label: "files scanned" },
    ],
  },
  {
    name: "I Got Next Court Digital Twin",
    event: "OpenUSD / NVIDIA Omniverse",
    date: "2026",
    tech: ["Python", "OpenUSD", "NVIDIA Omniverse", "Validation"],
    bullets: [
      "Turns a pickup court listing into an animated 3D scene and blocks export until a dry-run validation pass succeeds, so bad listing data never becomes a scene",
    ],
    githubUrl: "https://github.com/dhicks11/igotnext_court_twin",
  },
  {
    name: "Warehouse Simulation with OpenUSD",
    event: "NVIDIA Omniverse",
    date: "2026",
    tech: ["Python", "OpenUSD", "NVIDIA Omniverse"],
    bullets: [
      "Builds a 3D warehouse (10 shelves, 2 pallets) as code, animates a robot across 241 timeline samples, and refuses to export unless references and a collision sweep validate first",
    ],
  },
  {
    name: "Scholar Shield",
    event: "1st Place, TMCF × CSAA × Guidewire HBCU Innovation Challenge",
    date: "Jun. 2026",
    tech: ["Product Strategy", "Pitch Development", "Insurance", "Market Research"],
    bullets: [
      "Pitched a scholarship protection insurance product to CSAA Insurance Group and Guidewire executives as part of Team dreamZ — winning 1st place and a $10K prize among competing HBCU teams nationwide",
      "Iterated the pitch through multiple rounds of live coach and executive feedback, carrying it from customer discovery through a Business Model Canvas and 10-section business plan (BP10) to the final judged pitch",
    ],
    // Drop TMCF photos into public/projects/tmcf/ and list them here, e.g.:
    // gallery: ["/projects/tmcf/pitch.jpg", "/projects/tmcf/team.jpg"],
    metrics: [
      { value: "1st", label: "nationwide" },
      { value: "$10K", label: "prize" },
    ],
  },
  {
    name: "PitchPad",
    event: "1st Place, Hack NCAT",
    date: "Mar. 2026",
    tech: [
      "Next.js",
      "FastAPI",
      "GPT-4o",
      "Whisper",
      "Groq",
      "Supabase",
      "Vercel",
      "Railway",
    ],
    bullets: [
      "Built an AI-powered pitch practice platform as deployment & infrastructure lead; architected a Next.js/Vercel frontend and FastAPI/Railway backend serving real-time AI feedback for the Lenovo \"Ideation to Impact\" challenge",
      "Integrated OpenAI Whisper for live transcription and GPT-4o to auto-generate pitch decks in under 60 seconds; used Groq for low-latency coaching scored on a 1–10 scale",
      "Wired Supabase (PostgreSQL + pgvector + Auth) supporting 2 user roles (Creator/Reviewer) and shareable pitch deck export",
    ],
    liveUrl: "https://pitchpadapp.vercel.app/",
    metrics: [
      { value: "1st", label: "Hack NCAT" },
      { value: "<60s", label: "deck generation" },
    ],
  },
  {
    name: "I Got Next",
    event: "Founder & Lead Developer",
    date: "Jan. 2026 – Present",
    tech: ["Next.js", "TypeScript", "React", "Firebase", "Stripe", "Google Maps API", "Airtable"],
    bullets: [
      "Full-stack pickup basketball platform live across multiple cities — 18 routes including a live player map, facility dashboard, admin panel, and public profiles",
      "B2B Stripe pipeline for YMCAs and parks & rec departments with 3 facility pricing tiers ($199–$699/mo) and a $5.99/mo player Pro tier; Airtable-powered facility lead capture and CRM",
    ],
    liveUrl: "https://igotnextapp.vercel.app",
    image: "/projects/igotnext.png",
    metrics: [
      { value: "18", label: "routes shipped" },
      { value: "3", label: "facility tiers" },
    ],
  },
  {
    name: "Forte",
    event: "FidHacks @ Fidelity",
    date: "May 2026",
    tech: ["Next.js 15", "Gemini 2.0 Flash", "Framer Motion", "Zustand"],
    bullets: [
      "Built a browser-based financial literacy platform with 5 interactive games (salary negotiation vs. live AI, job offer math, budgeting, freelance taxes, 30-year portfolio sim); shipped zero-login product with Gemini 2.0 Flash + server-side scoring in under 24 hours",
    ],
  },
  {
    name: "Aggie Aid",
    event: "NC A&T",
    date: "2026",
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    bullets: [
      "Developed a student resource platform for North Carolina A&T students to access campus tools and information",
    ],
    liveUrl: "https://aggie-aid.vercel.app/",
    image: "/projects/aggieaid.png",
  },
  {
    name: "SurgiControl Robot Arm Dashboard",
    event: "J&J Hackathon",
    date: "2026",
    tech: ["Python", "Streamlit", "Plotly", "Pandas", "Three.js"],
    bullets: [
      "Sole developer on a 4-person team — designed, architected, and built the entire technical solution end-to-end while teammates focused on research and presentation",
      "Built a real-time 3D surgical robot arm dashboard for Johnson & Johnson enabling users to save and replay precise arm positions",
      "Engineered CSV export to log exact arm placement coordinates, enabling data-driven motion pattern analysis",
    ],
    demoUrl: "https://youtu.be/YxTLcg7js5w",
  },
];

export const impactStats = [
  { value: "1,574", label: "menu paths auto-converted at JMP, zero failures" },
  { value: "271K", label: "XML element instances analyzed by my DITA tooling" },
  { value: "66", label: "engine tests written for Kairos" },
  { value: "18", label: "routes shipped on I Got Next" },
  { value: "30+", label: "students taught in an AI literacy workshop" },
  { value: "Top 50", label: "UNCF HBCU STEM scholar nationwide" },
];

export const modes = [
  {
    file: "build.py",
    title: "Build",
    body: "AI systems, automation tooling and full-stack products. Python, FastAPI, Next.js, Supabase, and whatever the problem needs next.",
    proof: "Kairos · JMP automation suite · PitchPad",
  },
  {
    file: "found.md",
    title: "Found",
    body: "I sell what I build. Two companies, real customers, Stripe pipelines and 25+ cold outreach campaigns across two counties.",
    proof: "I Got Next · Hicks Digital",
  },
  {
    file: "teach.key",
    title: "Teach",
    body: "Workshops, a robotics team and campus programming. Whatever I learn, I pass on to whoever's coming up next.",
    proof: "Boys 2 Men workshop · ACM Programs Chair · RoboJags",
  },
];

export const storyTimeline = [
  {
    tag: "The first team",
    date: "Aug. 2024 – May 2025 · Gaston, NC",
    title: "Chartered RoboJags, our school's first FRC team",
    body: "Led 10+ members to two Rookie All-Star awards, a state championship and the FRC World Championship in Houston.",
  },
  {
    tag: "Head start",
    date: "May 2025 · Weldon, NC",
    title: "Two associate degrees before high school graduation",
    body: "Finished an A.A. and an A.S. at Halifax Community College concurrently with my diploma.",
  },
  {
    tag: "Aggie era",
    date: "Aug. 2025 · Greensboro, NC",
    title: "Started Computer Science at NC A&T",
    body: "B.S. in Computer Science, minor in Supply Chain Management.",
  },
  {
    tag: "Founder era",
    date: "Jan. 2026 → now",
    title: "Launched I Got Next and Hicks Digital",
    body: "A pickup basketball platform live across multiple cities, and a studio building sites and automations for small businesses.",
  },
  {
    tag: "First win",
    date: "Mar. 2026",
    title: "1st place at Hack NCAT with PitchPad",
    body: "Led deployment and infrastructure for an AI pitch coach. Same month: named a UNCF Top 50 HBCU STEM scholar.",
  },
  {
    tag: "Industry",
    date: "May 2026 → now · Cary, NC",
    title: "R&D intern at JMP (SAS Institute)",
    body: "Built automation that converted 1,574 menu paths with zero failures, and was featured in the JMP R&D Development Update.",
  },
  {
    tag: "Big stage",
    date: "Jun. 2026",
    title: "1st place and $10K at the HBCU Innovation Challenge",
    body: "Pitched Scholar Shield to CSAA and Guidewire executives with Team dreamZ. Also selected as 1 of 120 for Truist Ascent.",
  },
  {
    tag: "Latest",
    date: "Nov. 2026",
    title: "1st place at HackNCAT 10.0, Cisco track",
    body: "Built the backend for Kairos, an AI-agent security platform, in three days with a team of four.",
  },
];

export const trophies = [
  { rank: "1st", title: "HackNCAT 10.0", detail: "Cisco track · Nov. 2026" },
  { rank: "1st", title: "HBCU Innovation Challenge", detail: "$10K · Jun. 2026" },
  { rank: "1st", title: "Hack NCAT", detail: "PitchPad · Mar. 2026" },
  { rank: "Top 50", title: "UNCF STEM Innovation Summit", detail: "HBCU scholar · Mar. 2026" },
  { rank: "1/120", title: "Truist Ascent Immersion", detail: "Selected nationwide · 2026" },
  { rank: "2×", title: "FRC Rookie All-Star", detail: "RoboJags · 2025" },
  { rank: "★", title: "FRC World Championship", detail: "Houston, TX · 2025" },
];

export const certificate = {
  name: "SJECCD AI Session Certificate",
  date: "Mar. 2026",
  issuer: "San Jose Evergreen Community College District",
  description:
    "Completed intensive AI training covering machine learning fundamentals, neural networks, and responsible AI practices.",
};

export const education = [
  {
    school: "North Carolina A&T State University",
    degree: "B.S. Computer Science, Minor in Supply Chain Management",
    gpa: "3.6",
    dates: "Aug. 2025 – Present",
    location: "Greensboro, NC",
  },
  {
    school: "Halifax Community College",
    degree: "A.A. & A.S. (Concurrent with High School Diploma)",
    dates: "Aug. 2021 – May 2025",
    location: "Weldon, NC",
    highlight: "Earned both A.A. and A.S. degrees concurrently while completing high school — dual enrollment across the full four years.",
  },
];

export const activities = [
  "HackNCAT 10.0 (Nov. 2026) — 1st Place, Cisco Track (Kairos)",
  "HBCU Innovation Challenge (TMCF/CSAA/Guidewire, Jun. 2026) — 1st Place, $10K",
  "TMCF Leadership Institute 2026 — Coaching Academy",
  "UNCF STEM Innovation Summit — Top 50 HBCU Scholar Nationwide (Mar. 2026)",
  "Truist Ascent Immersion (TMCF x Truist) — 1 of 120 Selected Nationwide (Jun. – Oct. 2026)",
  "UNCF AI Certificate",
  "ACM Programs Chair",
  "Hack NCAT 1st Place",
  "FRC World Championship",
  "FidHacks @ Fidelity",
  "GDG",
];

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];
