# Afek Sulimani — Software Engineer

A static, accessible, multi-page portfolio built with Astro and TypeScript, published through GitHub Actions to GitHub Pages.

**Website:** https://afek-sulimani.github.io/
**Repository:** https://github.com/Afek-Sulimani/afek-sulimani.github.io

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

```sh
npm run check
npm run lint
npm run build
node scripts/check-links.mjs
npx playwright install chromium
npm test
```

`npm run preview` serves the production build. Each route is generated as a real HTML file with an `index.html`; direct visits and refreshes need no SPA fallback.

## Content and structure

- `src/data/profile.ts`: professional details and experience.
- `src/data/projects.ts`: centralized project listing metadata.
- `src/pages/`: static pages and individual case studies.
- `src/layouts/`: shared navigation, metadata, footer, and case-study layout.
- `src/components/`: reusable presentation and interactive demonstration.
- `src/styles/global.css`: shared design tokens, responsive styles, dark theme, and print styles.
- `public/media/`: reviewed real product media, public-source excerpt, and captions.
- `public/resume/`: public English and Hebrew CVs.
- `tests/`: Playwright browser, responsive, axe accessibility, interaction, download, and video checks.

## Update projects

Edit the metadata in `src/data/projects.ts` and add or update a corresponding Astro page under `src/pages/projects/`. Use `CaseStudy.astro` for consistent structure. Add optimized WebP media to `public/media/`, descriptive alternative text, a verified status, and a repository link only if publicly accessible. Update `public/sitemap.xml` and the route list in `tests/portfolio.spec.ts` for a new page.

Do not copy private application source or datasets. Distinguish implemented functionality, research candidates, and plans.

## Update the resume

Replace `public/resume/afek-sulimani-en.pdf` and `afek-sulimani-he.pdf` with reviewed public versions. Also update the HTML resume and `profile.ts` so visible experience remains consistent. Preserve the filenames to keep download links stable. Render and visually inspect both PDFs before committing. Exclude home addresses, identification numbers, personal phone numbers, and sensitive military or employer details.

The current public PDFs were recreated from the verified English and Hebrew CV content to fix source font rendering and omit sensitive details. The public display name follows the portfolio brief. The current Travel Planner repository uses React; the original CV’s Thymeleaf implementation is identified as historical.

## Deployment

The `.github/workflows/deploy.yml` workflow installs dependencies, type-checks, lints, builds, checks local links, and runs Playwright with axe before uploading the static artifact. A dependent deployment job publishes it to GitHub Pages.

In repository **Settings → Pages**, choose **GitHub Actions** as the source. Push reviewed changes to `main`. Review the workflow outcome before announcing a release. The canonical origin is configured in `astro.config.mjs`; update metadata, robots, sitemap, and tests together if moving domains.

GitHub Pages serves the site without a backend, database, paid API, or the developer’s computer. The included illustrative depreciation calculation runs entirely in the browser and is independent of Auto4You’s private research model.

## Media

Auto4You’s 51-second video is real local application footage showing manufacturer/model/year/trim discovery, vehicle information, and research depreciation. It includes an English WebVTT caption track, a poster, controls, fullscreen, and `preload="none"`. It has no music or audio. MP4 and WebM are provided.

Personal Attendance reuses its existing public walkthrough with fictional data and burned-in English captions. Travel Planner’s image is captured from its actual React homepage. Super Pacman uses an actual public C++ source excerpt rather than redistributing third-party game artwork; gameplay remains linked to its original public location.

See `ASSETS.md` for provenance and `DESIGN.md` for visual decisions.
