// Display identity and verified destinations are centralized here.
// Keep the working origin until the account owner completes a GitHub username migration.
export const profile = {
  name: "Afek Sol",
  nameHe: "אפק סול",
  title: "Software Engineer",
  email: "afek5353@gmail.com",
  github: "https://github.com/Afek-Sulimani",
  linkedin: "https://www.linkedin.com/in/afek-sulimani/",
  site: "https://afek-sulimani.github.io",
  repository: "https://github.com/Afek-Sulimani/afek-sulimani.github.io",
  cv: { en: "/resume/afek-sol-en.pdf", he: "/resume/afek-sol-he.pdf" },
  education: {
    degree: "B.Sc. in Computer Science",
    college: "Jerusalem Multidisciplinary College",
    dates: "2021–2024",
    gpa: "90",
  },
};
export const siteRoutes = [
  "/",
  "/about/",
  "/experience/",
  "/projects/",
  "/projects/auto4you/",
  "/projects/personal-attendance/",
  "/projects/travel-planner/",
  "/projects/super-pacman/",
  "/resume/",
  "/contact/",
];
export const roles = [
  {
    company: "Taboola",
    position: "Software Engineer",
    dates: "2025 — Oct 2026",
    endDate: "2026-10-31",
    intro:
      "TypeScript infrastructure, SQL workflows, and developer tools for reliable software delivery.",
    points: [
      "Built and maintained scalable TypeScript infrastructure with a focus on reliability and production stability.",
      "Built a multi-stage MCP workflow connecting Jira requirements to design, implementation, quality gates, and correction cycles.",
      "Developed custom agents with Claude Code and Cursor and integrated AI-assisted workflows into CI/CD.",
      "Optimized complex SQL queries and data workflows, and coordinated cross-team integrations from design through production rollout.",
    ],
    tech: ["TypeScript", "SQL", "CI/CD", "MCP", "AI-assisted tooling"],
  },
  {
    company: "Voya Tourism",
    position: "Frontend Engineer",
    dates: "2024 — 2025",
    intro: "End-to-end React feature delivery with Product and Design.",
    points: [
      "Owned React features from requirements analysis through implementation, testing, and production release.",
      "Translated user and business requirements into responsive, performant interfaces.",
    ],
    tech: ["React", "JavaScript", "Frontend development"],
  },
  {
    company: "Israeli Air Force",
    position: "Circuit Board-Level Electronics Technician",
    dates: "2018 — 2021",
    intro: "Technical troubleshooting, automation, and laboratory operations.",
    points: [
      "Developed automation and monitoring tools for testing and fault detection.",
      "Authored technical procedures and performed advanced board-level troubleshooting.",
    ],
    tech: ["Automation", "Monitoring", "Technical documentation"],
  },
];
