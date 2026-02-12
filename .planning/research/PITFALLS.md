# Known Pitfalls

## Pitfall: Choosing a framework that’s heavier than the problem
- **Severity:** Medium
- **Description:** React/Vue/Next can be great, but for a static link hub they add dependencies, upgrades, and more moving parts.
- **Mitigation:** Start with static HTML + data file; move to Astro only if you want components/templates.
- **Source:** General best practice.

## Pitfall: Using Tailwind “Play CDN” in production
- **Severity:** High
- **Description:** Tailwind’s Play CDN is designed for development purposes and is not intended for production.
- **Mitigation:** If using Tailwind, use the recommended installation approach (e.g., Vite plugin) and ship compiled CSS.
- **Source:** https://tailwindcss.com/docs/installation/play-cdn

## Pitfall: Mixing CSS systems
- **Severity:** Medium
- **Description:** Combining Primer + Bootstrap/Tailwind often leads to conflicting base styles and larger CSS payloads.
- **Mitigation:** Pick **one primary** CSS system (Primer for GitHub-like; Tailwind for utility-first).
- **Source:** General CSS practice.

## Pitfall: Accessibility regressions with “clickable cards”
- **Severity:** High
- **Description:** Cards implemented as `<div onclick>` can be inaccessible; nested links are invalid.
- **Mitigation:** Make the card a single `<a>` block; ensure focus styles are visible and consistent.
- **Source:** Standard HTML accessibility guidance.

## Pitfall: GitHub Pages quota surprises (rare here)
- **Severity:** Low
- **Description:** GitHub Pages has size/build/bandwidth limits; big assets or frequent builds can hit soft limits.
- **Mitigation:** Keep assets small; for heavy usage, consider Netlify/Vercel.
- **Source:** https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Pitfall: Auto-fetching repos client-side without thinking about rate limits
- **Severity:** Medium
- **Description:** GitHub API can rate limit unauthenticated requests; client-side failures can break the “repos” section.
- **Mitigation:** Prefer a curated list, or do build-time fetch (Astro) with caching/fallback.
- **Source:** General platform experience (not fully verified here).
