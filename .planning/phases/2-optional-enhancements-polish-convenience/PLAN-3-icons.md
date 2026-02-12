---
phase: 2
plan: 3
type: implement
wave: 1
depends_on:
  - "Phase 1"
files_modified:
  - assets/app.js
  - assets/styles.css
  - index.html
files_created:
  - assets/icons.svg
autonomous: true
must_haves:
  observable_truths:
    - "The dashboard gains tasteful icons (GitHub-like) without adding a build step."
    - "Icons follow current theme colors (currentColor) and do not harm accessibility."
    - "Icon usage does not add maintenance burden to assets/data.js (icons are inferred by section/type)."
  artifacts:
    - path: assets/icons.svg
      has:
        - "A tiny local SVG sprite containing only the chosen icons (Octicons or equivalent)"
        - "Symbols sized for common icon sizes (16 preferred)"
    - path: assets/app.js
      has:
        - "Helper to create an <svg><use ...></use></svg> icon element"
        - "Icons added to section headers and/or card titles (decorative by default)"
        - "Functional icon-only controls (if any) have accessible names and state"
    - path: assets/styles.css
      has:
        - "Small icon layout rules (gap/alignment) that look good in both themes"
  key_links:
    - from: "Icon markup"
      to: "Local sprite file path"
      verify: "No 404s in devtools; icons render on GitHub Pages"
---

# Phase 2, Plan 3: Icons (Octicons/SVG) for Visual Polish

## Objective
Add a small amount of iconography to make the dashboard feel more “GitHub-like” while keeping it static, fast, and accessible.

## Context
@.planning/phases/2-optional-enhancements-polish-convenience/RESEARCH.md
@.planning/ROADMAP.md

Current constraints:
- No bundler/build step.
- Must work on GitHub Pages with relative paths.

## Tasks

### Task 1: Add a local SVG icon sprite (minimal set)
- **files:** `assets/icons.svg` (new)
- **action:**
  - Create a tiny SVG sprite containing only a few icons needed for this site.
  - Prefer Octicons shapes and follow their guidance:
    - Use `currentColor` so icons adapt to theme.
    - Keep icons small (16px typical) and avoid distortion.
  - Candidate icons (suggested): `repo`, `tools/gear`, `link-external`.
- **verify:** Loading the page shows no network errors for `assets/icons.svg`.
- **done:** Sprite exists and is referenced via relative path.

### Task 2: Render decorative icons in the UI (no new data fields)
- **files:** `assets/app.js`, `index.html`, `assets/styles.css`
- **action:**
  - Add icons in places that don’t require per-card data maintenance:
    - Section headings: repo icon for “My GitHub Repos”, gear/tool icon for “My Preferred Tools/Apps”.
    - (Optional) A small external-link icon on each card (decorative), keeping the card’s text as the accessible name.
  - Ensure decorative icons are hidden from assistive tech (`aria-hidden="true"`), and they do not steal focus.
  - Keep spacing aligned with Primer typography (inline-flex with small gap).
- **verify:**
  - Icons render and align nicely at common viewport sizes.
  - Screen reader does not announce decorative icons redundantly.
- **done:** UI looks more polished with essentially zero new maintenance burden.

### Task 3: Accessibility + contrast sanity check
- **files:** `assets/styles.css` (if adjustments needed)
- **action:**
  - Ensure icons inherit text color (`currentColor`) and maintain adequate contrast.
  - If any icons become functional (icon-only), add explicit accessible names on the owning control (do not rely on the SVG).
- **verify:**
  - In both light and dark themes (if Plan 2 is implemented), icons remain legible.
  - Keyboard navigation unaffected.
- **done:** Icon polish does not regress a11y.

## Verification
- Open devtools:
  - Network tab: `assets/icons.svg` loads (200) and no mixed-content/path issues.
  - Elements tab: icons are `aria-hidden` when decorative.

## Success Criteria
- Adds a “polish” convenience improvement while keeping the app static/no-build (ROADMAP Phase 2 Success Criteria #1).
