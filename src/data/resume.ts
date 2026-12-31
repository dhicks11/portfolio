export const personalInfo = {
  name: "Daylen Hicks",
  title: "Software Engineer & AI Developer",
  email: "hicksdigital.dev@gmail.com",
  github: "https://github.com/dhicks11",
  linkedin: "https://linkedin.com/in/daylenhicks",
  bio: "I'm a Computer Science student at NC A&T and an incoming Technology Intern at Wells Fargo for Summer 2027. Right now I build automation as a software engineering intern in JMP's R&D DevOps group, and I built Kairos, an AI-agent security platform that won 1st place at HackNCAT 10.0. I also run Hicks Digital, building websites and AI assistants for small businesses.",
};

export const highlights = [
  { value: "1st", label: "HackNCAT 10.0", glow: true },
  { value: "$10K", label: "HBCU Challenge Win" },
  { value: "3.6", label: "GPA at NC A&T" },
];

export const credentialTicker = [
  { label: "Incoming", value: "Wells Fargo Technology Intern" },
  { label: "SWE Intern", value: "JMP (SAS Institute)" },
  { label: "1st Place", value: "HackNCAT 10.0" },
  { label: "Founder", value: "Hicks Digital" },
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
    company: "Wells Fargo",
    role: "Technology Intern (Incoming)",
    location: "Charlotte, NC",
    dates: "Jun. 2027 – Aug. 2027",
    bullets: [
      "Accepted a Summer 2027 Technology Internship offer in December 2026",
    ],
  },
  {
    company: "JMP Statistical Discovery (SAS Institute)",
    role: "Software Engineering & Automation Intern, R&D DevOps",
    location: "Cary, NC",
    dates: "May 2026 – Present",
    tech: "Python, Jenkins, Perforce, XML/DITA, Oxygen XML, JSL, Jira, Agile",
    bullets: [
      "Engineered Python automation for the FrameMaker-to-oXygen XML/DITA migration that converted 1,574 legacy menu paths across 52 files with zero failures, eliminating an estimated 43–85 hours of manual work; featured in the JMP R&D Development Update",
      "Built the XML Book Analyzer, a Python auditing platform that analyzed 21 documentation books and 1,700+ XML files and surfaced 2,592 content issues before production migration; delivered an interactive migration dashboard for leadership visibility",
      "Developed bulk update tooling that converted 83 date/time columns across 47 sample tables to ISO format with zero remaining failures, and analyzed downstream impact on source code and screenshot workflows",
      "JMPDOC-3428: grew a screenshot task into a centralized comparison and review workflow for JMP 2027 accessibility and UI changes, with automated comparison statuses, side-by-side and difference review, and retake tracking",
      "Benchmarked Claude Code against GitHub Copilot on XML documentation tasks and drafted an AI adoption roadmap for the R&D organization",
      "Presented this work at the COE Undergraduate Experiences Expo (Nov. 2026); year-round role at about 20 hours a week during the semester, alongside RA duties and a full course load",
    ],
  },
  {
    company: "I Got Next",
    role: "Founder & Lead Developer",
    location: "Greensboro, NC",
    dates: "Jan. 2026 – Present",
    tech: "Next.js, TypeScript, React, Firebase, Express, Stripe, Google Maps API",
    bullets: [
      "Pivoted the product from a facility SaaS to a Greensboro pickup runs network that starts at NC A&T: recurring 3v3 and 5v5 runs where players claim a spot and see who's in before they walk to the court",
      "Shipped court finding, GPS check-in, free player stats, a navy redesign, and a live runs page where anyone can start a run; first hosted runs are set for March 2027, with rankings next",
      "Run a team of scheduled AI agents (head engineer, backend, web, platform, QA and security, growth) that coordinate through GitHub issues and pull requests, with backend, Firestore rules, and web checks in CI; I review and merge every change",
    ],
    liveUrl: "https://igotnextapp.vercel.app",
  },
  {
    company: "Hicks Digital",
    role: "Founder & AI Consultant",
    location: "Remote / Greensboro, NC",
    dates: "Jan. 2026 – Present",
    bullets: [
      "Run the full client engagement: scope requirements, present proposals, build Next.js sites and Claude API assistants, and support clients after launch",
      "Designed and shipped a 5-page marketing site for R. Hicks Landscaping LLC (Hampton Roads, VA) — service pages, a photo gallery, and click-to-call/email contact — giving a local landscaping business a professional web presence and lead funnel",
      "Delivered AI literacy workshop to 30+ students (Boys 2 Men, Roanoke Rapids, May 2026); drafted GoHighLevel automation proposal for GROW nonprofit serving Halifax County",
      "Executed 25+ cold outreach campaigns across 2 counties; secured paid brand partnerships and AI consulting engagements with local businesses",
      "Built and deployed a Claude API–powered assistant (the chat widget on this site), designed to run for under $2/month at scale",
    ],
    liveUrl: "https://daylenhicks.com/services",
  },
  {
    company: "North Carolina A&T State University — Aggie Suites F",
    role: "Resident Advisor",
    location: "Greensboro, NC",
    dates: "Jul. 2026 – Present",
    bullets: [
      "Lead a community of 48 residents across the full academic year, supporting academic success, personal development, and a safe, inclusive living environment",
      "Planned and ran a Career Fair Preparation Program with fellow RAs (Sept. 2026): an interactive bulletin board, resume resources, and professional development content ahead of the fall career fair",
      "Run a monthly AI & Career Readiness Workshop Series using the AGGIE programming framework, door decks, and themed bulletin boards",
      "Started an RA of the Month recognition program for the Aggie Suites F RA team; trained in crisis response, conflict resolution, and fire safety, and cover weekly desk and weekend duty rotations",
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
}

export const projects: Project[] = [
  {
    name: "Kairos",
    event: "1st Place, HackNCAT 10.0 — Cisco Track",
    date: "Nov. 2026",
    tech: ["FastAPI", "Python 3.13", "Next.js", "React", "Supabase", "PostgreSQL", "Railway", "Groq"],
    bullets: [
      "Built the core backend of an AI-agent security platform in a 4-person, 3-day hackathon — won 1st place in Cisco's \"Securing the Future of Human-AI Coexistence\" track at HackNCAT 10.0 (Architect tier)",
      "Tested against 48 simulated attacks: without Kairos all 48 reached the AI; with its 4 defense layers only 1 got through. Risk checks run in 0.1 ms with 0 false positives across 148 normal users, and judges attacked the live demo from their phones",
      "Designed a 9-table Postgres schema with row-level security and shipped 7 production migrations on Supabase, deployed via FastAPI on Railway",
      "Built a rule-based correlation engine that links login, phishing, and AI-agent alerts into one incident with code-computed risk scores — so an AI that gets fooled can't talk its way down to a lower threat level",
      "Implemented a tamper-evident audit log using a SHA-256 hash chain, with an API endpoint that finds the first altered record",
      "Built a human-in-the-loop approval system — phone approvals that time out, a two-person rule, conflict-of-interest checks, and reversible containment (lock, freeze, kill switch)",
      "Added fail-closed role-based access control and a two-person false-positive workflow; wrote 66 engine tests across 7 merged PRs (~3,500 lines, 78 files)",
    ],
    githubUrl: "https://github.com/SWEthan098/HackNCAT-10.0",
    videoEmbedUrl: "https://www.youtube.com/embed/RPMzkU6-tSg",
  },
  {
    name: "TruBen — Benefits, Made Clear",
    event: "2nd Place, $1K — Truist Ascent Hackathon",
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
    date: "May 2026 – Present",
    tech: ["Python", "Jenkins", "JSL", "XML/DITA", "Oxygen XML", "Perforce", "Dashboards"],
    bullets: [
      "Menu path conversion (1,574 paths, 52 files, 0 failures), the XML Book Analyzer (21 books, 1,700+ files, 2,592 issues found), ISO date tooling (83 columns, 47 tables), and a centralized screenshot comparison workflow for JMP 2027",
      "Built dry-run, audit logging, and validation into each tool, then shared results through dashboards and structured audit reports for team review",
    ],
  },
  {
    name: "I Got Next Court Digital Twin",
    event: "OpenUSD / NVIDIA Omniverse",
    date: "Nov. 2026",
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
  },
  {
    name: "I Got Next",
    event: "Founder & Lead Developer",
    date: "Jan. 2026 – Present",
    tech: ["Next.js", "TypeScript", "React", "Firebase", "Express", "Stripe", "Google Maps API"],
    bullets: [
      "Greensboro pickup runs network starting at NC A&T: claim a spot in a 3v3 or 5v5 run and see who's in before you leave your room",
      "Live now: court finding, GPS check-in, free player stats, and a runs page where anyone can start a run. First hosted runs are in March 2027; rankings are coming soon",
      "Built with a team of scheduled AI agents that work through GitHub issues and pull requests, gated by CI and founder review",
    ],
    liveUrl: "https://igotnextapp.vercel.app",
    image: "/projects/igotnext.png",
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
  "Wells Fargo Technology Intern, Summer 2027 (offer accepted Dec. 2026)",
  "HackNCAT 10.0 (Nov. 2026) — 1st Place, Cisco Track (Kairos)",
  "Truist Ascent Hackathon (Oct. 2026) — 2nd Place, $1K (Benefits, Made Clear)",
  "HBCU Innovation Challenge (TMCF/CSAA/Guidewire, Jun. 2026) — 1st Place, $10K",
  "Hack NCAT (Mar. 2026) — 1st Place (PitchPad)",
  "TMCF Leadership Institute Scholar (Sept. 2026) — Coaching Academy",
  "UNCF STEM Scholar — Top 50 HBCU Nationwide (2026)",
  "Truist Ascent Immersion (TMCF x Truist) — 1 of 120 Selected Nationwide (Jun. – Oct. 2026)",
  "ACM NC A&T — Programs Chair, Executive Board (Aug. 2025 – Present)",
  "Claude Builders Club — Programming Chair (Nov. 2026 – Present)",
  "GDG on Campus NC A&T — Former Marketing Director, Executive Board",
  "JMP Academy Certified (May 2026)",
  "UNCF AI Certificate (2026)",
  "IBM AI Literacy (Nov. 2026)",
  "Claude Academy: Claude 101, Anthropic (Jul. 2026)",
  "Claude Academy: AI Fluency: Framework and Foundations, Anthropic (Jul. 2026)",
  "Building Trustable AI at 100 MPH, Google AI Learning Lab (Apr. 2026)",
  "FidHacks @ Fidelity",
  "FRC World Championship",
  "NSBE",
];

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];
