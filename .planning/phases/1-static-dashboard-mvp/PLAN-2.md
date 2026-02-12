---
phase: 1
plan: 2
type: implement
wave: 2
depends_on:
  - .planning/phases/1-static-dashboard-mvp/PLAN-1.md
files_modified:
  - README.md
  - index.html
  - assets/styles.css
autonomous: false
must_haves:
  observable_truths:
    - "A short README explains: how to edit cards, how to preview locally (simple static server), and how GitHub Pages publishing works for this repo."
    - "GitHub Pages is configured to publish the dashboard and the deployed URL renders the same two-section dashboard as local preview."
  artifacts:
    - path: README.md
      has:
        - "Card editing instructions (single source of truth: assets/data.js)"
        - "Local preview instructions (at least one simple static server option)"
        - "GitHub Pages publishing instructions (deploy from branch; root folder)"
    - path: index.html
      has:
        - "No broken asset paths when served from GitHub Pages"
  key_links:
    - from: "Repository default branch"
      to: "GitHub Pages deployment"
      verify: "Public Pages URL loads and shows the dashboard"
---

# Phase 1, Plan 2: Documentation + GitHub Pages publishing

## Objective
Make the MVP shippable and maintainable: document how to update the dashboard content, how to preview locally, and ensure GitHub Pages is configured so the dashboard is available at a stable URL.

## Context
@.planning/ROADMAP.md
@.planning/phases/1-static-dashboard-mvp/RESEARCH.md

## Tasks

### Task 1: Write the minimal maintenance documentation
- **files:** `README.md`
- **action:**
  - Document the Phase 1 operating model:
    - **Where to edit cards** (single source of truth) and the expected schema.
    - **How to preview locally** using a simple static server (include one recommended method and one alternative).
    - **How publishing works** with GitHub Pages for this repository (deploy-from-branch flow).
  - Include a short “Troubleshooting” note covering the common pitfall: `fetch()` + `file://` (and clarify this repo uses `data.js` to avoid it).
- **verify:** A new contributor can update/add a card and preview the change locally using only the README.
- **done:** README meets Phase 1 success criteria #5.

### Task 2: Validate GitHub Pages compatibility (paths + no-build assumptions)
- **files:** `index.html`, `assets/styles.css`
- **action:**
  - Ensure asset paths are relative and compatible with GitHub Pages hosting.
  - Ensure the site does not depend on a build step or runtime that Pages won’t provide.
  - Keep custom CSS small and scoped; rely on Primer utilities as the primary styling.
- **verify:** Page renders correctly when served from a subpath (as GitHub Pages does for project sites).
- **done:** No broken CSS/JS links on Pages.

### Task 3 (checkpoint:human-action): Configure GitHub Pages publishing source and verify deployment
- **files:** *(none; GitHub repository setting)*
- **action:**
  - In GitHub repository settings → **Pages**:
    - Set “Deploy from a branch”.
    - Select the default branch (commonly `main`).
    - Set folder to **`/ (root)`**.
  - Wait for the Pages build to complete and note the deployed URL.
- **verify:** Visiting the deployed GitHub Pages URL:
  - Renders the dashboard
  - Shows the two required sections
  - Card links work
- **done:** Phase 1 success criteria #1 is met in the deployed environment (not just locally).

## Verification (end-to-end)
- Local: follow README steps to preview, then confirm cards render and links work.
- Deployed: open the GitHub Pages URL and confirm it matches local behavior and styling.

## Success Criteria Coverage
- Covers Phase 1 success criteria: **#1 (deployed), #5**. Completes hosting + docs requirements.
