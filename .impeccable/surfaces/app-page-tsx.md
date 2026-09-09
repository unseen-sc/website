---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

## Scope & mode

Full redesign of the marketing site (`app/page.tsx` and layout), plus two new routes: a download flow and a privacy notice. Mode: Persuade — a visitor decides whether to install a browser extension and does it.

## Audience, job, proof, constraints

Snapchat web users comfortable side-loading an unpacked Chrome extension (Developer Mode required). Job: understand what Unseen actually does to Snapchat's own client state, decide the account-risk trade-off is worth it, and download. No install/user-count proof exists — the feature set and the mechanism itself have to carry belief. Must preserve: the Snap Inc. non-affiliation disclaimer, the ToS/account-risk warning, the beta framing, all contact channels, brand colors and name. Must add: the real current version (from `GET /version`), a real download button (`GET /version/download`), and a privacy notice covering the `/events` analytics collection. Must NOT add: pricing, license/Pro CTAs, or any invented stats/testimonials.

## Direction contract

**THESIS:** Unseen doesn't decorate a dark SaaS page with the idea of surveillance — it puts the actual instrument on screen. The category default here (this project's own incumbent) is a gradient hero with soft floating orbs and a grid of same-size icon-cards; this surface refuses both by staging the page as a live detection readout, not a brochure about one.

**OWN-WORLD:** A detector-console system borrowed from particle-detector event displays, fused with Unseen's own mechanism. Ground stays the brand's near-black (`#131313`) — the real use scene is a laptop at night beside an open Snapchat tab, so dark is the honest choice, not the category default. The brand's three colors stop being decoration and become a detection legend used consistently everywhere in the build: `#39ca8e` (EN) = idle/safe, `#0eadff` (SE) = active/present, `#f23c57` (UN) = alert/peek-detected. Composition is concentric: a center point (the visitor's own client) with detection rings expanding outward; every feature is a labeled wedge or radiating track off those rings, never a same-size icon-card grid. Typography: one authored, licensed display face with real character for headings (not a system sans), a monospace face reserved for genuine data — version numbers, timestamps, signal readouts, counters — never as a "technical" costume elsewhere. Corner-bracketed panel chrome (drawn, not `border-left` accents). No emoji-as-icon: the ghost becomes one authored SVG mark, used sparingly as a wordmark element, not a decorative sticker repeated across the page. No blurred gradient orbs; texture comes from a locked-palette scanline/dither field instead.

**STORY:** A visitor lands mid-readout: the console is already live, already tracking a signal. They understand in one viewport that Unseen exposes what Snapchat hides and hides what Snapchat reports. Scrolling steps them outward through the rings — from the core mechanism, to the concrete feature set organized by what it reveals vs. what it conceals, to the honest risk disclosure, to install. They leave knowing exactly what they're getting, what it costs them (account risk, beta status), and click download understanding the manual "load unpacked" step is coming next.

**FIRST VIEWPORT:** Full-bleed detector readout at the top: a centered ring system (SVG/canvas) with the Unseen mark at its core, one or two tracks already animating outward in the legend colors as if a signal was just caught. The product name and one-line mechanism statement sit inside/beside the rings, not above them in a conventional hero-text stack. Primary action (Download, real version number badge) sits inside the console's own chrome — a readout row, not a floating pill button. Secondary actions (Discord, email) recede to a corner panel. No kicker line, no floating background orbs.

**FORM:** Fused challenger — "Event Display" (scientific-notation-particle-detector-event-display) fused onto Unseen's own presence/privacy mechanism; ranked #6 on the grounded resonance list against an assignment of #6 ("Detection Rig" — paranormal-investigation HUD), and chosen by the user as the stronger fit over the assigned direction, the pick (CCTV monitoring wall), and the standing exit (polished status quo). Seed key: 765bf089.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
