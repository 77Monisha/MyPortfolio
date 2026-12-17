// One record per company, with one entry per role and one entry per project
// (name and link written once). `summary` is the short version of a
// project's highlights (the homepage's commit history); `details` is the
// long version (/developer's experience section).
//
// A role's `tech` is its short list; it falls back to the company's.

const COMPANIES = [
  {
    company: "Hawk MarTech",
    location: "Gurgaon, India",
    tagline: "Building scalable systems for real-world users",
    tech: ["React", "Next.js", "JavaScript", "REST APIs", "Razorpay"],
    // Newest first.
    roles: [
      {
        role: "Software Development Engineer II",
        start: "Mar 2026",
        end: "Present",
        promoted: true,
        tech: ["React", "React Flow", "ELK", "Razorpay"],
        projects: [
          {
            name: "HikeBridge — Customer Engagement Platform",
            link: "https://hikebridge.com/",
            summary: [
              "Built the dashboard from scratch as the **sole frontend developer** — **49 routes**, **191 reusable components**.",
              "Built a visual **workflow automation builder** with React Flow and ELK.",
              "Delivered omnichannel messaging, contact management, audience segmentation and billing — Razorpay, wallet, subscriptions, GST, UPI Autopay and eNACH.",
            ],
            details: [
              "Built the customer dashboard from scratch as the **sole frontend developer** — **49 routes** and **191 reusable components** across a multi-tenant SaaS platform.",
              "Designed end-to-end workflows for omnichannel messaging, contact management, WhatsApp templates, service onboarding, audience segmentation and billing.",
              "Engineered a visual **workflow automation builder** with React Flow and ELK: triggers, actions, conditions, wait steps, versioning and automatic layout for complex customer journeys.",
              "Integrated backend services for wallet management, Razorpay payments, usage-based billing, subscription plans, proration, tax invoices, GST, UPI Autopay and eNACH.",
            ],
          },
        ],
      },
      {
        role: "Software Development Engineer I",
        start: "Apr 2024",
        end: "Mar 2026",
        projects: [
          {
            name: "WLPL — Cricket Premier League Platform",
            link: "https://www.worldlegendsprot20.com/",
            summary: [
              "Supported **500K+ users** through OTP-based authentication and registration.",
              "Integrated Razorpay for **1,000+ monthly transactions**, with payment safeguards that cut duplicate transactions by **35%**.",
              "Led frontend development of the admin panel with **two engineers**.",
            ],
            details: [
              "Built OTP-based authentication and registration for **500K+ users**, with secure session management and validation safeguards.",
              "Integrated Razorpay for **1,000+ monthly transactions** — order verification, coupon and affiliate workflows, and a 15-minute payment lock that cut duplicate transactions by **35%**.",
              "Led frontend development of the TLC Admin Panel with **2 engineers**: manual payment links via SMS/email, coupon management and affiliate rewards.",
            ],
          },
          {
            name: "OneTurf — Live Match Management Platform",
            shortName: "OneTurf — Live Match Management",
            link: "https://www.oneturf.news/",
            summary: [
              "Built live match management features and optimised API polling, cutting redundant API calls by **40%**.",
            ],
            details: [
              "Led development of the live match management system — commentary, fixtures, stats and scoreboard — and optimised API polling, cutting redundant API calls by **40%** during high-traffic events.",
            ],
          },
        ],
      },
    ],
  },
  {
    company: "Ingersoll Rand",
    location: "Bengaluru, India",
    tagline: "Designing scalable and accessible UI systems",
    tech: ["React", "JavaScript", "REST APIs", "SCSS", "Figma"],
    roles: [
      {
        role: "Frontend Engineer",
        start: "Jul 2023",
        end: "Mar 2024",
        tech: ["React", "JavaScript", "SCSS", "Figma"],
        // The homepage doesn't split this role by project.
        summary: [
          "Built reusable UI components for industrial product and service listings.",
          "Improved accessibility and UI consistency across product pages.",
        ],
        projects: [
          {
            name: "SEEPEX",
            link: "https://www.seepex.com/en/",
            details: [
              "Built **reusable component system** for large-scale product listings",
              "Improved **accessibility (a11y)** aligning with **WCAG standards**",
            ],
          },
          {
            name: "Ingersoll Rand",
            link: "https://www.ingersollrand.com/en-in/",
            details: [
              "Developed UI for **industrial machinery listings**",
              "Implemented **accessibility improvements** (color contrast, readability)",
              "Contributed to **scalable design system patterns**",
            ],
          },
        ],
      },
    ],
  },
];

// The homepage's career timeline: one entry per role, newest first.
export const CAREER = COMPANIES.flatMap((c) =>
  c.roles.map((r) => {
    const named = r.projects.filter((p) => p.summary);
    return {
      role: r.role,
      company: c.company,
      location: c.location,
      start: r.start,
      end: r.end,
      ...(r.promoted && { promoted: true }),
      projects: named.length
        ? named.map((p) => ({
            name: p.shortName ?? p.name,
            link: p.link,
            highlights: p.summary,
          }))
        : [{ highlights: r.summary }],
      tech: r.tech ?? c.tech,
    };
  }),
);

// /developer's experience section: one entry per company, long highlights.
export const DEVELOPER_EXPERIENCE = COMPANIES.map((c) => ({
  company: c.company,
  location: c.location,
  // A company spans from its oldest role to its newest.
  start: c.roles[c.roles.length - 1].start,
  end: c.roles[0].end,
  tagline: c.tagline,
  positions: c.roles.map((r) => ({
    role: r.role,
    period: `${r.start} – ${r.end}`,
    ...(r.promoted && { promoted: true }),
    projects: r.projects.map((p) => ({
      name: p.name,
      link: p.link,
      highlights: p.details,
    })),
  })),
  tech: c.tech,
}));
