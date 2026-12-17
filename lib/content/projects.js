// One record per project. `summary` is the short version (the homepage's
// repository cards and palette); `details` is the long version (/developer's
// cards). Live and GitHub links live here once, for both views.

const PROJECT_RECORDS = [
  {
    id: "fixmytree",
    name: "FixMyTree",
    tagline: "AI-powered website accessibility analyzer",
    featured: true,
    live: "https://website-accessibility-analyser-six.vercel.app/",
    github: "https://github.com/77Monisha/Website-Accessibility-Scanner-showcase",
    // Picks the card's illustration in views/developer/projects.jsx.
    visual: "accessibility",
    summary: {
      purpose: "AI-powered website accessibility scanner with Gemini remediation suggestions.",
      tech: ["Next.js", "Playwright", "axe-core", "Supabase", "Gemini"],
      topics: ["Playwright", "axe-core", "WCAG", "Gemini", "Next.js"],
    },
    details: {
      purpose:
        "AI-powered website accessibility scanner that helps developers identify and prioritize WCAG issues.",
      description:
        "Scans public web pages in a real browser using Playwright and axe-core, then groups accessibility violations by severity and affected element. Provides accessibility scoring, scan history, and Gemini-powered remediation suggestions, with PDF reporting.",
      challenge:
        "Auditing fully rendered pages in headless Chromium rather than relying on static HTML.",
      tech: ["Next.js", "Playwright", "axe-core", "Supabase", "Gemini API"],
    },
  },
  {
    id: "priceping",
    name: "PricePing",
    tagline: "Automated product price tracking & alerts",
    featured: true,
    live: "https://pingprice.vercel.app/",
    github: "https://github.com/77Monisha/PricePing-showcase",
    visual: "price",
    summary: {
      purpose: "Product price monitoring with variant-aware alerts and price history.",
      tech: ["Next.js", "Firecrawl", "Supabase", "Cron", "Resend"],
      topics: ["Next.js", "Supabase", "Firecrawl", "Cron", "Resend"],
    },
    details: {
      purpose:
        "Product price monitoring that helps users identify worthwhile deals without repeatedly checking stores.",
      description:
        "Tracks products from their URLs, extracts price and variant information, and records price history. Scheduled checks evaluate target price, tolerance, stock, and variant availability before sending email alerts.",
      challenge:
        "Determining when a price change warrants an alert using target-price, tolerance, and variant-availability rules.",
      tech: ["Next.js", "Firecrawl", "Supabase", "Cron", "Resend"],
    },
  },
  {
    // Secondary work: a smaller card on /developer, no challenge.
    id: "scalable-toast",
    name: "Scalable Toast",
    tagline: "Reusable notification component",
    featured: false,
    secondary: true,
    live: "https://65fbdadd0f64f38556d50506--cosmic-palmier-7904a4.netlify.app/?path=/story/toast--type&args=type:notification",
    github: "https://github.com/77Monisha/scalable-toast-storybook",
    summary: {
      purpose: "Reusable toast notification component with configurable variants and dismissal behavior.",
      tech: ["React", "Storybook", "Vite", "React Hooks"],
      topics: ["React", "Storybook", "Vite", "React Hooks"],
    },
    details: {
      purpose: "Reusable React notification component.",
      description:
        "Multiple variants, configurable messages and auto-dismiss, with each variant shipped as an interactive Storybook story.",
      tech: ["React", "Storybook", "Vite"],
    },
  },
];

export const PROJECT_COUNT = PROJECT_RECORDS.length;

const homepageCard = (p) => ({
  id: p.id,
  name: p.name,
  tagline: p.tagline,
  tech: p.summary.tech,
  live: p.live,
  github: p.github,
  repo: { purpose: p.summary.purpose, topics: p.summary.topics },
});

// The homepage's repository cards: featured first, then secondary work.
export const PROJECTS = PROJECT_RECORDS.filter((p) => p.featured).map(homepageCard);
export const SIDE_PROJECTS = PROJECT_RECORDS.filter((p) => !p.featured).map(homepageCard);

// /developer's project cards, in display order.
export const DEVELOPER_PROJECTS = PROJECT_RECORDS.map((p, i) => ({
  id: p.id,
  index: String(i + 1).padStart(2, "0"),
  name: p.name,
  ...(p.secondary && { secondary: true }),
  ...p.details,
  ...(p.visual && { visual: p.visual }),
  live: p.live,
  github: p.github,
}));
