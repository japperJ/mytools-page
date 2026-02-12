# Technology Stack

## Recommended (lightweight, GitHub-like)

| Layer | Technology | Version | Confidence | Source | Rationale |
|---|---|---:|---|---|---|
| UI styling | Primer CSS (`@primer/css`) | 22.x (observed `@primer/css@22.1.0` on site) | HIGH | https://primer.style/css/ | Closest match to GitHub’s interface; good defaults for spacing/typography/components. |
| Frontend | Vanilla HTML + minimal JS | n/a | HIGH | (standard web platform) | No framework overhead; easiest to maintain for a simple dashboard. |
| Data | JSON or JS module exporting arrays | n/a | HIGH | (standard) | Single-file updates for links; can be validated and sorted easily. |
| Hosting | GitHub Pages | n/a | HIGH | https://docs.github.com/en/pages | Free, simple for static; fits the use case. |

## Alternative (still simple, more structure)

| Layer | Technology | Version | Confidence | Source | Rationale |
|---|---|---:|---|---|---|
| Site generator | Astro | v5 (docs mention “Astro v5 ready”) | HIGH | https://docs.astro.build/en/getting-started/ | Componentized templates, static-first output, easy to grow. |
| Runtime (build-time) | Node.js | v18.20.8+ or v20.3.0+ or v22.0.0+ (v19/v21 unsupported) | HIGH | https://docs.astro.build/en/install-and-setup/ | Matches Astro prerequisites. |
| UI styling (alt) | Tailwind CSS | v4.1 (shown in docs navigation) | HIGH | https://tailwindcss.com/docs/installation | Great for rapid modern UI, but typically requires a build step for production. |
| Hosting (alt) | Netlify / Vercel | n/a | MEDIUM/HIGH | https://docs.netlify.com/ / https://vercel.com/docs | Git-based deploys with previews; good DX for static sites. |

## Notes on CSS choice
- If you want **“GitHub-like”**, use **Primer CSS**.
- If you want **custom modern utility styling**, use **Tailwind** (recommended via Vite/build tooling rather than Play CDN for production use).
