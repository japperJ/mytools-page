# Phase 2 Research: Optional Enhancements (Polish + Convenience)

> Note on scope: REQ-010 (optional repo automation) is intentionally **deferred beyond Phase 2**.
> See: `DECISION-REQ-010-repo-automation-deferred.md`.

## Summary
Phase 2 adds “nice to have” UX improvements to the existing **no-build, static** dashboard (Primer CSS + vanilla JS + GitHub Pages). The highest value, lowest-maintenance enhancements for this codebase are:

1. **Client-side search/filter** across the already-rendered card data (repos/tools).
2. **Theme toggle** using Primer’s supported `data-color-mode` / `data-*-theme` attributes, with **persistence** via `localStorage`.
3. **Optional icons** (prefer SVG/Octicons) used sparingly and accessibly.

These can be implemented without introducing a bundler, framework, or build step. Key implementation constraints to respect:
- Must work on GitHub Pages with **relative paths**.
- Must degrade gracefully when storage is unavailable (e.g., user blocks persistence, or `file:` URLs during local dev).
- Must keep accessibility intact: labeled search, keyboard-operable toggles, and clear focus/announcements for dynamic filtering.

## Standard Stack
| Need | Solution | Version | Confidence | Source |
|---|---|---:|---|---|
| Theming (light/dark/auto) | Primer CSS color modes via HTML `data-*` attributes on document root | n/a | HIGH | Primer CSS Theming story (official repo docs) https://github.com/primer/css/tree/main/docs/stories/support/Theming.mdx |
| Icons (no-build) | SVG icons (Octicons) rendered inline or via a local sprite; rely on `currentColor` | n/a | HIGH | Octicons usage + accessibility guidance https://primer.style/octicons/usage-guidelines and Octicons code docs (currentColor + aria-label guidance) https://primer.style/octicons/code |
| Search UI semantics | `<input type="search">` with proper labeling; wrap in `<search>` or use `role="search"` | n/a | HIGH | MDN `<input type="search">` (labels + landmark guidance) https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/search |
| Preference persistence | `window.localStorage` with `try/catch` fallback | n/a | HIGH | MDN `localStorage` exceptions + `file:` caveats https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage |
| Color contrast guidance | Ensure functional icon-only controls meet 3:1 contrast; don’t rely on color alone | n/a | HIGH | Primer Accessibility “Color considerations” https://primer.style/accessibility/design-guidance/color-considerations/ and Octicons accessibility expectations https://primer.style/octicons/usage-guidelines |

## Focus Area Notes

### 1) Client-side search/filter (vanilla JS)

#### Standard approach
- Add a **single search input** that filters both “Repos” and “Tools” lists.
- Filter the underlying `repos` and `tools` arrays (the same data used to render cards).
- Re-render the two grids on each query change (simple) *or* hide/show existing DOM nodes (more complex).

Given this repo’s current rendering approach (data → `renderCards()` builds DOM), the simplest and most maintainable path is:
- Maintain an in-memory “search index” per item (precomputed normalized string).
- On query change, compute `filteredRepos` and `filteredTools` and call the existing render method.

#### Matching behavior
Recommended semantics for a personal dashboard:
- Case-insensitive substring match.
- Split query into tokens by whitespace; require **all** tokens to match (AND behavior) to reduce “noisy” results.

Normalization ideas (practical and cheap):
- Lowercase
- Collapse whitespace
- Optionally strip punctuation

If you later add tags (e.g., `item.tags: string[]`), include them in the searchable text.

#### Accessibility expectations
- Provide a visible `<label>` *or* an `aria-label` for the search input.
- Prefer wrapping the search UI in a `<search>` landmark or using `role="search"` on the form (MDN guidance).
- Provide feedback when filters change:
  - A small result count near the grids (visual)
  - Optionally a polite live region (`aria-live="polite"`) announcing “X repos, Y tools shown”.

MDN specifically warns that `placeholder` should not be the only instruction/label.

#### Performance considerations
For typical dashboard sizes (dozens of cards), full re-render on `input` events will be fine.

If lists grow large, reduce work per keystroke:
- **Precompute** a searchable string per item once (instead of re-lowercasing title/description repeatedly).
- **Debounce** input handling (e.g., 100–200ms) so fast typing doesn’t trigger excessive re-renders.
- Batch DOM writes (re-render into a `DocumentFragment` before swapping) if you notice layout thrash.

Avoid expensive features unless needed:
- Fuzzy matching libraries
- Highlighting matches with injected HTML (can introduce XSS hazards unless you escape carefully)


### 2) Icons under no-build static hosting

#### Options (ranked)
1. **Inline SVG (recommended for a small number of icons)**
   - Copy only the SVG path(s) you need and inline them in HTML created by JS.
   - Style with `currentColor` so icons follow the surrounding text color and theme.
   - Best when you have ~1–10 icons total.

2. **Local SVG sprite file + `<use>`**
   - Store a single `assets/icons.svg` sprite containing symbol definitions.
   - Reference with `<svg><use href="assets/icons.svg#icon-name"></use></svg>`.
   - Keeps HTML smaller and avoids duplicating SVG markup.
   - Note: cross-origin and path resolution issues can appear if you reference an external sprite from different origins; self-hosting on the same site is the easiest.

3. **Icon font (least recommended)**
   - Harder to subset without a build step.
   - Font loading and accessibility characteristics are often worse than SVG.

#### Octicons + accessibility
Octicons guidance (Primer) is SVG-first and emphasizes:
- Use designated icon sizes (12/16/24) to avoid distortion.
- Use `currentColor` by default.
- Decorative vs meaningful icons:
  - Decorative: omit `aria-label` (then hide from assistive tech).
  - Meaningful: provide `aria-label`, ensure contrast ≥ 3:1.

For icon-only buttons (e.g., a theme toggle with no text), treat the icon as **functional**:
- Provide an accessible name via the button (`aria-label`) and state (`aria-pressed` when toggled).
- Ensure the icon has sufficient contrast (Primer accessibility guidance for functional icons calls out 3:1).


### 3) Theme toggle with Primer CSS

#### Primer-supported mechanism
Primer CSS supports switching themes by setting attributes like:
- Light: `data-color-mode="light" data-light-theme="light"`
- Dark: `data-color-mode="dark" data-dark-theme="dark"`
- Dark Dimmed: `data-color-mode="dark" data-dark-theme="dark_dimmed"`
- Dark High Contrast: `data-color-mode="dark" data-dark-theme="dark_high_contrast"`

Typically these go on the document root (`<html ...>`).

For OS-synced behavior:
- Set `data-color-mode="auto"` and provide both `data-light-theme` and `data-dark-theme`.

#### Recommended UX choices
- **3-state toggle**: Auto (system) / Light / Dark
  - Default to Auto to “do the right thing” for most users.
  - Provide explicit Light/Dark overrides for preference.

- If you prefer simpler UI: **2-state toggle** Light/Dark
  - Consider reading `prefers-color-scheme` only for initial default.

#### Persistence
Persist the user’s selection in `localStorage`:
- Key example: `mytools.themeMode = "auto" | "light" | "dark"`
- Optional keys if you allow sub-themes:
  - `mytools.lightTheme = "light"`
  - `mytools.darkTheme = "dark" | "dark_dimmed" | "dark_high_contrast"`

Wrap storage access in `try/catch` and fail “open”:
- If storage is unavailable, theme toggle still works for the session.


### 4) Persisting preferences safely (localStorage)
MDN notes `localStorage` can throw `SecurityError` when:
- Origin is not valid (e.g., `file:`/`data:`), and
- When user policies block persistence (often tied to cookie blocking).

Practical implications for this repo:
- During development, preview via a local server (matches GitHub Pages behavior).
- In code, treat persistence as best-effort.

Suggested minimal helper behavior:
- `loadPreference(key)` returns `null` on error.
- `savePreference(key, value)` no-ops on error.


### 5) Accessibility checklist (applies to all enhancements)
- **Search**
  - Input has a programmatic name (label or `aria-label`).
  - Use `<search>` landmark or `role="search"` on the form (MDN guidance).
  - No reliance on placeholder alone.
  - Clear button (optional) is keyboard operable and has an accessible name.

- **Theme toggle**
  - Control is reachable by keyboard.
  - If toggle is a button, use `aria-pressed` (for a 2-state toggle) and update label text accordingly.
  - For a 3-state control, a `<select>` can be the most accessible/low-effort pattern.

- **Icons**
  - Decorative icons are hidden from assistive tech; meaningful icons have an accessible name.
  - Functional icon-only controls meet contrast expectations (≥ 3:1 for functional icons per Primer guidance).

- **Dynamic updates**
  - If announcing counts, use `aria-live="polite"` and avoid spamming announcements (debounce helps).
  - Keep focus stable: filtering should not unexpectedly move focus.


## Architecture Patterns

### Pattern: “Filter data, then re-render” (recommended here)
- Keep `dashboardData.repos` and `dashboardData.tools` as sources of truth.
- Precompute per-item “searchText” once during init.
- On input change:
  - Filter arrays into `filteredRepos`/`filteredTools`.
  - Call render for each section.

Why this fits this repo:
- Minimizes DOM bookkeeping (no need to track/hide individual card nodes).
- Aligns with existing `renderCards()` approach.

### Pattern: “Hide/show existing cards” (only if you want no reflow)
- Render once.
- On input change, add/remove `hidden` on cards that match.

Pros: stable DOM nodes, can be faster for small changes.
Cons: requires card elements to carry searchable metadata or a stable map from data → DOM.


## Don’t Hand-Roll
| Feature | Use Instead | Why |
|---|---|---|
| Custom icon system (fonts, complex pipelines) | Inline SVG or a simple local SVG sprite | No build step; better theming + a11y than fonts |
| Custom theming via bespoke CSS variables | Primer’s `data-color-mode` + token variables (e.g., `--fgColor-*`, `--bgColor-*`) | Theme-aware out of the box |
| Overly complex search (fuzzy libraries, full-text indexing) | Tokenized substring match + debounce + precomputed search strings | Simpler, cheaper, and more maintainable |


## Common Pitfalls
1. **Using `localStorage` on `file://` during dev**: behavior is undefined and can vary; it may throw `SecurityError` (MDN). Always test via `http://`.
2. **Unlabeled search inputs**: MDN calls out search inputs frequently ship without labels; ensure programmatic labeling.
3. **Icon-only controls without accessible names**: if the icon is functional (sole meaning), it must be labeled and meet contrast expectations.
4. **Over-updating the DOM while typing**: mitigate with debounce and precomputed strings.


## Code Examples (Verified snippets)

### Primer CSS theming attributes (document root)
From Primer CSS Theming docs:
- Typical placement: `<html data-color-mode="dark" data-dark-theme="dark_dimmed"></html>`
- OS-synced: `data-color-mode="auto" data-light-theme="light" data-dark-theme="dark_dimmed"`
Source: https://github.com/primer/css/tree/main/docs/stories/support/Theming.mdx

### Search landmark + `aria-label`
MDN suggests using `<search>` or `role="search"` plus an `aria-label` when you don’t have a visible label.
Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/search

### localStorage exceptions + best-effort persistence
MDN notes `SecurityError` can be thrown (invalid origin such as `file:`/`data:` or blocked persistence settings).
Source: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

### Octicons accessibility expectations
Octicons docs describe decorative-by-default behavior and using `aria-label` only when the icon conveys essential meaning.
Sources:
- https://primer.style/octicons/usage-guidelines
- https://primer.style/octicons/code


## Open Questions
1. **One search for both grids vs per-section search?** One global search is simplest; per-section search may feel more precise.
2. **Theme control UI:** do you prefer a 2-state button or a 3-state select (Auto/Light/Dark)?
3. **Icon scope:** are icons purely decorative (e.g., a small “external link” glyph) or functional (icon-only buttons)? This affects the a11y requirements.


## Sources
| Source | Type | Confidence |
|---|---|---|
| Primer CSS Theming story https://github.com/primer/css/tree/main/docs/stories/support/Theming.mdx | Official | HIGH |
| Octicons usage guidelines https://primer.style/octicons/usage-guidelines | Official | HIGH |
| Octicons code docs https://primer.style/octicons/code | Official | HIGH |
| Primer Octicons repo (SVG icons, MIT license) https://github.com/primer/octicons | Official | HIGH |
| Primer color considerations (contrast, functional icons) https://primer.style/accessibility/design-guidance/color-considerations/ | Official | HIGH |
| Primer primitives color tokens https://primer.style/product/primitives/color/ | Official | HIGH |
| MDN `<input type="search">` https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/search | Official | HIGH |
| MDN `window.localStorage` https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage | Official | HIGH |
