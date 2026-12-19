// Every skill is defined once. Each view then lists the skills it wants, in
// its own groups and order. A skill with a `longName` shows that fuller name
// on /developer and `name` on the homepage.

const SKILL = {
  javascript: { name: "JavaScript", icon: "javascript" },
  typescript: { name: "TypeScript", icon: "typescript" },
  react: { name: "React", icon: "react" },
  nextjs: { name: "Next.js", icon: "nextjs" },
  html: { name: "HTML", icon: "html" },
  css: { name: "CSS", icon: "html" },
  scss: { name: "SCSS", icon: "sass" },
  tailwind: { name: "Tailwind CSS", icon: "tailwind" },
  shadcn: { name: "ShadCN", icon: "shadcn" },
  reactFlow: { name: "React Flow", icon: "reactflow" },
  redux: { name: "Redux", icon: "redux" },
  zustand: { name: "Zustand", icon: "zustand" },
  tanstackQuery: { name: "TanStack Query", icon: "tanstackquery" },
  tanstackTable: { name: "TanStack Table", icon: "tanstacktable" },
  nodejs: { name: "Node.js", icon: "nodejs" },
  restApis: { name: "REST APIs", icon: "api" },
  graphql: { name: "GraphQL", icon: "graphql" },
  supabase: { name: "Supabase", icon: "supabase" },
  prisma: { name: "Prisma", icon: "prisma" },
  playwright: { name: "Playwright", icon: "playwright" },
  jest: { name: "Jest", icon: "jest" },
  vitest: { name: "Vitest", icon: "vitest" },
  axeCore: { name: "axe-core", icon: "accessibility" },
  lighthouse: { name: "Lighthouse", icon: "lighthouse" },
  unitTesting: { name: "Unit Testing", icon: "unittest" },
  integrationTesting: { name: "Integration Testing", icon: "integrationtest" },
  accessibility: {
    name: "Accessibility (WCAG)",
    longName: "Web Accessibility (a11y)",
    icon: "accessibility",
  },
  webVitals: { name: "Core Web Vitals", icon: "web" },
  seo: { name: "SEO", icon: "seo" },
  i18n: {
    name: "Internationalization",
    longName: "Internationalization (i18n)",
    icon: "globe",
  },
  razorpay: { name: "Razorpay", icon: "razorpay" },
  gemini: { name: "Gemini API", icon: "gemini" },
  llms: { name: "LLMs", icon: "ai" },
  genAi: { name: "Generative AI (GenAI)", icon: "genai" },
  vectorDb: { name: "Vector Databases", icon: "vector" },
  firecrawl: { name: "Firecrawl", icon: "fire" },
  git: { name: "Git", icon: "git" },
  githubActions: { name: "GitHub Actions", icon: "githubactions" },
  docker: { name: "Docker", icon: "docker" },
  cicd: { name: "CI/CD", icon: "cicd" },
  postman: { name: "Postman", icon: "postman" },
  figma: { name: "Figma", icon: "figma" },
};

// Which skills each view shows, group by group.
const HOMEPAGE_LAYOUT = [
  ["Languages", ["javascript", "typescript"]],
  ["Frontend", ["react", "nextjs", "html", "css", "scss", "tailwind", "shadcn", "reactFlow"]],
  ["State & Data", ["redux", "zustand", "tanstackQuery", "tanstackTable"]],
  ["Backend & APIs", ["nodejs", "restApis", "graphql", "supabase", "prisma"]],
  ["Testing & Quality", ["playwright", "jest", "vitest", "axeCore", "lighthouse"]],
  ["Web Engineering", ["accessibility", "webVitals", "seo", "i18n"]],
  ["AI & Tooling", ["gemini", "llms", "firecrawl", "git", "githubActions", "docker", "postman", "figma"]],
];

const DEVELOPER_LAYOUT = [
  ["Languages", ["javascript", "typescript"]],
  ["Frontend Development", ["react", "nextjs", "tailwind", "scss", "shadcn", "reactFlow"]],
  ["State Management & Data", ["redux", "zustand", "tanstackQuery", "tanstackTable"]],
  ["Backend & APIs", ["nodejs", "restApis", "graphql", "supabase", "prisma"]],
  ["Testing & Quality", ["playwright", "axeCore", "vitest", "jest", "unitTesting", "integrationTesting"]],
  ["Web Engineering & Tools", ["accessibility", "i18n", "webVitals", "seo", "lighthouse", "razorpay", "git", "postman", "figma"]],
  ["AI & Emerging Tech", ["llms", "genAi", "gemini", "vectorDb", "firecrawl"]],
  ["DevOps & Automation", ["docker", "githubActions", "cicd"]],
];

const build = (layout, long) =>
  layout.map(([title, keys]) => ({
    title,
    items: keys.map((key) => {
      const { name, longName, icon } = SKILL[key];
      return { name: long ? (longName ?? name) : name, icon };
    }),
  }));

// The homepage's skills (short names).
export const SKILL_GROUPS = build(HOMEPAGE_LAYOUT, false);

// /developer's skills: more granular groups, with the long names.
export const DEVELOPER_SKILL_GROUPS = build(DEVELOPER_LAYOUT, true);
