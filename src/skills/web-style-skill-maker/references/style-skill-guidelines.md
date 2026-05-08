# Style Skill Guidelines

Generated style skills help Codex create original frontend work in a recognizable design genre. They must not instruct Codex to clone a named website.

## Naming

Use lowercase hyphen-case and prefix generated folders with `front-`.

- Good folder: `front-vercel`, `front-stripe`, `front-linear`, `front-athens-week`
- Good style title inside the skill: `Minimal Developer Cloud`, `Gradient Fintech Platform`
- Avoid: source-brand `clone` names, trademark-only names, or names without `front-`

The folder name and frontmatter `name` should match.

## Generated Project Directory

Every generated skill must be a folder, not a single file:

```text
front-<site-slug>/
|-- SKILL.md
|-- agents/openai.yaml
|-- subagents/<role>/brief.md
|-- references/style-analysis.json
|-- references/evidence.md
|-- references/negative-evidence.md
|-- references/page-inventory.json
|-- references/source-map.json
|-- evidence/source/
|-- evidence/dom/
|-- evidence/css/
|-- evidence/routes/
|-- evidence/frontend/
|   `-- reports/
|-- evidence/screenshots/
|-- evidence/motion/
|   |-- screenshots/
|   |-- videos/
|   |-- traces/
|   `-- reports/
|-- demo/index.html
|-- demo/styles.css
|-- demo/script.js
|-- demo/implementation-notes.md
|-- demo/verification.md
|-- demo/screenshots/
|-- demo/motion-report.json
|-- qa/scorecard.json
|-- qa/blocking-rules.md
|-- qa/redo-report.md
|-- qa/release-decision.md
|-- scripts/frontend_runtime_audit.mjs
|-- scripts/playwright_motion_capture.mjs
`-- scripts/score_extraction.py
```

## Required SKILL.md Sections

1. Frontmatter with `name` and trigger-rich `description`.
2. Overview describing the reusable design language and source inspiration.
3. Evidence Boundary explaining what was measured, inferred, unknown, and absent.
4. Site Coverage explaining sampled routes, page archetypes, skipped route classes, and whether the result is site-level, partial-site, or page-level.
5. Design Principles with 5-8 reusable rules.
6. Tokens covering colors, typography, spacing, shape, elevation, and motion.
7. Layout Patterns for page-level composition.
8. Component Recipes for common UI pieces and states.
9. Interaction And Motion rules with trigger, timing, sensitivity notes, and multi-frame evidence for canvas/WebGL/video/material/scroll effects.
10. Implementation Guidance for the target stack or general frontend work.
11. Demo QA Checklist with independent final-arbiter scoring, score gate, plateau escalation rules, and blocking rules.
12. Avoid section with cloning, contamination, accessibility, and overuse warnings.

## Evidence Rules

- Prefer source code, DOM, computed styles, and interaction traces over screenshot impressions.
- Treat the user-provided URL as an entry point. Build a bounded multi-page inventory before claiming site-wide style.
- Select representative page archetypes with a default 6-10 route budget and hard cap of 12. Use home/root, feature/product, pricing, docs/blog/article, case/customer, about/contact, and visually distinct campaign/event pages when present.
- Cluster duplicate routes by URL pattern, nav label, DOM skeleton, and component signature. For large docs/blog collections, sample an index plus one representative detail page.
- If only one route is sampled, label the generated skill as page-level or partial-site, not full-site.
- Screenshots verify composition; they do not replace source inspection.
- Run frontend runtime audit on the seed route and browser-reachable Tier A routes. Preserve reports for hydrated DOM, computed styles, CSS custom properties/rules, media queries, keyframes, fonts, scripts/links, images/backgrounds, canvas/video, network/resources, JS/CSS coverage, accessibility tree, performance metrics, framework/runtime signals, forms/controls, storage key names without values, layout overflow, clipped text, positioned layers, and section boxes.
- On Tier A routes, preserve Playwright motion capture evidence when the page is browser-reachable: video, trace, screenshots, JSON reports, hover/mousemove probes, instant-scroll samples, wheel-scroll samples, timed frames, runtime signals, and reduced-motion fallback when relevant.
- For canvas, WebGL, video, Framer, Lottie, GSAP, or material effects, capture multi-frame evidence and pixel/video deltas. DOM computed style is not enough to prove or disprove those effects.
- For real 3D, PBR, GLB/GLTF, normal/roughness/reflection maps, pre-rendered frame sequences, or video-level visuals, record the runtime visual tier and minimum acceptable demo stack. CSS or Canvas 2D is not an automatic substitute for WebGL/PBR.
- When the source object identity depends on volume, lighting, occlusion, shadows, and surface texture curvature, the generated Skill must state object-level fidelity rules: silhouette, terminator, highlight, contact shadow, curved texture, multi-frame change, and reduced-motion static fallback.
- User-observed interactions must be retested directly before they are marked absent.
- For every major visual trait, include evidence or state that it is an inference.
- Record negative evidence. If the source has no grid background, no card-heavy layout, no gradient wash, no 3D stage, or no terminal UI, write that down.
- Never carry a visual feature from another generated template.

## Safety Rules

- Replace brand colors with adjusted palettes unless the user owns the brand.
- Use generic icon sets such as lucide, phosphor, radix icons, or framework-native icons.
- Use system fonts or openly licensed fonts.
- Do not include copied marketing copy, proprietary illustrations, screenshots, logos, customer names, attendee data, private URLs, or source assets.
- Do not preserve exact spacing maps if the result becomes a replica of one page.

## Quality Bar

A generated style skill is good when it lets Codex build multiple new pages in the same design language without needing the original website open. It should describe rules, tradeoffs, evidence boundaries, interaction behavior, and reusable patterns more than one-off observations.

The demo must be a runnable mini frontend under `demo/`, with screenshot and Playwright/video/trace motion verification artifacts. Do not release when the score is at or below 9.8/10, the iteration plateau rule is unsatisfied, a blocking issue exists, the scorecard was not filled by an independent final arbiter agent/subagent, or primary source motion/material/scroll behavior is missing from the demo.

If the source core visual tier is `webgl-3d`, `frame-sequence`, or `video-motion`, the demo technology choice must match that tier: Three.js/Babylon/R3F/GLSL, original frame sequences, video-like canvas, or equivalent generated assets. 2D circles, generic gradients, flat grids, nonblank canvas checks, or static screenshots cannot earn release-level similarity.

When a demo scores at or below 9.8 and the latest full rework improved by no more than 0.5, the generated skill must treat the result as a strategy plateau. The next iteration must escalate to a generic higher-leverage strategy matched to the failed evidence: asset fidelity, runtime visual systems, typography/lettering, interaction/scroll architecture, or component/layout systems. It must not keep trying to close the gap with small CSS/text/spacing tweaks.
