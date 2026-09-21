# Juan Felipe García — Portfolio

An English-language portfolio built with Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4. The navy/white palette, blue accent, system typography and responsive design are shared across the site. No additional runtime dependencies.

## Run and check

```sh
npm install
npm run dev
npm run lint
npm run build -- --webpack
npm start
```

Development and production use http://localhost:3100. **Port 3000 is reserved for another application.** Webpack is used for the verification build because this environment has previously blocked Turbopack's local CSS-worker port.

## Structure

- `app/page.tsx` composes Hero → Selected Work → Professional Experience → More Projects → About + Tech Stack → Contact. Retention Copilot appears once, followed by exactly four additional projects.
- `types/project.ts` defines the centralized project schema. Optional fields include `featured`, `period`, `demoUrl`, `heroImage`, `gallery`, `overview`, `problem`, `solution`, `methodology`, `architecture`, `metrics`, `insights`, `technologies` and `limitations`. The repository is stored in `repositoryUrl`.
- `data/projects.ts` supplies every preview and statically generated detail page. `featuredProject` and `moreProjects` derive from the same collection.
- `components/projects/FeaturedProject.tsx` provides the editorial preview; `ProjectCard.tsx` provides the four supporting cards.
- `ProjectMedia.tsx` renders authentic images with `next/image` or a clearly labeled placeholder. `ProjectTechnologies.tsx` and `ProjectMetrics.tsx` share repeated presentation.
- `CaseStudy.tsx` renders only populated content sections and derives its contents navigation from those same sections. Media, optional gallery and repository CTA are reusable. No empty case-study headings are published.
- `app/projects/[slug]/page.tsx` generates the five routes and their SEO metadata. Unknown slugs return 404.
- `data/profile.ts` is the single configuration for GitHub, LinkedIn, email and CV. The project repository URLs reuse its GitHub base URL.
- The shared header presents Work / Experience / About, plus GitHub / LinkedIn / Contact. Missing LinkedIn remains disabled with no navigation badge. CV and email are offered in Contact when configured.
- All authored components remain Server Components. The mobile menu uses native `details`/`summary`. Shared tokens and responsive rules remain in `app/globals.css`.

## Required media

See [the media guide](public/projects/README.md) for exact files, dimensions, alt text and gallery instructions.

| Project | Primary screenshot to supply |
| --- | --- |
| Retention Copilot | `public/projects/retention-copilot/overview.png` |
| Vendor Performance Analysis | `public/projects/vendor-performance-analysis/overview.png` |
| Stock ETL Pipeline | `public/projects/stock-etl-pipeline/overview.png` |
| Medical Chatbot with LLMs | `public/projects/medical-chatbot/overview.png` |
| Bank Loan Analysis | `public/projects/bank-loan-analysis/overview.png` |

After adding a file, configure `heroImage` in `data/projects.ts` with its actual dimensions and meaningful alt text. The file alone does not activate it. Optional gallery files can be named `detail-01.png`, `detail-02.png`, etc. Images retain their aspect ratio, use `object-fit: contain`, and open at original size in a new tab. No mock dashboard or invented company logo is included.

## Content still needed

- Confirmed LinkedIn URL, public email and CV PDF. Set the fields in `data/profile.ts`; put the CV under `public/` and use its root-relative URL. Missing actions are non-interactive and labeled as unavailable.
- Authentic screenshots for all five projects and an official Azteca logo asset if desired. The company name is shown as text until a real logo is supplied.
- A production domain before adding canonical URLs, `metadataBase` and a sitemap. Existing text Open Graph and Twitter metadata are retained.
- Retention Copilot: exact financial assumptions and profit comparator, dataset source, validation split/protocol, threshold/prioritization rules and implementation architecture. Its current methodology describes only the supplied analysis scope, predictive metrics and campaign simulation; it is not a reproduction guide.
- Vendor Performance Analysis: verified business question, dataset, methodology and findings.
- Stock ETL Pipeline: confirmed technologies, data source, ETL stages, deployment architecture and any measured results. Python, BigQuery, FastAPI and Cloud Run were supplied as possible technologies and remain unpublished for this project until confirmed.
- Medical Chatbot: retrieval architecture, source corpus and any documented technical evaluation. It remains a portfolio RAG prototype, explicitly not clinical decision support; no clinical efficacy, validation or safety claims are made.
- Bank Loan Analysis: methodology and verified business insights beyond the supplied dataset size of 38,576 applications.
- Project periods and live demo URLs are optional and absent until confirmed.

Professional experience uses the supplied NOC Analyst Intern role, Jan 2026–Jul 2026 period, approximately 35% less inventory management time and 900+ municipalities supported. No internal company details are published. Retention Copilot financial results are explicitly simulated under project assumptions, not observed revenue or causal impact.

## Verification — information hierarchy refinement

- `npm run lint` and `npm run build -- --webpack` passed after the final CSS fix, including TypeScript and static page generation.
- Actual Chromium viewport checks passed at 320, 390, 768, 1024 and 1440 px on the homepage. Each viewport renders one featured case and four supporting cards, with no horizontal overflow or navigation badges.
- All five detail pages return 200 and fit a true 390 px mobile viewport. Unknown project slugs return 404.
- Mobile Menu opens with Enter; Tab reaches Work. Reduced-motion emulation yields `scroll-behavior: auto`.
- Generated HTML checks confirmed the homepage section order, valid internal links/anchors, one H1 per page and omission of missing sections.
- Desktop/mobile previews and the Retention Copilot methodology/results layout were visually reviewed. Actual screenshot loading/enlargement still requires the real media files to be supplied; the current preview intentionally uses placeholders.

Files changed in this iteration: `app/page.tsx`, `app/globals.css`, `types/project.ts`, `data/projects.ts`, `components/Header.tsx`, `components/ProfileLinks.tsx`, `components/sections/Hero.tsx`, `components/sections/Projects.tsx`, `components/sections/Experience.tsx`, `components/sections/About.tsx`, `components/projects/ProjectCard.tsx`, `components/projects/CaseStudy.tsx`, and this README. Added `components/projects/FeaturedProject.tsx`, `components/projects/ProjectMedia.tsx`, `components/projects/ProjectTechnologies.tsx`, the media guide, and five tracked media directories.
