# Roadmap

## Phase 1: Static Dashboard MVP (Primer + GitHub Pages)

**Goal:** Ship a GitHub-like, easy-to-update dashboard with two sections of link cards, hosted on GitHub Pages.

**Requirements:** REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006, REQ-007, REQ-008

**Success Criteria:**
1. Visiting the deployed GitHub Pages URL renders a single-page dashboard with a clear header and **two sections**: “My GitHub Repos” and “My Preferred Tools/Apps”.
2. Each section shows a **grid of cards**; every card includes **title**, **description**, and a **working link**.
3. The page uses **Primer CSS** (or Primer-based styling) and visually reads as “GitHub-like” (typography, spacing, button/link styles).
4. Updating content requires editing **one place** (e.g., a single JSON/JS data file or a single HTML section) and does **not** require a complex toolchain.
5. A short `README` (or equivalent) explains: how to edit cards, how to preview locally (simple file server), and how publishing works with GitHub Pages.

**Depends on:** None

---

## Phase 2: Optional Enhancements (Polish + Convenience)

**Goal:** Add small quality-of-life improvements without turning the dashboard into a complex app.

**Requirements:** REQ-009

**Success Criteria:**
1. At least one convenience improvement is delivered (e.g., search/filter, icons, improved card metadata, or theme toggle) with no meaningful maintenance burden.
2. Repo content remains stable and predictable with the existing manual workflow (single source of truth), and Phase 2 introduces no runtime dependency on the GitHub API.
3. A lightweight decision note exists documenting that REQ-010 automation is intentionally deferred beyond Phase 2.

**Depends on:** Phase 1

---

## Phase 3: Optional Repo Automation (Deferred)

**Goal:** Optionally automate populating “My GitHub Repos” without reducing reliability or increasing day-to-day maintenance beyond what’s justified.

**Requirements:** REQ-010

**Success Criteria:**
1. If implemented, repo automation is rate-limit-safe and failure-tolerant (clear caching and/or fallback behavior; no broken deploys or empty UI due to API limits).
2. Manual maintenance remains possible as a fallback (automation does not block manual edits).
3. The dashboard remains compatible with GitHub Pages and relative-path hosting.

**Depends on:** Phase 1
