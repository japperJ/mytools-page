---
phase: 1
plan: 1
type: implement
wave: 1
depends_on: []
files_modified:
  - index.html
  - assets/primer.css
  - assets/styles.css
  - assets/data.js
  - assets/app.js
autonomous: true
must_haves:
  observable_truths:
    - "Opening index.html (served locally) renders a single-page dashboard with a clear header and two sections: ‘My GitHub Repos’ and ‘My Preferred Tools/Apps’."
    - "Both sections render a responsive grid of cards; each card shows title, description, and a working link."
    - "Primer CSS is clearly applied (GitHub-like typography/spacing); there is no heavy build step required to view the page."
    - "Editing card content is done in one place (assets/data.js) and immediately changes what is rendered, without editing HTML markup for each card."
  artifacts:
    - path: index.html
      has:
        - "<header> with page title and short intro"
        - "<main> containing exactly two <section> blocks"
        - "Two empty containers with stable IDs/data-hooks for JS to render cards into"
        - "Primer CSS included (self-hosted preferred)"
        - "JS load order guarantees data is available before rendering (data.js before app.js, or app.js uses defer + DOMContentLoaded)"
    - path: assets/primer.css
      has:
        - "Deterministically sourced Primer CSS (pinned version and documented provenance)"
        - "Checked in to repo (no runtime CDN dependency)"
    - path: assets/data.js
      has:
        - "Single exported/global data object containing repos[] and tools[]"
        - "Card fields: title, description, href (optional tags)"
    - path: assets/app.js
      has:
        - "Render function that maps repos/tools arrays into card markup"
        - "Basic URL safety/normalization (no broken hrefs)"
  key_links:
    - from: "assets/data.js"
      to: "assets/app.js rendering"
      verify: "Change one card title/URL in data.js; refresh; the corresponding card updates and link works"
    - from: "index.html"
      to: "assets/primer.css + assets/data.js + assets/app.js"
      verify: "When served from a GitHub Pages-like subpath, browser devtools Network shows 200/OK for all three assets and console shows no 'undefined data' errors; UI renders styled cards"
---

# Phase 1, Plan 1: Static dashboard scaffold + data-driven card rendering

## Objective
Create the actual static site for the MVP: a single HTML page styled with Primer CSS, containing a header and exactly two card-grid sections. The content should be driven from a single data file so updates are quick and low-maintenance.

## Context
@.planning/ROADMAP.md
@.planning/phases/1-static-dashboard-mvp/RESEARCH.md

## Decisions (locked for Phase 1)
- **Hosting layout:** publish from repository root (GitHub Pages “Deploy from a branch”, folder `/`).
- **Data source:** use **`assets/data.js`** (JS object) instead of `fetch()` JSON to avoid local `file://`/CORS friction and to keep preview dead simple.
- **Primer CSS:** use **self-hosted built CSS** (`assets/primer.css`) sourced from unpkg at a **pinned `@primer/css` version**; do not introduce a bundler/toolchain.

> Pinning note: do not rely on a floating CDN range (e.g., `^` in the URL). The repo should contain the exact `primer.css` used so deploys remain stable.

## Tasks

### Task 0: Acquire Primer CSS deterministically (pinned + checked-in)
- **files:** `assets/primer.css`
- **action:**
  - Obtain Primer’s built CSS from unpkg for a specific, pinned `@primer/css` version (record the version in the file header comment).
  - Commit the resulting `assets/primer.css` into the repository so the dashboard has no runtime CDN dependency.
  - Add a short provenance header at the top of the file (upstream URL + pinned version + date acquired).
- **verify:**
  - `assets/primer.css` exists in the repo and is referenced by `index.html` via a **relative** path (`assets/primer.css`, not `/assets/primer.css`).
  - The file header clearly states the pinned source/version so it can be refreshed intentionally later.
- **done:** Primer CSS is stable, reproducible, and will not silently change between deploys.

### Task 1: Create the static site structure and semantic HTML skeleton
- **files:** `index.html`, `assets/styles.css`
- **action:**
  - Add a minimal but semantic page structure: `<header>` (title + short description), `<main>` with **two** `<section>` elements titled exactly:
    - “My GitHub Repos”
    - “My Preferred Tools/Apps”
  - Each section includes a stable, empty container element for cards (e.g., a `<div>` with an id like `repos-grid` / `tools-grid`).
  - Include Primer CSS plus a tiny custom stylesheet for any app-specific tweaks (keep custom CSS minimal).
  - Add baseline HTML metadata: `charset`, `viewport`, meaningful `title`.
- **verify:**
  - Served locally, the page shows header + the two section headings.
  - In devtools, Primer styles are applied (fonts/spacing differ from browser defaults).
- **done:** `index.html` exists and renders a clean skeleton; no per-card HTML is hardcoded yet.

### Task 2: Define a single source of truth for card content
- **files:** `assets/data.js`
- **action:**
  - Define a single top-level data object with **two arrays**: `repos` and `tools`.
  - Each entry provides at least: `title`, `description`, `href`.
  - Include a few realistic example items in both arrays (enough to visually validate the grid).
- **verify:**
  - Data file can be edited without touching `index.html`.
  - Data shape is consistent (no missing required fields).
- **done:** One file is clearly the only place to add/edit card content for Phase 1.

### Task 3: Implement the card grid renderer using Primer utilities
- **files:** `assets/app.js`, `index.html`
- **action:**
  - Render both sections from `assets/data.js` into their respective containers.
  - Use Primer utilities to create a responsive, GitHub-like card grid (borders, radius, shadow, spacing, typography), aligning with the research guidance.
  - Ensure each card contains:
    - Title
    - Description
    - A working clickable link (prefer making the whole card clickable for UX)
  - Ensure the layout is mobile-first and doesn’t break with longer titles (basic overflow handling).
  - Ensure script load order is robust:
    - `assets/data.js` must be available before the renderer executes (either by script ordering or by deferring render until DOM is ready).
    - All asset paths must be relative so the app works from a GitHub Pages project subpath.
- **verify:**
  - When served locally, both sections show a grid of cards.
  - Clicking card links navigates correctly.
  - Change one card’s title/description/link in `assets/data.js` → refresh → UI updates.
  - With browser devtools open, confirm there are no console errors related to missing assets or missing data.
- **done:** The page meets Phase 1 success criteria #1–#4 when viewed locally.

## Verification (end-to-end)
- Start a simple local static server at repo root and open the page in a browser.
- Confirm:
  1. Exactly two sections exist with the specified headings.
  2. Each section renders multiple cards in a grid.
  3. Each card includes title + description + working link.
  4. Styling reads as “GitHub-like” via Primer.
  5. Editing only `assets/data.js` updates rendered content.

## Success Criteria Coverage
- Covers Phase 1 success criteria: **#1, #2, #3, #4** (local preview). Deployment + docs are handled in Plan 2.
