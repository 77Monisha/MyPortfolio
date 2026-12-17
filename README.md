# Monisha Chaurasia — Portfolio

Personal portfolio site built with Next.js (App Router), React, and Tailwind CSS.

## Routes

- `/` — Professional view: a GitHub-style profile (README, repositories, commit history, skills, contact).
- `/developer` — Developer view: a more detailed portfolio (hero, about, experience, projects, skills, contact).

Content lives in [`lib/content/`](lib/content), written once and shared by both views:

- [`profile.js`](lib/content/profile.js) — name, links, about text, stats, terminal lines
- [`experience.js`](lib/content/experience.js) — one record per company, role and project
- [`projects.js`](lib/content/projects.js) — one record per project, with a short `summary` and a long `details`
- [`skills.js`](lib/content/skills.js) — every skill once; each view lists the ones it shows

The homepage uses the short versions and `/developer` the long ones, so a change (a date, a metric, a link) is made in one place.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```
