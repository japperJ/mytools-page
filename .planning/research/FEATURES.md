# Feature Analysis

## Feature: Two sections (“My GitHub Repos”, “My Preferred Tools/Apps”)
- **Standard approach:** A single page with two headings and a responsive grid under each.
- **Libraries:** None required.
- **Pitfalls:** Avoid duplicating markup; keep one rendering pipeline (data-driven) so updates stay easy.
- **Confidence:** HIGH
- **Source:** Standard practice for static dashboards.

## Feature: Link cards with descriptions and links
- **Standard approach:** Each card is a single clickable `<a>` block containing title + description (don’t nest multiple links inside if you want the whole card clickable).
- **Best practices:**
  - Use `target="_blank"` only if you really want new tabs; if you do, add `rel="noopener noreferrer"`.
  - Ensure keyboard focus states (`:focus-visible`) are clear.
  - Provide consistent hit targets and spacing.
- **Pitfalls:** Nested anchors or click handlers can break accessibility.
- **Confidence:** HIGH
- **Source:** Standard accessible HTML patterns.

## Feature: Clean, modern UI similar to GitHub
- **Standard approach:** Use GitHub’s own CSS system (Primer) or emulate via careful spacing/typography.
- **Libraries:**
  - **Primer CSS** (`@primer/css`) for GitHub-like look. Primer docs also describe using built CSS for static sites. (HIGH)
- **Pitfalls:** Mixing multiple CSS frameworks (e.g., Tailwind + Primer) can create conflicts and bloat.
- **Confidence:** HIGH
- **Source:** Primer CSS docs: https://primer.style/css/ and Getting Started: https://primer.style/css/storybook/?path=/docs/gettingstarted--docs

## Feature: Easy maintenance / update links
- **Standard approach:** Store card metadata in **one file** (`cards.json` or `cards.ts`) and render from it.
- **Architecture tip:** Add optional fields like `tags`, `status`, `icon`, `new`, `category` for future filtering.
- **Pitfalls:** Hardcoding cards in HTML tends to drift and becomes tedious.
- **Confidence:** HIGH
- **Source:** Common pattern for “link hubs.”

## Feature: Hosting
- **GitHub Pages:** Great for static sites; be aware of quotas/timeouts but they are unlikely to matter for this project. (HIGH)
- **Netlify/Vercel:** Add previews and easy framework deploys; useful if you want PR previews. (MEDIUM/HIGH)
- **Confidence:** HIGH for GitHub Pages guidance; MEDIUM/HIGH for platform comparisons.
- **Sources:**
  - GitHub Pages docs + limits: https://docs.github.com/en/pages and https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
  - Netlify docs: https://docs.netlify.com/
  - Vercel docs (frameworks): https://vercel.com/docs/frameworks

## Feature (Optional): Auto-populate GitHub repos
- **Standard approach:**
  - **Build-time fetch** (best) if you use Astro/SSG.
  - **Client-side fetch** from GitHub public API if you keep it no-build.
- **Pitfalls:** Rate limits, API changes, and occasional downtime; avoid requiring tokens for a public dashboard.
- **Confidence:** MEDIUM (implementation-specific)
- **Source:** General platform experience; not fully verified here.
