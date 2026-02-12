---
phase: 2
plan: 2
type: implement
wave: 1
depends_on:
  - "Phase 1"
files_modified:
  - index.html
  - assets/app.js
  - assets/styles.css
autonomous: true
must_haves:
  observable_truths:
    - "User can switch between light and dark appearance (optionally auto/system), and the choice persists on reload."
    - "Theme switching uses Primer-supported data attributes (no bespoke theming system)."
    - "If localStorage is unavailable, the toggle still works for the current session without throwing."
  artifacts:
    - path: index.html
      has:
        - "Theme control UI in header or near top of main"
        - "Document root (<html>) prepared for Primer theming attributes"
        - "(Optional) Early inline script to apply stored theme before paint"
    - path: assets/app.js
      has:
        - "Best-effort localStorage helpers (try/catch)"
        - "applyTheme(mode) function that sets data-color-mode and theme attributes"
        - "Event handler wiring for the theme control"
  key_links:
    - from: "Theme control change"
      to: "<html> data-color-mode/data-*-theme attributes"
      verify: "Computed colors change; Primer variables update"
    - from: "Saved preference"
      to: "Initial theme on reload"
      verify: "Refresh keeps chosen theme"
---

# Phase 2, Plan 2: Theme Toggle (Dark Mode) with Primer Color Modes

## Objective
Add a simple, accessible theme toggle that works on GitHub Pages, uses Primer’s theming mechanism, and persists user preference with best-effort storage.

## Context
@.planning/phases/2-optional-enhancements-polish-convenience/RESEARCH.md
@.planning/ROADMAP.md

Primer guidance (from research): set `data-color-mode` and `data-light-theme` / `data-dark-theme` on the document root (`<html>`).

## Tasks

### Task 1: Add a 3-state theme control UI (Auto / Light / Dark)
- **files:** `index.html`
- **action:**
  - Implement a small `<select>` with options **Auto / Light / Dark**.
  - Place it in the header (right-aligned) or at the top of main content.
  - Provide an accessible name (visible label preferred; otherwise `aria-label`).
  - (Optional) If you strongly prefer a single-click toggle later, you can swap to a 2-state `<button>` with `aria-pressed`, but do not block this plan on that.
- **verify:** Keyboard navigation works; focus ring visible; control is announced correctly.
- **done:** Theme control exists in the DOM and is styled with Primer utilities.

### Task 2: Apply Primer theming attributes + persistence
- **files:** `assets/app.js`, `index.html`
- **action:**
  - Add a small theme module inside `assets/app.js` (or a minimal inline script if you want to avoid FOUC) that:
    - Loads `themeMode` from `localStorage` using `try/catch` (fallback to `auto`).
    - Applies theme by setting attributes on `<html>`:
      - Auto: `data-color-mode="auto"` and set both `data-light-theme` and `data-dark-theme` (e.g., `light` + `dark_dimmed`).
      - Light: `data-color-mode="light"` + `data-light-theme`.
      - Dark: `data-color-mode="dark"` + `data-dark-theme`.
    - Persists the selection back to storage (best-effort).
  - Wire the theme control change/click events to `applyTheme()`.
- **verify:**
  - Switching theme changes the page appearance.
  - Reloading preserves the selected mode.
  - Simulate storage failure (devtools override / private mode quirks): no uncaught exceptions; toggle still updates theme.
- **done:** Theme toggle works reliably and stays within Primer’s theming model.

### Task 3: Optional polish (reduce flash + small styling tweaks)
- **files:** `index.html`, `assets/styles.css` (if needed)
- **action:**
  - If you notice a flash of incorrect theme on load, move the “read preference + set `<html>` attributes” logic into a tiny inline `<script>` in `<head>` (before CSS links), keeping it dependency-free.
  - Ensure any custom CSS uses Primer variables already in use (e.g., `--fgColor-*`, `--bgColor-*`) so it responds to theme.
- **verify:** Hard-refresh shows the correct theme immediately (or as close as practical) without layout shifts.
- **done:** Theme feels intentional, not bolted-on.

## Verification
- Confirm the following on a local HTTP server and on GitHub Pages (if available):
  1. Toggle switches between modes.
  2. Refresh persists preference.
  3. No console errors when storage is blocked.

## Success Criteria
- Adds a convenience improvement with minimal maintenance (ROADMAP Phase 2 Success Criteria #1).
- Uses Primer-supported attributes; no bespoke theming system.
