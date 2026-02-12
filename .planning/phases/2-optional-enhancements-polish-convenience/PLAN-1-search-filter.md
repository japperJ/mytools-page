---
phase: 2
plan: 1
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
    - "A single search box filters cards in both sections (Repos + Tools) as the user types."
    - "Filtering is case-insensitive and supports multi-word queries (AND semantics)."
    - "The search input is accessible (has a programmatic label) and is keyboard-friendly."
    - "The UI shows how many results are visible (and does not spam announcements)."
  artifacts:
    - path: index.html
      has:
        - "Search UI added near top of main content (prefer a <search> landmark or role=search)."
        - "A visible label or aria-label for the search input"
        - "Optional clear button (if added) is a <button> with an accessible name"
    - path: assets/app.js
      has:
        - "Search normalization + tokenization"
        - "Precomputed searchable text per item (no repeated lowercasing every keystroke)"
        - "Debounced input handler (100–200ms)"
        - "Re-render path: filter data arrays then call existing renderCards()"
    - path: assets/styles.css
      has:
        - "Primer-consistent spacing for search UI"
        - "Result count styling (muted text)"
  key_links:
    - from: "Search input event"
      to: "filtering of window.dashboardData.repos/tools"
      verify: "Typing updates both grids; no JS errors in console"
    - from: "Filtered arrays"
      to: "renderCards()"
      verify: "Empty state message appears when no items match"
---

# Phase 2, Plan 1: Search / Filter (Client-side, No-build)

## Objective
Add a low-maintenance, client-side search experience that filters both card grids (Repos and Tools) without introducing a build step or new dependencies.

## Context
@.planning/phases/2-optional-enhancements-polish-convenience/RESEARCH.md
@.planning/ROADMAP.md

Repo context (current implementation):
- `assets/data.js` provides `window.dashboardData = { repos: [...], tools: [...] }`.
- `assets/app.js` renders cards via `renderCards(data.repos, 'repos-grid')` and `renderCards(data.tools, 'tools-grid')`.
- `index.html` has two grids: `#repos-grid` and `#tools-grid`.

## Tasks

### Task 1: Add search UI + result counts (accessible)
- **files:** `index.html`, `assets/styles.css`
- **action:**
  - Add a search control near the top of `<main>`.
  - Use a `<search>` element (preferred) or a `<form role="search">` wrapping an `<input type="search">`.
  - Ensure the input has a programmatic name (visible `<label>` preferred; otherwise `aria-label`).
  - Add a small results summary element (e.g., “Showing X repos, Y tools”).
  - (Optional) Add a clear button; if present, it must be keyboard-operable and have an accessible name.
- **verify:**
  - Tab order reaches the search input and any clear control.
  - Screen reader sanity check: the input is announced with its label.
  - Layout stays consistent with Primer spacing utilities.
- **done:** Search UI exists, is labeled, and there is a place in the DOM to show counts.

### Task 2: Implement filtering behavior (debounced, tokenized AND matching)
- **files:** `assets/app.js`
- **action:**
  - Precompute a `searchText` string per item (repos + tools) during init (e.g., title + description; include future tags if added later).
  - Normalize query: lowercase, trim, collapse whitespace; split into tokens.
  - Matching rule: an item matches if **all tokens** are found as substrings in `searchText`.
  - Handle input events with a small debounce (100–200ms) to avoid excessive re-rendering.
  - On query change: compute filtered arrays and call existing `renderCards()` for each grid.
  - Update the results summary counts (and keep announcements polite if you add `aria-live`).
- **verify:**
  - Typing in search filters both sections.
  - Multi-word query works as AND (e.g., “code editor” matches only items containing both words).
  - Clearing the query restores full lists.
  - Console has no errors.
- **done:** Search feels responsive and correct; code remains small and understandable.

### Task 3: Empty / no-match UX and stability
- **files:** `assets/app.js`, `assets/styles.css` (if needed)
- **action:**
  - Ensure when a filtered list is empty, the grid shows a friendly empty message (existing `renderCards()` already does this for empty arrays—confirm it still triggers correctly under filtering).
  - Ensure focus does not jump unexpectedly while filtering (no auto-focus changes).
- **verify:** Search for a nonsense string yields “No items to display.” in both sections.
- **done:** UX degrades gracefully with no surprises.

## Verification
- Load the page in a local HTTP server (not `file://`).
- Confirm:
  1. Search filters both grids.
  2. Counts update correctly.
  3. Clearing search restores all cards.
  4. No JS errors.

## Success Criteria
- Delivers a high-impact “convenience improvement” (ROADMAP Phase 2 Success Criteria #1).
- Requires only static file edits; no dependencies/toolchain added.
