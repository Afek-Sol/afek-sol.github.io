# Afek Sol — Software Engineer

A professional, dark-first portfolio built with Astro and TypeScript. Every page is statically generated and deployed through GitHub Actions to GitHub Pages.

**Website:** https://afek-sol.github.io/

**Repository:** https://github.com/Afek-Sol/afek-sol.github.io

The existing GitHub account was renamed to Afek-Sol and this repository to afek-sol.github.io. The account, repository history, and project visibility were preserved. LinkedIn retains its independently verified address.

## Development and validation

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run check
npm run lint
npm run build
node scripts/check-links.mjs
node scripts/check-content.mjs
npx playwright install chromium
npm test
```

`npm run preview` serves the production build. Each shareable route has a real `index.html`; no SPA fallback or backend is required. Run `node scripts/check-public-links.mjs` to check public GitHub destinations. Run `npm run format` for consistent formatting.

## Content ownership

- `src/data/profile.ts`: the display name, verified email/social links, deployment origin, CV paths, education, routes, and professional roles. Taboola ended October 31, 2026; the verified starting information specifies 2025 only.
- `src/data/projects.ts`: ordered project listings with optional media fields. Personal Attendance and Travel Planner lead the selected projects; Super Pacman is secondary, and Auto4You is currently building.
- `src/pages/`: purpose-specific Home, About, Experience, Projects, Resume, Contact, and individual project pages.
- `src/layouts/`: shared navigation, metadata, theme initialization, footer, and project layout.
- `src/styles/global.css`: monochrome tokens, responsive styling, self-hosted Inter, and print rules.
- `src/pages/robots.txt.ts` and `sitemap.xml.ts`: static SEO files generated from the centralized origin and route list.

## Update a project

Edit its metadata and corresponding page. Media is optional: omit `media` for a text-only presentation; set `media.image` and descriptive `alt` for a screenshot; optionally set `media.video` and its caption for an approved walkthrough. The shared layout owns the video player, preventing duplicate players.

Use current verified capabilities and publicly accessible repository links. Do not add fake previews, invented metrics, or private source exports. Add new routes to `siteRoutes` so sitemap and browser checks include them.

Auto4You deliberately has no public media or interactive demonstration. Its page is a concise product overview; its implementation, model artifacts, and repository remain private. Future media can be added through the optional fields after explicit review. Removed historical files may remain accessible in earlier public Git commits; this change does not rewrite history.

## Update the public resumes

The public files are `public/resume/afek-sol-en.pdf` and `afek-sol-he.pdf`. Their sanitized source templates live in `scripts/resume-assets/`, with a licensed Hebrew-capable font. Name tokens are filled from `profile.ts`.

```sh
node scripts/generate-assets.mjs
```

This recreates both public PDFs, updates compatible old download URLs with the same current PDF bytes, and generates the social image from the centralized profile. The legacy filename copies exist only to preserve links; do not serve outdated content through them. Review both rendered PDFs visually after changes and keep the HTML resume and role data synchronized. Omit phone numbers, addresses, identification numbers, and sensitive military or employer details.

## Themes and accessibility

Dark is the HTML/CSS default even with scripts disabled, blocked storage, or an OS light preference. An explicit valid light/dark choice persists when storage is available. Theme initialization runs in the head before first-page rendering. The optional light theme, menu, keyboard skip link, active routes, copy-email status, reduced motion, and print styling share the same layout.

## Deployment

The existing GitHub Actions workflow checks TypeScript, ESLint, the production build, internal links, content/publication boundaries, and Playwright with axe before deploying. GitHub Pages must use **GitHub Actions** as its source. Push reviewed changes to `main` and verify the completed workflow plus the real public site.

Hosting has no backend, database, paid API, or recurring application service. The site remains available when the developer’s computer is off. See `docs/MIGRATION.md` for the completed migration record and external-link follow-up, `DESIGN.md` for visual decisions, and `ASSETS.md` for provenance.
