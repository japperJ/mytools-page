# Research Summary

## Executive Summary
You’re building a **simple personal tools dashboard**: two sections of link cards (GitHub repos + preferred tools), clean modern UI, and easy updates. The most lightweight way to hit “GitHub-like” aesthetics with minimal maintenance is:

- **Single static page** (no build step) + **data-driven card list** (edit one JSON/JS file)
- **Primer CSS** (GitHub’s CSS design system) for the look and spacing defaults
- Host on **GitHub Pages** (or Netlify/Vercel if you want preview deploys)

If you want a little more structure (components, templating, optional Markdown/data collections) without becoming a “real app,” **Astro (static output)** is the best step up; it still ships as plain HTML/CSS and stays very low-maintenance.

## Key Findings
1. **Primer CSS matches the “GitHub interface” requirement most directly.** It is GitHub’s design system CSS, published as `@primer/css`, and can even be used on a static site via prebuilt CSS. (HIGH, Primer docs)
2. **Tailwind is excellent for modern card layouts**, but its CDN mode (“Play CDN”) is explicitly **not intended for production**; for production it’s best used via a build tool (e.g., Vite) that scans and generates CSS. (HIGH, Tailwind docs)
3. **Astro has explicit Node.js prerequisites and is optimized for static sites.** Official docs list supported Node versions and recommend starting via `npm create astro@latest`. (HIGH, Astro docs)
4. **GitHub Pages is ideal for this dashboard** and has generous limits for a simple static site (size and build limits exist but won’t be a problem here). (HIGH, GitHub Docs)
5. **Netlify/Vercel add quality-of-life** (preview URLs, easy git-based deploys) and support modern frameworks broadly; they’re optional if you’re happy with GitHub Pages. (MEDIUM/HIGH, Netlify/Vercel docs)

## Recommended Stack
### Option A (Recommended): “No-build” Static Dashboard
- **HTML** + minimal **vanilla JS** (render cards from a single `data.json` or `data.js` file)
- **Primer CSS** (prebuilt CSS downloaded/hosted locally, or CDN in a pinch)
- **GitHub Pages** for hosting

**Why this wins:** easiest maintenance (edit data only), no framework churn, GitHub-like UI quickly, and trivial hosting.

### Option B: Structured Static Site (Still Lightweight)
- **Astro** (static output)
- **Primer CSS** *or* Tailwind (choose one)
- Host on GitHub Pages / Netlify / Vercel

**Why:** componentized templates and better organization while still outputting static HTML.

## Roadmap Implications
- Phase 1: Implement the layout + card rendering using a **single source of truth** for links.
- Phase 2 (optional): Add niceties like search/filter, icons, “open in new tab” behavior, and a lightweight theme toggle.
- Phase 3 (optional): Automate “My GitHub Repos” via GitHub API (public-only, careful with rate limits) or a build-time fetch.

## Sources
- Astro — Install & setup / prerequisites (HIGH): https://docs.astro.build/en/install-and-setup/
- Tailwind CSS — Installation and Play CDN guidance (HIGH): https://tailwindcss.com/docs/installation and https://tailwindcss.com/docs/installation/play-cdn
- Primer CSS — Intro and getting started; static-site usage (HIGH): https://primer.style/css/ and https://primer.style/css/storybook/?path=/docs/gettingstarted--docs
- GitHub Pages docs and limits (HIGH): https://docs.github.com/en/pages and https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Vercel docs — frameworks overview (MEDIUM/HIGH): https://vercel.com/docs/frameworks
- Netlify docs — framework guides overview (MEDIUM): https://docs.netlify.com/
