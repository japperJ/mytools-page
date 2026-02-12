# Phase 1 Research: Static Dashboard MVP (Primer + GitHub Pages)

## Summary
Phase 1 wants a **single-page, GitHub-like dashboard** with **two sections of cards**, hosted on **GitHub Pages**, and easy to update by editing **one place**.

For the MVP constraints (no heavy toolchain), the most reliable approach is:
- Use **built Primer CSS** (download and self-host) or a **pinned unpkg CDN link**. Primer’s Getting Started docs explicitly describe “Using Primer CSS on a static site” via built CSS and a `<link>` tag. 
- Build “cards” using **Primer utilities** (grid + spacing + borders + shadows + typography) rather than relying on a dedicated “Card” component.
- Store card content in a single **data file**; pick **JS** if you want to avoid `fetch()` (and related local-file/CORS issues), or **JSON** if you prefer pure data + `fetch()` (requires a local server for development).

## Standard Stack
| Need | Solution | Version | Confidence | Source |
|---|---|---:|---|---|
| GitHub-like styling | Primer CSS built CSS (self-host) or unpkg CDN | `@primer/css` 22.1.0 (current at time of research) | HIGH | Primer CSS Getting Started (static site) https://primer.style/css/storybook/?path=/docs/gettingstarted--docs and npm package page https://www.npmjs.com/package/@primer/css |
| Responsive layout | Primer **Grid** utilities (`col-*`, gutters) + **Flexbox** utilities | n/a | HIGH | Grid docs https://primer.style/product/css-utilities/grid and Breakpoints docs https://primer.style/css/storybook/?path=/docs/support-breakpoints--docs |
| Card styling | Primer utilities: borders/rounded/shadow/padding/typography/colors | n/a | HIGH | Borders https://primer.style/product/css-utilities/borders, Box shadow https://primer.style/product/css-utilities/box-shadow, Colors https://primer.style/product/css-utilities/colors, Typography https://primer.style/product/css-utilities/typography |
| Hosting | GitHub Pages “Deploy from a branch”, source = `/` or `/docs` | n/a | HIGH | GitHub Docs https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site |
| Local preview | Any static file server (Python / Node) | n/a | MEDIUM | Common practice; required if using `fetch()` to load JSON locally |

## Focus Area Notes

### 1) Primer CSS setup: CDN vs npm, and “card” building blocks
**What Primer recommends for static sites:** the Primer Getting Started docs state you can use the **built CSS** and that the “best thing to do” is to **download** `https://unpkg.com/@primer/css/dist/primer.css` and host it yourself; if that’s not possible, you can include a **CDN link** in HTML (example shown in docs). Source: https://primer.style/css/storybook/?path=/docs/gettingstarted--docs (section “Using Primer CSS on a static site”).

**Project lifecycle note (relevant for long-term expectations):** the `@primer/css` npm README notes the project is in **KTLO mode** (“keep the lights on”) and recommends using existing utility classes from Primer CSS, and using **Primer React** (or `primer/view_components`) for more complete patterns that include styling and markup. Source: https://www.npmjs.com/package/@primer/css

**MVP recommendation (Phase 1):**
- Prefer **self-hosting** the built CSS (stable, no external dependency at runtime).
- If using CDN, **pin an exact version** rather than `^` to avoid surprises. The Primer CSS site indicates the current package version in Storybook (e.g., `@primer/css@22.1.0`).

**When npm makes sense:** npm install (`npm install @primer/css`) is best when you want to:
- customize via SCSS,
- tree-shake bundles,
- or integrate into a build pipeline.
For this MVP’s “no complex toolchain” goal, npm is optional.

**“Card” composition in Primer:** Primer CSS is organized into **utilities** and **components** (Primer intro: https://primer.style/css/). For a dashboard card grid, you can build a “card” using:
- **Borders + radius:** `.border`, `.rounded-2` etc. (Borders docs: https://primer.style/product/css-utilities/borders)
- **Shadows:** `.color-shadow-small` / `.color-shadow-medium` (Box shadow docs: https://primer.style/product/css-utilities/box-shadow)
- **Spacing:** `.p-3`, `.p-4`, etc. (Padding docs: https://primer.style/product/css-utilities/padding)
- **Typography:** `.h4`, `.text-small`, etc. (Typography docs: https://primer.style/product/css-utilities/typography)
- **Colors:** `.bgColor-default`, `.bgColor-muted`, etc. (Colors docs: https://primer.style/product/css-utilities/colors)

### 2) Best HTML structure for a card grid layout with Primer
Primer’s Grid utilities are **12-column** and responsive (`col-*`) (Grid docs: https://primer.style/product/css-utilities/grid). A straightforward, semantic structure:

- Page container: use grid **container** styles + responsive padding.
  - Grid offers `.container-sm/.container-md/.container-lg/.container-xl` (Grid docs “Containers”).
  - Padding utilities include `.p-responsive`, designed to pair with container styles (Padding docs: https://primer.style/product/css-utilities/padding#responsive-container-padding).

- For the card list:
  - Use a flexbox grid: container `d-flex flex-wrap` plus `gutter`/`gutter-spacious`, and columns as `col-12 col-sm-6 col-md-4 col-lg-3` etc (Grid docs “Flexbox grids”, “Gutters”, “Responsive grids”).

**Recommended structure (example skeleton):**
- `<header>` with page title + brief intro
- `<main>` containing two `<section>` blocks
- Each section contains:
  - `<h2>` heading
  - `<div class="d-flex flex-wrap gutter-spacious">` grid container
  - each card wrapped in `<div class="col-12 col-sm-6 col-md-4 col-lg-3">`

**Card internal structure:** prefer a single clickable `<a>` for the whole card (better UX). Inside, use a heading + paragraph; optionally add metadata (tags) aligned with flex utilities.

### 3) Data file structure: JSON vs JS object
**Goal:** edit cards in one place with minimal friction.

**Option A (lowest friction, no fetch): `data.js` global object**
- Pros: works even when opening `index.html` directly (no server) because it’s just a `<script>` tag.
- Cons: not “pure data”; no built-in schema validation.

**Option B (clean data separation): `data.json` + `fetch()`**
- Pros: pure data; easy to validate and keep consistent.
- Cons: local development requires a local server (browsers block `fetch()` from `file://` URLs and/or enforce CORS restrictions).

**Recommendation for Phase 1:**
- If you want the absolute simplest edit workflow for non-developers: **JS object**.
- If you’re already comfortable running a local server (and you should for Pages parity): **JSON** is fine.

**Proposed minimal schema** (either in JSON or JS):
- top-level object with 2 arrays:
  - `repos: Card[]`
  - `tools: Card[]`
- Card fields:
  - `title` (string)
  - `description` (string)
  - `href` (string URL)
  - optional `tags` (string[])
  - optional `note` or `status` (string)

### 4) GitHub Pages setup specifics (root vs `/docs`)
GitHub Pages “Deploy from a branch” supports choosing a **source branch** and a source folder that is either:
- repository root (`/`) on that branch, or
- a `/docs` folder on that branch.
Source: GitHub Docs, “About publishing sources” https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#about-publishing-sources

**Implications for file placement:**
- If you publish from `/` (root): put `index.html` at repo root.
- If you publish from `/docs`: put `docs/index.html` and all assets under `docs/`.

**MVP recommendation:** publish from **root of default branch** unless you have a reason to isolate website files in `/docs`.

### 5) Simple local development setup
If the dashboard loads data via `fetch('data/cards.json')`, you’ll need a local server.

Common low-friction choices:
- Python built-in server (often available): `python -m http.server`
- Node-based static servers (if Node is installed): `npx serve` or `npx http-server`

For Phase 1 docs, recommend **one default** (Python if you expect it available; otherwise a Node `npx` option) and list the other as an alternative.

### 6) Responsive design patterns with Primer CSS
Primer is “mobile-first” via breakpoint variants. Breakpoints (from Breakpoints docs):
- `sm`: 544px
- `md`: 768px
- `lg`: 1012px
- `xl`: 1280px
Source: https://primer.style/css/storybook/?path=/docs/support-breakpoints--docs

**Key patterns for this dashboard:**
1. **Responsive grid columns** with `col-*` classes:
   - Example from Breakpoints docs: `<div class="col-12 col-md-8 col-xl-4">...`.
2. **Gutters** to keep spacing consistent (`gutter`, `gutter-condensed`, `gutter-spacious`) (Grid docs “Gutters”).
3. **Responsive display** utilities for optional elements:
   - Layout docs describe responsive display variants like `d-md-inline-block`, and recommend using the `hidden` attribute for programmatic show/hide rather than toggling `d-none` in JS. Source: https://primer.style/product/css-utilities/layout#the-html-hidden-attribute and https://primer.style/product/css-utilities/layout#responsive-display
4. **Responsive spacing**: margin/padding utilities support breakpoint variants (Margin: https://primer.style/product/css-utilities/margin; Padding: https://primer.style/product/css-utilities/padding).
5. **Text overflow safety**: use word-break utilities for long URLs/names: `.wb-break-word` (Typography docs “Word-break”).

## Architecture Patterns
### Pattern: “Single page + data-driven render”
- `index.html` contains semantic layout and empty containers for card grids.
- A small `render.js` reads the data (JS object or fetched JSON) and renders cards into the two sections.
- Cards use Primer utilities for look-and-feel (border, radius, shadow, spacing, typography).

This pattern satisfies “edit one place” and keeps the runtime extremely small.

## Don’t Hand-Roll
| Feature | Use Instead | Why |
|---|---|---|
| Complex build pipeline (bundlers, SCSS compilation) | Primer built CSS + minimal custom CSS | Phase 1 success criteria prefers minimal maintenance/tooling |
| Custom responsive breakpoints | Primer breakpoint variants (`sm/md/lg/xl`) | Documented and consistent across Primer utilities |
| Custom grid system | Primer `col-*` grid + gutters | Already designed/tested; predictable breakpoints |

## Common Pitfalls
1. **Using a `^` version range on unpkg** (e.g., `@primer/css@^20...`) can pull new minor/major versions unexpectedly. Pin an exact version or self-host the downloaded CSS. (Primer static site docs show a `^` example; treat it as illustrative, not necessarily best for stability.)
2. **`fetch()` + `file://` doesn’t work reliably** for local development. Use a local server if data is in JSON.
3. **Over-nesting grid layouts** can get messy. Primer grid is infinitely nestable, but the grid docs explicitly caution to be sensible. (Grid docs “Nesting”: https://primer.style/product/css-utilities/grid#nesting)
4. **Toggling `d-none` in JS** can create “restore display type” bugs; Primer layout docs recommend toggling the `hidden` property for programmatic show/hide. (Layout docs: https://primer.style/product/css-utilities/layout#the-html-hidden-attribute)
5. **Trying to compile Primer SCSS on GitHub Pages’ built-in Jekyll** can be painful: Primer’s Getting Started notes that GitHub Pages is locked to an older `jekyll-sass-converter` version, and points readers back to using built CSS. GitHub Pages’ dependency list confirms `jekyll-sass-converter` is 1.5.2. Sources: https://primer.style/css/storybook/?path=/docs/gettingstarted--docs and https://pages.github.com/versions/

## Code Examples (Verified snippets)
### Primer CSS via CDN (static site)
Primer docs show including Primer via unpkg, e.g.:
`<link href="https://unpkg.com/@primer/css@^20.2.4/dist/primer.css" rel="stylesheet" />`
Source: Primer Getting Started docs (static site section): https://primer.style/css/storybook/?path=/docs/gettingstarted--docs

### Responsive grid with Primer columns
Breakpoints docs example:
`<div class="col-12 col-md-8 col-xl-4">...</div>`
Source: https://primer.style/css/storybook/?path=/docs/support-breakpoints--docs

### Flexbox grid + gutters
Grid docs describe flexbox grids (use flex utilities + columns) and gutters (`gutter`, `gutter-condensed`, `gutter-spacious`).
Source: https://primer.style/product/css-utilities/grid#flexbox-grids and https://primer.style/product/css-utilities/grid#gutters

## Open Questions
1. Primer “component” pages for Box/BorderBox appear to be routed through the Primer Product UI site; the fetchable content returned in this research session didn’t include the component-specific markup. If you want to rely on Box component classes (instead of utilities), we should verify the exact HTML patterns from the component docs or Storybook canvases.
2. Decide whether the MVP data source should be JSON (`fetch`) or JS (global object) based on how strongly you want “no server needed” for local preview.

## Sources
| Source | Type | Confidence |
|---|---|---|
| Primer CSS Getting Started (incl. “Using Primer CSS on a static site”) https://primer.style/css/storybook/?path=/docs/gettingstarted--docs | Official | HIGH |
| Primer CSS intro/structure https://primer.style/css/ | Official | HIGH |
| `@primer/css` npm package page (version + KTLO note) https://www.npmjs.com/package/@primer/css | Official | HIGH |
| Primer CSS Utilities: Grid https://primer.style/product/css-utilities/grid | Official | HIGH |
| Primer CSS Utilities: Flexbox https://primer.style/product/css-utilities/flexbox | Official | HIGH |
| Primer CSS Utilities: Layout https://primer.style/product/css-utilities/layout | Official | HIGH |
| Primer CSS Utilities: Borders https://primer.style/product/css-utilities/borders | Official | HIGH |
| Primer CSS Utilities: Box shadow https://primer.style/product/css-utilities/box-shadow | Official | HIGH |
| Primer CSS Utilities: Colors https://primer.style/product/css-utilities/colors | Official | HIGH |
| Primer CSS Utilities: Typography https://primer.style/product/css-utilities/typography | Official | HIGH |
| Primer Breakpoints (responsive variants) https://primer.style/css/storybook/?path=/docs/support-breakpoints--docs | Official | HIGH |
| GitHub Pages: Configuring publishing source (root vs /docs) https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site | Official | HIGH |
| GitHub Pages dependency versions (Jekyll/Sass converter lock) https://pages.github.com/versions/ | Official | HIGH |
