// Who this is, in the places both views draw on. Facts that appear in more
// than one place (years of experience, the stack, the project count) are
// written once and reused. The short/long pairs below let the homepage and
// /developer each pick their wording.

import { PROJECT_COUNT } from "./projects.js";

// The number every view quotes.
export const YEARS_EXPERIENCE = "3.5+";

export const PROFILE = {
  name: "Monisha Chaurasia",
  wordmark: "MONISHA.CHAURASIA",
  role: "Frontend Engineer",
  email: "monishachaurasia77@gmail.com",
  linkedin: "https://www.linkedin.com/in/monisha-chaurasia-732794211/",
  github: "https://github.com/77Monisha",
  handle: "77Monisha",
  resume: "/Monisha_Chaurasia_Resume.pdf",
  // Shown next to resume links. RESUME_SIZE is set from the file at build
  // time (next.config.mjs).
  resumeInfo: `PDF, ${process.env.RESUME_SIZE}`,
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const HERO_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Accessibility",
  "Performance",
];

export const MARQUEE_WORDS = [
  "Accessible by default",
  "Performance-minded",
  "Product-focused",
  "React",
  "Next.js",
  "TypeScript",
];

// Spoken languages, shown on both views.
export const LANGUAGES = [
  { name: "English", level: "Professional", tone: "accent" },
  { name: "Hindi", level: "Native", tone: "muted" },
  { name: "Dutch", level: "Beginner (A1), learning", tone: "orange" },
];

const CORE_STACK = HERO_STACK.slice(0, 3).join(" · ");

// Headline stats, with a short and a long label.
const STATS = [
  { value: YEARS_EXPERIENCE, label: "Years experience", longLabel: "Years of experience" },
  { value: String(PROJECT_COUNT), label: "Projects", longLabel: "Projects" },
  { value: "500K+", label: "Users reached", longLabel: "Users reached" },
];

// What's being learned, with a short and a long wording. Each view lists the
// ids it wants, in its own order.
const LEARNING = {
  architecture: { short: "Frontend architecture", long: "System design and frontend architecture" },
  typescript: { short: "Advanced TypeScript", long: "Advanced TypeScript" },
  ai: { short: "AI-powered applications", long: "AI-powered applications and automation" },
  dutch: { short: "Dutch (A1 → A2)", long: "Dutch (A1 → A2)" },
};
const pick = (ids, form) => ids.map((id) => LEARNING[id][form]);

const IDENTITY_LINES = [
  { cmd: "whoami", value: "monisha-chaurasia" },
  { cmd: "role", value: "software-engineer / frontend" },
  { cmd: "experience", value: `${YEARS_EXPERIENCE} years · SDE-II` },
];

// The homepage's README terminal.
export const TERMINAL_LINES = [
  ...IDENTITY_LINES,
  { cmd: "stack", value: CORE_STACK },
  { cmd: "status", value: "open_to_relocation_netherlands", success: true },
];

// /developer's hero terminal.
export const DEVELOPER_TERMINAL_LINES = [
  ...IDENTITY_LINES,
  { cmd: "core_stack", value: CORE_STACK },
  { cmd: "focus", value: "Scalable UI · Product Workflows · Performance" },
  { cmd: "location", value: "India" },
];

// The homepage's profile copy (short).
export const ABOUT = {
  headline: `${PROFILE.role} | ${CORE_STACK}`,
  intro: `I'm a Software Engineer with ${YEARS_EXPERIENCE} years of experience building production-ready web applications. I focus on scalable UI, complex product workflows, performance, and accessibility.`,
  status: "Open to relocating to the Netherlands",
  stats: STATS.map(({ value, label }) => ({ value, label })),
  languages: LANGUAGES,
  focus: pick(["architecture", "typescript", "ai", "dutch"], "short"),
};

// /developer's About section (long).
export const DEVELOPER_ABOUT = {
  intro:
    "I'm a **Software Engineer specialising in frontend development**, building scalable, production-ready applications with React, Next.js, and TypeScript. I enjoy solving complex product challenges, designing reusable UI systems, and improving performance and accessibility. Currently based in India, I'm open to relocation to international opportunities.",
  stats: STATS.map(({ value, longLabel }) => ({ value, label: longLabel })),
  languages: LANGUAGES,
  learning: pick(["typescript", "architecture", "dutch", "ai"], "long"),
};
