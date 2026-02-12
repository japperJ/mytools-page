# Decision: Defer REQ-010 (Repo automation) beyond Phase 2

- **ID:** DEC-REQ-010
- **Date:** 2026-02-12
- **Status:** Accepted
- **Related requirement:** REQ-010
- **Applies to:** Phase 2 planning scope

## Context
The dashboard is intentionally **no-build** and hosted on **GitHub Pages**. Content is currently maintained via a single manual source of truth (`assets/data.js`), which already meets the primary need: quickly updating the “My GitHub Repos” section.

REQ-010 proposed an optional enhancement to automate the repo list (build-time fetch or other automation) while remaining safe under API rate limits.

## Decision
**We will not implement repo automation in Phase 2.**

Instead, Phase 2 focuses on higher value/low risk UI polish (search/filter, theme toggle, icons). Repo automation is explicitly deferred to a future phase and does not block any Phase 2 deliverables.

## Rationale
- The **manual editing workflow** (`assets/data.js`) already meets the user’s needs.
- Automation introduces **complexity** (additional scripts, auth/token handling, CI, caching) and **API rate-limit concerns**.
- Automation can be added later without breaking or reshaping existing functionality (the card rendering stays data-driven).
- Phase 2’s scope is UI polish that provides **more immediate user value**.

## Consequences
- **No runtime dependency** on the GitHub API (more reliable; fewer failure modes).
- Repo list remains **stable and predictable**, with updates performed intentionally by editing data.
- If automation is later desired, it should be added in a way that:
  - preserves the existing manual workflow as a fallback, and
  - is rate-limit-safe and failure-tolerant (no broken deploys).

## Revisit criteria
Reconsider implementing automation if any of the following becomes true:
1. The repo list changes often enough that manual edits become a burden.
2. You want the dashboard to reflect “latest repos” automatically.
3. You’re willing to accept added maintenance (CI, caching, secrets management if needed).

## References
- `.planning/REQUIREMENTS.md` (REQ-010)
- `.planning/ROADMAP.md` (Phase mapping)
