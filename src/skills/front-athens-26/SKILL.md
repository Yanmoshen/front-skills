---
name: front-athens-26
description: "Build original event interfaces using this evidence-backed frontend style folder. Use when the user asks for UI, web app, landing page, dashboard, docs, or component styling that should feel editorial, mythic, classical, poster-like, interactive, ceremonial, quietly premium."
---

# Front Athens 26

## Overview

A Framer-built interactive event itinerary style with a warm gray tiled board, oversized custom blue wordmark, active canvas/WebGL classical visuals, persistent white/silver clay relief media, Greek-blue inscription typography, paper facts cards, roman numeral packing lists, schedule ledgers, sticky desktop visual panels, pulse controls, and compact FAQ rows. Build original interactive event itinerary, retreat, festival, travel guide, cultural microsite, and editorial resource pages with a classical blue-on-stone visual system.

Source inspiration: https://week.wild.plus/athens-26

## Evidence Boundary

Use this public skill with the bundled references, subagent summaries, and QA artifacts. Raw source captures are kept in the local extraction workspace and are not included in the public package. Treat source-backed items as stable, inferred items as hypotheses, unknown items as risks, and absent items as hard guards.

**Source And Visual Evidence**
- Html Files: evidence/source/index.html, evidence/source/athens-26.html, evidence/dom/hydrated-html.html
- Css Files: evidence/css/stylesheet-audit.json, evidence/css/inline-style-*.css
- Script Files: evidence/source/source-manifest.json, evidence/source/bundles/*.mjs, evidence/source/bundles/*.map
- Font Files: IBM Plex Mono 300/500/700, Albert Sans 500/700, Albertus Nova Light 300, Albertus Nova Regular 400, ABC Stefan Bubble Tight 700, ABC Stefan Simple 400, Inter 400/700
- Asset Files: Framer generated canvas/WebGL and image assets for vase, relief figures, tablets, columns, medallions, and page panels
- Media Queries: (min-width: 1800px), (min-width: 1400px) and (max-width: 1799.98px), (min-width: 810px) and (max-width: 1399.98px), (max-width: 809.98px)
- Keyframes: shake-override, wobble-override, bounce-override, __framer-loading-spin, pulse-*, pulse-*-icon
- Screenshots: evidence/screenshots/desktop-first-viewport.png, evidence/screenshots/desktop-full-page.png, evidence/screenshots/desktop-scroll-0.png, evidence/screenshots/desktop-scroll-1.png, evidence/screenshots/desktop-scroll-2.png, evidence/screenshots/desktop-scroll-3.png, evidence/screenshots/mobile-first-viewport.png, evidence/screenshots/mobile-full-page.png, evidence/motion/desktop-after-mouse-trace.png
- Sections Sampled: first viewport wordmark and amphora visual, facts card and relief hero, welcome statement and blue column block, checklist with roman numerals, day schedule ledger, FAQ rows
- Computed Style Samples: root background rgb(203,203,203), display:grid, three-column desktop layout, stone panels background rgb(220,219,213), radius 8px, facts inner card background rgb(232,232,232), radius 4px, primary text rgb(7,85,187), Albertus Nova Light, 14px body and 20px headings, link hover changes blue from rgb(7,85,187) to rgb(5,68,150)
- Hover States: Text links darken from #0755bb to #054496 on hover. User recording frames confirm local silver/metallic change on raised relief figures under the cursor. FAQ rows use plus/minus controls and compact reveal behavior in the lower page.
- Focus States: Interactive links and controls must preserve visible focus rings in the generated implementation.
- Mousemove Effects: No source evidence supports a global cursor follower, bubble, halo, or page-level spotlight. Cursor position may affect only the local relief material region; verify with video frames or pixel diffs.
- Scroll Effects: Scrolling reveals a long tiled editorial board, maintaining 4px-like gutters and rounded panel rhythm., Large image/canvas panels stay clipped inside rounded cells rather than floating above the layout.
- Timed Animations: CSS contains shake, wobble, bounce, loading spin, and repeated pulse keyframes., Play controls/icons use pulse keyframes that alternate blue/dark backgrounds and white icon fills.

**Observed Absences**
- no separate visible page-level grid overlay or background pattern (evidence: 01-source-code-auditor found CSS grid layout declarations but no repeating-linear-gradient, no data-framer-name containing grid, and no visible overlay grid; screenshots show tiled panels, not a paper/technical grid; do not generate: technical grid, paper grid, blueprint lines, coordinate grid)
- no gradient-wash hero (evidence: computed backgroundImage is none for sampled root and primary panels; source tokens are flat gray, white, and blue; do not generate: large purple gradient, SaaS glow, aurora background)
- no dark app shell or terminal surface (evidence: all sampled desktop/mobile screenshots are light warm gray stone with blue inscription text; do not generate: dark dashboard, terminal panels, code editor chrome)
- no ordinary photo-led travel layout (evidence: media language is generated plaster relief, blue artifacts, ceramic vase, columns, and mythic figures rather than photos; do not generate: stock photo cards, map/photo collage as primary style)

## Design Principles

- Translate the source inspiration into original UI work instead of recreating one page exactly.
- Preserve the observed personality: editorial, mythic, classical, poster-like, interactive, ceremonial, quietly premium.
- Make hierarchy obvious through spacing, contrast, and type scale before adding decoration.
- Use source-backed motion and interaction patterns; when user-observed motion conflicts with automated evidence, retest it and implement an original equivalent only after recording the uncertainty.
- Keep components reusable across pages, states, and responsive breakpoints.
- Use accessible contrast, keyboard states, and clear interaction feedback.

## Tokens

### Colors

- `stone-page`: `#cbcbcb` for outer page canvas and gutters (measured); evidence: root computed background rgb(203,203,203)
- `warm-stone`: `#dcdbd5` for large rounded tile cells (measured); evidence: CSS token --token-ef9047f8 and computed panel backgrounds
- `soft-line`: `#e8e8e8` for panel separators, inner card frames, subtle relief borders (measured); evidence: CSS token --token-8a218727
- `greek-blue`: `#0755bb` for wordmark, heading, body copy, artifacts, roman numerals, controls (measured); evidence: CSS token --token-e2285b7a and computed text rgb(7,85,187)
- `hover-blue`: `#054496` for link hover and deeper artifact state (measured); evidence: hover audit changed link color to rgb(5,68,150)
- `plaster-white`: `#ffffff` for ceramic vase, relief figures, pale paper surfaces (measured); evidence: CSS token --token-f288f7c9
- `silver-clay`: `linear-gradient(135deg, #f5f5f2, #b6b6b0 42%, #f8f8f4 72%)` for white/silver clay relief panels and local hover metallic response on raised figures (measured from user recording); evidence: video frames show hovered relief figures darkening into silver/metallic tones while adjacent figures remain pale

### Typography

- Font families: ABC Stefan Bubble Tight or custom display substitute for oversized wordmark, Albertus Nova Light / Albertus Nova Regular for inscription headings and ledger copy, Albert Sans or Inter for small utility text when needed
- Scale: 14px ledger copy, 20px section headings, 24-32px day titles, 120-210px custom display wordmark on desktop
- Weights: 300 for classical body, 400 for bold classical labels, 700 only for custom wordmark
- Line heights: 1.2 for headings, 1.45-1.5 for compact ledger body
- Letter spacing: .04em for uppercase classical headings, normal to .01em for body ledger rows
- All primary copy is blue, light-weight, and inscription-like.
- The wordmark should be giant, irregular, blue, and poster-like, not a normal sans-serif headline.
- Evidence: fontFaces in evidence/css/stylesheet-audit.json
- Evidence: computed-visible-elements.json h2/p samples

### Spacing

- Base unit: 4px
- Section gaps: near-4px gutters between tiled panels, large 478px/957px desktop tile rhythm
- Component gaps: 24px inner facts-card padding, 28px packing-list row spacing, dotted schedule row separators
- Evidence: desktop computed rects show 478.656px tile units with 2-4px offsets

### Shape And Elevation

- Radii: 8px outer tile radius, 4px facts card and inner frame radius, round ceramic vessel and column caps
- Borders: soft gray 1px inner frames, panel separation through background gutters rather than visible line grid
- Shadows: subtle inset plaster shadows, persistent silver/clay media uses highlight/shadow gradients, not heavy card shadows
- Evidence: computed panel borderRadius 8px, facts inner card radius 4px

### Motion

- Durations: 180-260ms link/control hover, 2.4-4s pulse controls, slow timed artifact/canvas-style drift
- Easing: ease-out or ease-in-out for timed artifact drift, ease-in-out for pulse/wobble/bounce
- Patterns: timed rotating or drifting classical canvas/WebGL artifact over stone panels, persistent white/silver clay relief media treatment, local pointer-sensitive silvering on raised relief figures only, link darkens on hover, play/button icons pulse blue to dark, desktop sticky/long-scroll blue tablet section, FAQ plus/minus reveal
- Evidence: evidence/motion/interaction-audit.json
- Evidence: evidence/motion/desktop-after-mouse-trace.png
- Evidence: stylesheet keyframes pulse-*

## Layout Patterns

- **interactive-wordmark-hero**: Use a full-width warm-stone tile with oversized irregular blue lettering and a central white ceramic artifact with slow timed drift/rotation. Responsive: Desktop fills the first viewport horizontally; mobile crops the wordmark and keeps the artifact centered or simplified. Reuse for: event hero, festival title, cultural landing page Evidence: desktop-first-viewport.png, visual-motion-playwright-report.json timed animation samples
- **rounded-stone-tile-board**: Compose the page as a tiled board of large rounded warm-gray cells. The grid is structural, not a decorative background pattern. Responsive: Desktop uses three equal columns with 1x, 2x, and 3x spans; mobile stacks cells while preserving rounded tile edges. Reuse for: event overview, resource guide, long-form itinerary Evidence: source-code-audit-summary.md CSS grid finding, computed-visible-elements.json panel rects
- **silver-clay-relief-panel**: Use white and silver-clay relief-style illustration panels with local figure-level silvering on hover when recording/source evidence shows it. Never add a global cursor bubble, pointer halo, or page-level spotlight. Responsive: Desktop can show wide relief tableaux; mobile uses single artifacts or simplified silhouettes. Reuse for: visual anchor, section divider, interactive artifact Evidence: user video frames 02/03/06 for local silvering, frame 07 for relief-panel and blue-tablet composition
- **facts-ledger-card**: A pale paper card nested inside a stone tile, with a centered uppercase title and two-column abbreviation/value rows. Responsive: Keep the ledger two-column on mobile with shorter labels and reduced padding. Reuse for: event facts, location summary, quick guide Evidence: computed samples for The Facts card
- **roman-checklist-ledger**: A large tile with a blue uppercase section heading and two-column roman numeral checklist on pale stripes. Responsive: Desktop uses two list columns; mobile stacks into one column but preserves right-aligned item names. Reuse for: packing list, requirements, resources Evidence: desktop-scroll-2.png, body-text.txt packing list
- **day-schedule-ledger**: Day sections use uppercase day/date headers, time/category columns, compact descriptions, and dotted separators. Responsive: Mobile keeps row semantics and reduces type size instead of collapsing into unstructured paragraphs. Reuse for: agenda, festival schedule, team retreat plan Evidence: body-text.txt day schedule content, desktop-full-page.png

## Component Recipes

### Timed Classical Artifact

**Visual Rules**
- Place a white ceramic vase, medallion, or similar generic classical artifact above the wordmark.
- Use blue inscription text on the artifact, but do not use the original event logo.
- Artifact motion should use slow timed drift, wobble, or rotation to echo source canvas/WebGL movement.

**States**
- Default centered over wordmark.
- Timed motion rotates or drifts the artifact.
- Reduced motion keeps the artifact static.

**Implementation Notes**
- Use CSS keyframes or canvas/WebGL when appropriate.
- Use an original CSS/SVG shape or owned/generated image.

**Evidence**
- visual-motion-auditor timed transform samples
- stylesheet keyframes shake/wobble/bounce

### Silver Clay Relief Panel

**Visual Rules**
- Start as low-contrast white plaster relief on warm stone.
- Use persistent silver-gray highlights with low-contrast plaster shadows.
- Local hover silvering should be clipped to the raised figure or affected material region; broad page-level glows are forbidden.

**States**
- default white bas-relief
- local hovered silver/metallic relief region
- focus visible outline for interactive panels

**Implementation Notes**
- Use CSS gradients, masks, pseudo-elements, or generated imagery; never hotlink source relief assets.

**Evidence**
- user video frames 02/03/06
- desktop-pointer-silver.png demo verification

### Facts Ledger

**Visual Rules**
- Use a pale paper card inside a warm-stone tile.
- Center the uppercase heading.
- Rows use short left abbreviations and right-aligned values in Greek blue.

**States**
- link hover darkens to hover-blue
- focus ring on links

**Implementation Notes**
- Use neutral fictional data in demos; do not copy source attendee/hotel specifics.

**Evidence**
- computed-visible-elements.json rows 5-19
- hover audit for link color

### Roman Checklist

**Visual Rules**
- Use roman numerals as left indexes.
- Alternate pale stripes over warm-stone background.
- Right-align item names on desktop.

**States**
- row hover may add pale blue wash
- keyboard focus on actionable items

**Implementation Notes**
- Allow wrapping on mobile; avoid fixed text widths that clip translations.

**Evidence**
- desktop-scroll-2.png
- body-text.txt checklist

### Pulse Play / FAQ Control

**Visual Rules**
- Use small blue circular or plus controls.
- Pulse alternates blue/dark fill and white icon fill.
- FAQ plus/minus is simple, geometric, and aligned far right.

**States**
- default
- hover darker blue
- pressed
- expanded

**Implementation Notes**
- Respect prefers-reduced-motion and expose aria-expanded for accordions.

**Evidence**
- stylesheet-audit.json pulse-* keyframes
- lower-page FAQ DOM samples

## Iconography And Media

- Icon style: custom classical silhouettes, roman numerals, blue plus signs, ceramic vessels, columns, and pulse play icons
- Image style: white/silver clay reliefs, timed canvas-like classical visuals, blue artifacts, warm stone panels
- Use original CSS/SVG shapes, generated relief-style images, or open-license classical forms.
- Replace original SOURCE EVENT text and imagery with fictional event content.
- Use system or open fonts when ABC/Albertus fonts are unavailable.
- Evidence: screenshots and fontFaces in stylesheet-audit.json

## Implementation Guidance

- Start by defining design tokens, then primitives, then page patterns.
- Use framework-native conventions and existing project styling utilities where available.
- Include desktop, tablet, and mobile states.
- Verify no cross-template artifacts appear in the demo.
- Prefer lucide or another open icon set when the target stack supports it.

## Demo QA Checklist

- Similarity and total QA target are above 9.8/10 after comparing source evidence, user video frames, and demo screenshots.
- Interaction sensitivity is tested for hover, focus, mousemove, scroll, canvas/material frame changes, and timed motion where relevant.
- Demo score must be capped if source-visible canvas/WebGL/material/scroll behavior is replaced by static panels or tiny CSS drift.
- The demo must be a runnable mini frontend under `demo/index.html`, `demo/styles.css`, and `demo/script.js`.
- Source-code evidence supports the visual claims.
- Responsive layouts do not overlap, overflow, or hide core content.
- Accessibility, performance, security, and licensing checks pass.
- `qa/scorecard.json` was completed by an independent final arbiter agent/subagent; the weighted total is above 9.8, no blocking issue exists, and the latest full rework improvement is no more than 0.5.

## Avoid

- Do not add a decorative grid, paper grid, or technical grid; use rounded structural tiles only.
- Do not add pointer-following artifact motion, cursor bubbles, mouse halos, or page-level spotlights; user recording supports only local relief silvering.
- Do not dismiss hover-triggered or location-specific metallic relief from computed-style-only evidence; retest with pointer coordinates, screenshots, video frames, or pixel diffs.
- Do not copy source brand text, hotel details, attendee counts, exact schedule, or original illustrations.
- Do not replace the classical blue-on-stone system with gradients, dark dashboards, terminal UI, or photo-heavy travel cards.
- Do not use traits listed in Observed Absences.
- Do not add a technical grid, paper grid, blueprint background, gradient wash, dark shell, 3D scene, bento card system, or terminal UI unless it is source-backed.
- Do not use the original site's logos, trademarks, proprietary screenshots, illustrations, paid fonts, private data, or marketing copy unless the user confirms they own or license them.
