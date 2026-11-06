# ALVRYX reconstruction state

Updated: 2026-11-06

This file records observed state only. A checkbox or earlier checkpoint is not evidence that work is complete.

## Repository audit

- Canonical remote: `https://github.com/Lara2026ss/Alvryx.git`; default branch `main`.
- Remote `main` at start: `31d10e765b947c045a015447c49e45065cc05ff2`.
- GitHub MCP reported one remote branch (`main`), no pull requests, no workflows and no workflow runs at the time of audit.
- Canonical local checkout: `C:\Users\mauri\.gemini\antigravity\scratch\nexora`; started on `main` at the same commit with an uncommitted edit to `src/app/globals.css`. That edit was inspected and its old orbital animation rules were replaced by the new design system.
- Work branch: `codex/alvryx-from-scratch`, created from the audited `main`; no force push is planned.
- `C:\Users\mauri\nexora-work` is a separate legacy clone whose remote is `Lara2026ss/nexora.git`. It had local changes in `HeroEditorial.tsx` and `Navbar.tsx` and was left untouched.

## Current implementation state

- Replaced the homepage with a centered typographic entrance, procedural vector-flow canvas and editorially varied sections for the studio, products, projects, MCP, documentation and contact.
- Rebuilt the primary navigation with an optically layered CSS glass simulation, keyboard-accessible command search, account and contact routes.
- Added reduced-motion behavior and offscreen pausing to the canvas. It bends a low-contrast field around pointer position and does not draw a custom cursor.
- Rebuilt the documentation index as a searchable, category-filtered reading archive.
- Rebuilt the about, product index, project index, showcase, blog index, changelog, FAQ, support, contact, privacy and terms entry pages around the evidence available in this repository.
- Corrected catalog and documentation copy for the Cold-Gas ZIP, MCP, ZenithPulse and Alvryx Works to distinguish observed artifacts from unverified claims. Removed the old simulated FFT/orbital showcases.
- Corrected the published Cold-Gas ZIP checksum and package version against the actual local archive. The product's own code marks thrust as hypothetical; no scientific validation is claimed.
- Added an explicit legal-review checklist and identified the current in-memory auth and non-delivered support/reset flows.
- Replaced the global footer and adjusted the shared semantic color palette.
- Removed unreferenced old homepage hero/ambient background, cursor follower and brand intro components.
- Updated project agent rules and the existing ALVRYX visual skill. `.agents/` and `AGENTS.md` are no longer globally ignored; private Antigravity settings remain ignored.
- Captured an initial production page artifact at `research/alvryx-transformation/before-2026-11-06.jpg`. Orbit text extraction showed the old hero, conventional section sequence and unsupported claims. The screenshot itself did not render the body copy consistently, so it is not treated as a complete visual baseline.

## External services observed

- Render lists an active Node web service `Alvryx Core` connected to this repo's `main`, at `https://alvryx-core.onrender.com`, with `npm install && npm run build` and `npm run start`. The service is active; the currently served page was inspected through Orbit and still showed the old implementation. The deployed commit has not yet been verified.
- Orbit connected to the existing Chrome session after one transient CDP timeout. The active browser initially contained the Render dashboard, YouTube and ChatGPT tabs; the site was opened in a separate tab.
- Firebase MCP can see the active project `alero-company-works` (display name `Alvryx`) and reports Authentication enabled. The website's current auth implementation is custom in-memory server state in `src/lib/server/auth.ts`, not Firebase Auth. Authorized domains and real account flows therefore remain unverified and Firebase changes were not made.

## Open work and verification

- Restyle the individual article and detail pages and complete a route-by-route review of remaining legacy dashboard/account/brand surfaces.
- `docs/legal/LEGAL_REVIEW_REQUIRED.md` tracks facts requiring owner or professional review.
- Verify auth limitations, menus and account access in a browser; production authentication must not be described as persistent or Firebase-backed until implemented and verified.
- Inspect supplied external references in Orbit and record only directly observed material. The prior reference matrix contains mixed-confidence results; unverified X videos and blocked Apple pages must remain labeled as such.
- `npm run lint`, `npm run typecheck`, `npm run build` and `npm run test:pipeline` pass locally. The pipeline test is a mock-only in-memory simulation of a hypothetical signed release flow; it does not test the website's actual download route or Firebase/GCS behavior.
- A local homepage screenshot was inspected at 1280x800. The requested six viewport screenshots and full route browser pass remain outstanding.
- Verify Firebase authorized domains only if a tool/API exposes them, without guessing the production domain.
- Verify the exact Render deployment SHA, open the local and published builds, and compare screenshots.
- Commit and push a descriptive branch commit, open a PR to `main`, and merge only after checks and review evidence are available. No new commit or PR exists yet.

## Known limits

- CSS `backdrop-filter`, layered highlights and contextual tint simulate glass appearance; they do not physically refract the page behind them.
- No auth domain, login, registration, reset email, persistence, or production auth verification has been completed.
- Legal pages remain informational drafts pending confirmation of the operator, jurisdiction, data practices, licensing and professional legal review.
