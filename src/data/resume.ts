/**
 * Single source of truth for all portfolio content.
 * Every string here comes from Kshitij_Bhardwaj_Resume.pdf (November 2026, served as public/Kshitij-Bhardwaj-Resume.pdf);
 * wording lightly polished, nothing invented.
 */

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kshitijkb28.github.io",
  name: "Kshitij Bhardwaj",
  title: "Kshitij Bhardwaj — Software Engineer",
  description:
    "Software engineer in Gurugram, India with 3+ years of experience building production web applications and APIs with Python (FastAPI, Flask), PHP (Laravel) and Node.js — most recently building RL environments and rubric-based evaluations for AI coding agents at Ethara AI.",
  year: 2026,
} as const;

export const profile = {
  name: "Kshitij Bhardwaj",
  firstName: "Kshitij",
  lastName: "Bhardwaj",
  initials: "KB",
  role: "Software Engineer",
  city: "Gurugram",
  location: "Gurugram, India",
  timezone: "Asia/Kolkata",
  email: "kshitijbhardwajkb28@gmail.com",
  phone: "+91 97299 16844",
  phoneHref: "tel:+919729916844",
  yearsExperience: 3,
  eyebrow: "Software Engineer · Gurugram, India",
  hook: "3+ years shipping production web apps and APIs — most recently building RL environments and rubric-based evaluations for AI coding agents at Ethara AI.",
  summary: [
    "Software engineer with 3+ years of experience building production web applications and APIs with Python (FastAPI, Flask), PHP (Laravel) and Node.js.",
    "I also handle Linux server setup and deployment — configuring Apache/Nginx, PHP and Node.js environments and shipping projects with security, monitoring and performance tuning.",
  ],
  /** The most recent role, in the past tense like the résumé (Ethara AI, Jan – Nov 2026); the company is linked in place. */
  latestLine:
    "Most recently at Ethara AI I worked on LLM post-training: building RL environments that tested AI coding agents on real-world software tasks, and grading their solutions against task-specific rubrics.",
  latest: {
    label: "Latest",
    role: "Software Engineer",
    company: "Ethara AI",
    href: "https://www.ethara.ai/",
  },
  resumePdf: "/Kshitij-Bhardwaj-Resume.pdf",
  /** Optional portrait (e.g. "/portrait.jpg"). The GitHub avatar is a default identicon, so none is used. */
  photo: null as string | null,
} as const;

export const links = {
  site: { label: "kshitijkb28.github.io", href: "https://kshitijkb28.github.io" },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kshitij-bhardwaj-067240232",
  },
  github: { label: "GitHub", href: "https://github.com/Kshitijkb28" },
} as const;

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

/** Exactly the seven groups on the résumé, top → bottom of the "stack" (one fluorescent tube each on the right wall). */
export const skills: SkillGroup[] = [
  { id: "languages", label: "Languages", items: ["Python", "PHP", "JavaScript", "TypeScript", "Rust", "SQL"] },
  {
    id: "backend",
    label: "Backend",
    items: ["FastAPI", "Flask", "Laravel", "Node.js", "Axum", "REST APIs", "WebSockets", "OAuth2", "Background Jobs"],
  },
  { id: "frontend", label: "Frontend & Mobile", items: ["React", "React Native (Expo)", "HTML5", "CSS3", "Bootstrap"] },
  { id: "data", label: "Databases & Search", items: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Meilisearch"] },
  {
    id: "ai",
    label: "AI / LLM",
    items: ["LLM Evaluation", "RL Environments", "Rubric-based Grading", "Prompt Engineering", "LLM Integration"],
  },
  { id: "devops", label: "DevOps & Cloud", items: ["Linux Server Administration", "Nginx", "Apache", "AWS S3", "Git", "GitHub"] },
  { id: "integrations", label: "Integrations", items: ["Twilio", "Ragic", "CKEditor"] },
];

export const allSkills: string[] = Array.from(new Set(skills.flatMap((g) => g.items)));

export interface Experience {
  id: string;
  index: string;
  company: string;
  href: string;
  location: string;
  role: string;
  period: string;
  start: string;
  end: string;
  bullets: string[];
  tags: string[];
}

export const experience: Experience[] = [
  {
    id: "ethara",
    index: "01",
    company: "Ethara AI",
    href: "https://www.ethara.ai/",
    location: "Gurugram",
    role: "Software Engineer",
    period: "Jan 2026 – Nov 2026",
    start: "2026-01",
    end: "2026-11",
    bullets: [
      "Developed reinforcement-learning (RL) environments that tested LLM coding agents on 4 types of real-world software tasks: resolving pull requests, bug fixing, code comprehension and cross-language code migration.",
      "Evaluated model solutions against task-specific rubrics for correctness, code quality and requirement coverage, producing consistent scores used to measure and improve model performance.",
      "Contributed to LLM post-training: dataset preparation, evaluation pipelines and response-quality improvement.",
      "Built Python (FastAPI, Flask) APIs and backend services that integrate LLMs into AI-powered applications, plus internal tools for model evaluation and prompt optimization.",
    ],
    tags: ["Python", "FastAPI", "Flask", "LLM Evaluation", "RL Environments"],
  },
  {
    id: "mind2web",
    index: "02",
    company: "Mind2web LLP",
    href: "https://mind2web.io/",
    location: "Mohali",
    role: "Software Engineer",
    period: "Aug 2023 – Oct 2025",
    start: "2023-08",
    end: "2025-10",
    bullets: [
      "Delivered features and fixed critical production bugs across 3 client platforms (Yot E-commerce, Remodely, Service Points), spanning backend APIs, databases, background jobs and front-end UI.",
      "Set up and administered Linux servers, configured Apache/Nginx, PHP and Node.js environments, and deployed multiple projects with security, monitoring and performance tuning.",
    ],
    tags: ["PHP", "Laravel", "Node.js", "Linux", "Nginx", "Apache"],
  },
];

export interface Project {
  id: string;
  index: string;
  name: string;
  /** The iron initial that hangs beside the card; one per project, hung down the hall in this order. */
  initial: string;
  href: string;
  /** The link label printed on the résumé. */
  domain: string;
  /** Button text when "Visit {domain}" would not read well (an app-store link). */
  linkLabel?: string;
  /** Short context for the card's top line (the résumé gives no project dates). */
  context: string;
  blurb: string;
  bullets: string[];
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "flatfit",
    index: "01",
    name: "FlatFit",
    initial: "F",
    /* The résumé links the Play Store listing, which is not public yet (it 404s); the app's live site is linked instead. */
    href: "https://flatfit.napnix.in",
    domain: "flatfit.napnix.in",
    context: "Mobile app",
    blurb: "A live flatmate-matching app: the History tab, end to end — from a Rust (Axum) API to the React Native screen.",
    bullets: [
      "Built the full-stack History tab in a live flatmate-matching app, showing every profile a user liked or passed.",
      "Added a paginated Rust (Axum) API endpoint that flags matches, filters out blocked, hidden and inactive profiles, and never reveals who passed on the user.",
      "Built the React Native screen with day grouping, match labels, tap-to-chat and a “Like instead” action for passes.",
    ],
    tags: ["Rust", "Axum", "sqlx", "MariaDB", "React Native (Expo)", "TypeScript"],
  },
  {
    id: "yot",
    index: "02",
    name: "Yot E-commerce",
    initial: "Y",
    href: "https://fuse.systems",
    domain: "fuse.systems",
    context: "Mind2web client",
    blurb: "Search, workflows, notifications and product management for an e-commerce platform.",
    bullets: [
      "Improved product search, workflows and notifications by integrating Meilisearch, Ragic DB and Twilio; built product-management features secured with OAuth2 authentication.",
      "Built background jobs that fetch data from third-party suppliers and automatically update product information.",
    ],
    tags: ["PostgreSQL", "Meilisearch", "Twilio", "Ragic", "OAuth2"],
  },
  {
    id: "remodely",
    index: "03",
    name: "Remodely",
    initial: "R",
    href: "https://remodely.com",
    domain: "remodely.com",
    context: "Mind2web client",
    blurb: "Service booking, dashboards and a customer design flow for bathrooms and interiors.",
    bullets: ["Built service-booking and dashboard modules, and a flow that lets customers design bathrooms and interiors."],
    tags: ["Laravel", "MySQL", "PHP"],
  },
  {
    id: "servicepoints",
    index: "04",
    name: "Service Points",
    initial: "S",
    href: "https://app.servicepoints.nl",
    domain: "app.servicepoints.nl",
    context: "Mind2web client",
    blurb: "Chatbot flows, real-time chat and performance charts.",
    bullets: [
      "Built chatbot flows using prompt engineering, plus real-time chat with WebSockets and CKEditor in Node.js.",
      "Built charts showing 7-day page-load trends from response times collected via automated cURL requests.",
    ],
    tags: ["Node.js", "WebSockets", "CKEditor", "Prompt Engineering"],
  },
];

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  score: string;
  /** numeric percentage for the hairline, exactly as printed on the resume */
  scoreValue: number;
  period: string;
}

export const education: Education[] = [
  {
    id: "piet",
    school: "Panipat Institute of Engineering and Technology",
    degree: "Bachelor of Technology",
    field: "Computer Science",
    score: "67.4%",
    scoreValue: 67.4,
    period: "2019 – 2023",
  },
];

const companies = Array.from(new Set(experience.map((job) => job.company)));

export const facts = [
  { label: "Experience", value: "3+ years" },
  { label: "Based in", value: "Gurugram, India" },
  { label: "Degree", value: "B.Tech, Computer Science" },
  { label: "Focus", value: "Full-stack & AI/LLM evaluation" },
] as const;

export const stats = [
  { value: 3, suffix: "+ yrs", label: "Hands-on experience" },
  { value: companies.length, suffix: "", label: "Companies", caption: companies.join(" · ") },
  { value: projects.length, suffix: "", label: "Products", caption: projects.map((p) => p.name).join(" · ") },
] as const;

export interface SectionMeta {
  id: string;
  index: string;
  label: string;
  /** Contrast-word title: light part (weight 200) + bold part (weight 800). */
  title: [string, string];
  annotation?: string;
}

export const sections: SectionMeta[] = [
  { id: "about", index: "01", label: "About", title: ["Full stack", "by trade."] },
  { id: "experience", index: "02", label: "Experience", title: ["Where I have", "shipped."], annotation: `${experience.length} roles · 2023 — 2026` },
  { id: "projects", index: "03", label: "Projects", title: ["Selected", "work."], annotation: `${projects.length} products · web & mobile` },
  { id: "stack", index: "04", label: "Stack", title: ["Tools I", "reach for."], annotation: `${allSkills.length} skills · ${skills.length} groups` },
  { id: "education", index: "05", label: "Education", title: ["Where it", "started."] },
  { id: "contact", index: "06", label: "Contact", title: ["Let's build", "something."] },
];

export const sectionMeta = Object.fromEntries(sections.map((s) => [s.id, s])) as Record<string, SectionMeta>;

/** Desktop top-nav links. */
export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

/** Mobile bottom tab bar (5 items, thumb reach). */
export const tabs = [
  { id: "top", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "user" },
  { id: "experience", label: "Exp.", icon: "briefcase" },
  { id: "projects", label: "Projects", icon: "layers" },
  { id: "contact", label: "Contact", icon: "mail" },
] as const;

/** Sections that have no tab map to the nearest one. */
export const tabForSection: Record<string, string> = {
  top: "top",
  about: "about",
  experience: "experience",
  projects: "projects",
  stack: "projects",
  education: "contact",
  contact: "contact",
};

/** The slab colour ramp shared by the hero tower, skills rows, monogram ring, progress bar and favicon. */
export const ramp = {
  tangerine: "#FF6B2C",
  amber: "#FFB86B",
  mint: "#7EF2C5",
} as const;
