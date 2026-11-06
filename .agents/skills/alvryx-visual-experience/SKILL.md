---
name: alvryx-visual-experience
description: "ALVRYX brand, frontend craft, accessible motion and visual verification guidance."
---

# ALVRYX Visual Experience

Use this skill for ALVRYX public pages, shared components, materials, motion and visual QA. The official marks are in `public/brand/`; integrate those assets without tracing or redrawing them.

## Research before design

- Inspect the real routes, data models, product states, links and server behavior before changing their presentation.
- Open every supplied reference in the available browser. Inspect video frames and interactions when they load. Record the exact source, observable behavior, confidence and failures in `research/alvryx-rebuild/` (or the current ALVRYX research folder). Never infer a video from its thumbnail or invent unavailable findings.
- Compare references for composition, typography, color, light, materials, motion, interaction and implementation constraints. Evaluate multiple layout directions against identity, readability, interaction and feasibility; choose one and record why.
- Use official documentation for APIs, materials, accessibility and animation behavior. Treat examples as evidence, not as designs to copy.
- Keep existing product facts, routes, auth, permissions, APIs, downloads and integrations unless verified as unused. Mark unknown business/legal details for confirmation; do not fabricate them.

## ALVRYX art direction

- Keep the approved blue symbol and wordmark. The digital system may evolve around them: graphite, mineral paper, blue-green light and restrained ALVRYX blue are the current direction. Keep semantic colors in OKLCH tokens.
- Favor editorial hierarchy, asymmetric composition, deliberate negative space, precise typography and product-specific visualizations. Give the homepage and secondary routes distinct compositions.
- Avoid generic purple/cyan gradients, orange as the primary color, repetitive SaaS cards, decorative noise, orbital motifs as a substitute for a real background, and excessive borders or blur.
- Build backgrounds from a purposeful spatial structure or procedural field. Pointer response should bend light or geometry subtly, never draw a cursor. Reduce the field on touch devices.
- Do not write fake metrics, release claims, customers, integrations, legal identity, capability or availability.

## Materials

- Reserve translucent surfaces for navigation, overlays, controls and clearly separated state. Keep content surfaces distinct and legible.
- A web treatment using CSS filters and highlights is a visual simulation; never claim it physically refracts light.
- Define a restrained material recipe: translucent fill, contextual tint, fine edge highlight, specular gradient, depth shadow and moderate backdrop blur. Explain that web refraction is simulated unless a physical optical implementation exists. Keep a readable fallback when backdrop filters are unavailable.
- Check the material over light and dark areas, at small/mobile sizes and with reduced-transparency preferences where supported. Avoid stacked glass surfaces.

## Motion and interaction

- Use the installed `motion` 12 package where it improves state communication, hierarchy or transitions. Prefer transform/opacity; make transitions interruptible and use restrained springs/stagger.
- Respect `prefers-reduced-motion`. Clean up observers, timers and animation frames. Pause continuous work when hidden or outside the viewport; limit canvas work on mobile and touch devices.
- Keep the native system cursor. Pointer position may influence low-intensity lighting only; do not render an artificial dot or ring that follows it.
- Provide keyboard operation, visible focus, meaningful labels, sensible escape behavior and touch targets of at least 44px.
- Do not animate every element or hijack scrolling.

## Verification and evidence

- Run the browser at desktop, tablet and compact mobile sizes when the browser connection is available. Inspect overflow, contrast, menu state, focus, links, forms and page-level console errors. If access fails, record the exact failure and leave visual QA open.
- Use screenshots for a before/after comparison and record their viewport and source. Do not claim visual or functional verification that was not performed.
- Execute only scripts that exist in `package.json` or project documentation. Fix discovered issues and repeat the relevant check.
- Separate completed work from blocked work, especially external auth domains, deployment, email, storage and legal approvals.
