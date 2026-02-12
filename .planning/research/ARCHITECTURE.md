# Architecture Patterns

## Recommended Pattern: Data-driven static dashboard

### Why
This project is fundamentally a **curated list of links**, so the winning architecture is: **data first, UI second**.

### Structure (no-build option)
- `index.html` — layout + placeholders
- `assets/primer.css` (or CSS via CDN) — styling
- `data/cards.json` (or `data.js`) — single source of truth
- `main.js` — reads data and renders cards

### Structure (Astro option)
- `src/pages/index.astro` — page layout
- `src/components/Card.astro` — card component
- `src/data/cards.(json|ts)` — data
- `src/styles/site.css` — tiny custom overrides

### Key decisions this pattern locks in
- **Updates are editing data, not HTML.**
- Easy to add: search, tags, icons, “pinned” sorting, last-updated badges.

### Layout best practices for a tools dashboard
- Two clear section headers with optional descriptions.
- Use a responsive grid (e.g., 1 column on mobile, 2–3 on desktop).
- Keep card content “scan-friendly”: title (1 line), description (2–3 lines), optional meta row.
- Provide visible focus and hover states.

### Aesthetics: GitHub-like UI
- Prefer **Primer CSS** to get spacing/typography conventions similar to GitHub.
- Use minimal custom CSS—just for layout tweaks and perhaps subtle shadows/borders.

### Alternatives considered
- **React/Vue SPA:** Overkill unless you need heavy interactivity.
- **Tailwind Play CDN in production:** Tailwind docs state Play CDN is dev-only; use build tooling if you go Tailwind. (HIGH)

## Hosting architecture
- **GitHub Pages**: simplest for static hosting.
- **Netlify/Vercel**: use if you want preview deploys and a nicer CI story.

## Sources
- Primer CSS overview / structure: https://primer.style/css/
- Primer “Using on a static site”: https://primer.style/css/storybook/?path=/docs/gettingstarted--docs
- Tailwind Play CDN note (dev-only): https://tailwindcss.com/docs/installation/play-cdn
- GitHub Pages docs and limits: https://docs.github.com/en/pages and https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Astro prerequisites: https://docs.astro.build/en/install-and-setup/
