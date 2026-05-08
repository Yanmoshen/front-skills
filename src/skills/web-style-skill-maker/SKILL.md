---
name: web-style-skill-maker
description: Analyze live website URLs, source HTML/CSS/JS, DOM state, screenshots, motion, and responsive behavior to extract reusable frontend design language and create production-grade front-site-name style skill folders. Use when the user asks to analyze a website's frontend style, UI design, visual language, source code, components, layout, typography, icons, motion, inspiration, demo fidelity, or asks to turn a web reference into a reusable frontend template/style skill with QA scoring.
---

# Web Style Skill Maker

## Operating Standard

Use this skill to turn an existing website into a reusable, original frontend style skill. The source site is evidence, not a template to clone. The required output is a full skill folder named `front-<site-slug>`, not a single Markdown file.

Core failure this skill prevents: inventing design traits from screenshots, fallback demos, prior context, or another template. If a trait is not observed in source HTML/CSS/JS, computed DOM, interaction traces, or screenshots, mark it as inferred or absent. Do not ship it as a source feature.

## Non-Negotiables

- Inspect source HTML, CSS, JS bundles, DOM structure, computed styles, loaded assets, and interaction behavior before making visual claims.
- Use screenshots as verification evidence, not as the only source of truth.
- Treat the provided URL as an entry point, not automatically as the full website. Build a bounded page inventory before claiming a site-wide style.
- If only one page is reachable or sampled, call the result a page-level extraction and state the coverage limitation. Do not claim it represents the whole site.
- Create a complete `front-<site-slug>/` skill folder with subagent folders, references, evidence, demo notes, and QA records.
- Record negative evidence such as "no visible page grid", "no gradient background", "no card-heavy layout", or "no hover motion observed".
- Treat dynamic behavior as a primary source feature. If the site has canvas, WebGL, Framer/GSAP/Lottie, video, scroll-linked panels, pointer-sensitive material changes, or continuous animation, extract and reproduce the motion vocabulary with multi-frame evidence. A static screenshot cannot earn high motion or similarity scores.
- Classify the runtime visual tier. If the source has real 3D volume, WebGL, GLB/GLTF, PBR maps, normal/roughness/reflection maps, pre-rendered frame sequences, or video-level material motion, the demo must not fake it with 2D circles, CSS gradients, flat grids, or merely nonblank canvas. Use WebGL/Three.js/Babylon/React Three Fiber, original frame sequences, shaders, or an equivalent runtime substitute.
- Preserve user-observed interactions as hypotheses until retested. If automated probes fail to reproduce a user-reported hover, pointer, scroll, material, color, lighting, or location-specific effect, write "not reproduced yet" and run a targeted second pass instead of declaring it absent.
- The generated demo must be a real, reproducible mini frontend under `demo/`, not only a screenshot or a note pointing at the gallery source.
- Keep generated work original: do not reuse logos, trademarks, proprietary illustrations, exact copy, exact layouts, private data, or paid fonts unless the user has rights.
- If the user provides a screen recording, treat it as first-class behavioral evidence. Sample frames and compare the demo against the recorded motion/material/layout behavior, not only against still screenshots.
- Do not invent a custom cursor follower, spotlight, bubble, magnetic pointer, decorative grid, or extra motion layer unless source evidence shows that exact site-owned UI behavior. A visible OS cursor in a recording is not a website interaction.
- Also reject visual cursor substitutes: CSS pseudo-elements, radial highlights, canvas glows, or broad spotlight gradients that visually behave like a pointer halo are forbidden unless the source shows the same site-owned effect.
- Run scroll-offset overlap checks. A demo fails if independently meaningful cards, tablets, controls, or text blocks collide during normal scrolling, even if first-viewport screenshots look acceptable.
- For sticky or long-scroll panels, verify the containing track is tall enough and sample with instant scroll positions. A sticky item inside a grid may silently scroll away if its track is not explicitly tested.
- Do not replace custom source lettering with a generic stretched font. If exact lettering is protected or unavailable, synthesize an original non-identical shape system with similar weight/rhythm, or omit the motif; never fake it with transform-stretched text.
- After producing the demo, hand QA scoring to an independent final arbiter agent/subagent. The target is not merely passing; the iteration loop continues until the score is above 9.8/10 and the latest full rework improves the score by no more than 0.5 points.
- A low-delta iteration below 9.8 is not a reason to stop. It means the current implementation approach has plateaued and must escalate to a stronger strategy instead of continuing minor CSS tweaks.
- If the user gives a manual score or quality judgment, use it as calibration evidence. A demo the user rates around 8/10 must not be independently scored near release quality until the named defects are fixed and rechecked.
- Any blocking issue fails the release, even if the numeric score is above 9.8.

## Required Output Folder

Every generated style skill must use this shape:

```text
front-<site-slug>/
|-- SKILL.md
|-- agents/
|   `-- openai.yaml
|-- subagents/
|   |-- 01-source-code-auditor/
|   |-- 02-dom-css-auditor/
|   |-- 03-visual-motion-auditor/
|   |-- 04-design-system-synthesizer/
|   |-- 05-demo-implementation-reviewer/
|   |-- 06-accessibility-responsive-qa/
|   |-- 07-performance-security-qa/
|   `-- 08-final-arbiter/
|-- references/
|   |-- style-analysis.json
|   |-- evidence.md
|   |-- negative-evidence.md
|   |-- page-inventory.json
|   |-- source-map.json
|   `-- qa-scorecard.md
|-- evidence/
|   |-- source/
|   |-- dom/
|   |-- css/
|   |-- routes/
|   |-- frontend/
|   |   `-- reports/
|   |-- screenshots/
|   `-- motion/
|       |-- screenshots/
|       |-- videos/
|       |-- traces/
|       `-- reports/
|-- demo/
|   |-- index.html
|   |-- styles.css
|   |-- script.js
|   |-- implementation-notes.md
|   |-- verification.md
|   |-- screenshots/
|   `-- motion-report.json
|-- qa/
|   |-- scorecard.json
|   |-- blocking-rules.md
|   |-- redo-report.md
|   `-- release-decision.md
`-- scripts/
    |-- frontend_runtime_audit.mjs
    |-- playwright_motion_capture.mjs
    `-- score_extraction.py
```

The root `SKILL.md` is the callable skill. The other folders preserve evidence, role work, and QA decisions so another agent can inspect why the style rules exist.

## Subagent Configuration

When subagents are available and the user has requested subagent/delegated work, launch these roles with separate write scopes. If subagents are unavailable, perform the same roles sequentially and write the same artifacts.

- `01-source-code-auditor`: collect HTML, stylesheet links, inline styles, script bundles, asset references, source maps when available, route/page variants, and browser runtime audit reports for hydrated frontend evidence. Output `subagents/01-source-code-auditor/findings.md`.
- `02-dom-css-auditor`: sample computed styles for repeated elements, typography, color tokens, spacing, radii, shadows, layout primitives, CSS rules, fonts, and responsive overflow from hydrated DOM/runtime audit reports. Output `subagents/02-dom-css-auditor/findings.md`.
- `03-visual-motion-auditor`: capture desktop/mobile screenshots, scroll sections, hover/focus/mousemove states, animation timings, canvas/video/WebGL frames, before/after pixel evidence, and interaction absences. Output `subagents/03-visual-motion-auditor/findings.md`.
- `04-design-system-synthesizer`: combine evidence into reusable design principles, tokens, component recipes, layout patterns, media/icon rules, and negative evidence. Output `references/style-analysis.json`.
- `05-demo-implementation-reviewer`: review the generated demo for component completeness, state coverage, contamination from other templates, and production maintainability. Output `subagents/05-demo-implementation-reviewer/findings.md`.
- `06-accessibility-responsive-qa`: check keyboard states, focus, contrast, semantic structure, mobile/tablet/desktop layout stability, overflow, and text fit. Output `subagents/06-accessibility-responsive-qa/findings.md`.
- `07-performance-security-qa`: check resource weight, animation cost, external resources, privacy, unsafe scripts, copyright risk, failure states, coverage, network/resource inventory, and performance metrics. Output `subagents/07-performance-security-qa/findings.md`.
- `08-final-arbiter`: independently review all evidence, including frontend runtime audit and motion capture reports, then score the demo, apply blocking rules, check the 9.8/iteration plateau rule, and approve release or write the redo report. Output `qa/release-decision.md`.

Use the role prompts in `subagents/*/brief.md` as the canonical assignment text.

## Workflow

1. **Initialize a clean work folder**
   - Derive a stable ASCII slug from the site name or hostname.
   - Use `front-<site-slug>` as both folder name and skill name unless the user gives a stricter name.
   - Do not reuse a previous style folder as a visual base unless the user explicitly says the new site belongs to that same design family.

2. **Discover site routes with a fixed budget**
   - Treat the user URL as the seed route. Derive the canonical origin and, when safe, inspect the root page as well as the provided page.
   - Use `scripts/capture_source_evidence.py --url <url> --out <front-site>/evidence` for initial HTML/CSS capture plus a first-pass route inventory from anchors, canonical links, `robots.txt` sitemap declarations, and `/sitemap.xml` when reachable.
   - Build `references/page-inventory.json` before visual synthesis. Include candidate route, discovery source, page archetype, priority, selection decision, skip reason, and access limitation.
   - Default route budget: select 6-10 public routes, hard cap 12. Use fewer when the site is small or heavily blocked.
   - Prefer coverage diversity over raw count: home/root, product or feature, pricing/plans, docs/blog/article, case study/customer, about/company/contact, and any visually distinct campaign/event pages when present.
   - Cluster and dedupe routes by URL pattern, nav label, DOM skeleton, page type, and repeated component signature. For large docs/blog sites, sample the index plus one representative detail page instead of many near-identical posts.
   - Stop route expansion when the budget is exhausted, public candidates are exhausted, access is blocked, or two consecutive sampled route archetypes add no new tokens, components, layout patterns, or motion behavior.
   - Do not follow private, account, checkout, admin, auth, search-result, query-heavy, or destructive routes unless the user explicitly asks and access is safe.

3. **Collect source evidence**
   - Fetch HTML and same-origin CSS for the seed route and selected representative routes when accessible.
   - Inspect DOM after hydration with a browser for the seed route and the highest-priority selected archetype pages.
   - Record stylesheet URLs, inline style blocks, CSS custom properties, font declarations, media queries, animation/keyframe names, SVG/icon usage, asset URLs, route-specific scripts, shared bundles, and script-driven interactions.
   - On the seed route and every Tier A route that opens in a browser, run frontend runtime audit:
     `node scripts/frontend_runtime_audit.mjs --url <route-url> --out <front-site>/evidence/frontend --label <route-slug> --viewports 1440x900,1024x768,390x844`
   - The runtime audit must capture hydrated DOM inventory, computed style samples, CSS custom properties, accessible CSS rules, media queries, keyframes, font faces, scripts, links, images/backgrounds, canvas/video inventory, framework/runtime signals, network request/response summaries, performance resource entries, JS/CSS coverage, accessibility tree summary, form/control inventory, event attributes, storage key names without values, layout overflow/clipped text, positioned layers, sticky/fixed elements, and section boxes.
   - If JS/CSS coverage or accessibility tree collection is blocked, write the limitation and keep the rest of the browser-collected frontend report.
   - Save relevant excerpts under `evidence/source/`, `evidence/css/`, `evidence/dom/`, and `evidence/routes/`.
   - If source access is blocked, write the limitation explicitly and compensate with computed styles and browser-inspected DOM.
   - If route sampling is limited to one page, explicitly mark the extraction as page-level in `references/style-analysis.json`.

4. **Collect visual and motion evidence**
   - Use tiered capture so multi-page coverage does not explode:
     - Tier A: 3-5 most distinct selected routes get 1440x900, 1024x768, and 390x844 screenshots, first viewport plus at least two lower sections, and interaction probes.
     - Tier B: up to 5 additional selected routes get desktop first-viewport and one lower-section screenshot plus quick DOM/computed-style checks.
     - Tier C: remaining discovered routes are inventory-only unless they show a unique template, asset system, or motion hint.
   - On every Tier A route that can be opened in a browser, run Playwright motion capture:
     `node scripts/playwright_motion_capture.mjs --url <route-url> --out <front-site>/evidence/motion --label <route-slug> --viewports 1440x900,1024x768,390x844`
   - The Playwright capture must simulate visible hover targets, mouse movement, instant scroll offsets, wheel scrolling, and timed frames. Keep video and trace recording enabled by default, and save screenshots plus JSON reports under `evidence/motion/{screenshots,videos,traces,reports}/`.
   - When the source has motion, canvas/WebGL/video, scroll-linked scenes, or user-reported dynamic behavior, also run a reduced-motion pass such as:
     `node scripts/playwright_motion_capture.mjs --url <route-url> --out <front-site>/evidence/motion --label <route-slug>-reduced --viewports 1440x900,390x844 --reduced-motion`
   - If Playwright cannot run, document the failure, use an equivalent browser automation path, and do not claim high motion fidelity without video/trace or equivalent multi-frame evidence.
    - Test hover, focus, mousemove, scroll, sticky nav, carousels, modals, menus, video/canvas/3D regions, material/highlight effects, and lazy-loaded media on Tier A routes.
    - For dynamic effects, record trigger, affected element, timing, easing, visual delta, and at least three time-sampled frames or screenshots.
    - For canvas/WebGL/video regions, use pixel-diff/video-frame evidence. Do not rely only on DOM computed style, because canvas material and shader-like changes may not appear in CSS.
    - Check runtime visual signals: `canvas` contexts, WebGL bundles, `.glb/.gltf/.hdr/.ktx2/.basis/.wasm`, `normal/roughness/diffuse/albedo/reflection/displacement` maps, `/frames/` numbered sequences, and Lottie/Rive/GSAP/Framer runtimes. Write the result into `runtime_visual_system` and state the minimum acceptable demo tech tier.
    - For 3D or PBR objects, compare object-level evidence: volume silhouette, terminator, directional highlight, contact shadow, occlusion/z-depth, whether texture bends with curvature, and multi-frame change. A nonblank canvas or pixel variance is not enough.
    - If the user supplies a screen recording, extract representative frames and log user-visible claims from it. Use the recording to verify layout timing, hover/material behavior, and accidental artifacts such as unwanted cursor followers.
    - Compare both DOM and pixels for forbidden cursor effects. It is not enough to prove no `.cursor` element exists; the screenshot must also show no large pointer-following halo, bubble, or spotlight.
    - If the page is Framer or another runtime-heavy builder, inspect hydrated DOM and runtime bundles/source maps, then sample after hydration and after scroll. Static HTML is insufficient.
    - Screenshot-only analysis is not enough.

5. **Extract and write analysis**
   - Read `references/analysis-schema.md`.
   - Fill `references/style-analysis.json` with measured, inferred, unknown, and absent signals.
   - Every major token, layout pattern, component, or motion rule must point to source evidence, frontend runtime audit/computed-style evidence, screenshot evidence, motion evidence, or an explicit inference note.
   - Include `site_sampling` with selected routes, skipped route classes, page archetype coverage, stop reason, and whether the output is site-level or page-level.

6. **Generate the skill folder**
   - Use `scripts/style_skill_from_analysis.py --analysis <style-analysis.json> --out <skills-root>`.
   - The script creates `front-<site-slug>/` with subagent folders, references, evidence directories, QA files, and a root `SKILL.md`.
   - Edit the generated `SKILL.md` to improve specificity, remove weak guesses, and add source-specific negative evidence.

7. **Build or review the demo**
   - The demo must show the source style's layout, component density, motion vocabulary, and responsive behavior without copying protected assets.
   - Build the demo as files under `demo/index.html`, `demo/styles.css`, and `demo/script.js`; include a short `demo/motion-report.json` describing measured motion and the implemented equivalent.
    - If the source relies on canvas/WebGL/video/material effects, the demo should include an original canvas/WebGL/video-like substitute or a similarly rich generated visual system. Plain static cards with tiny CSS drift are not enough.
    - If the source core visual is 3D/PBR/normal maps/GLB/frame sequence, the demo must use a matching technology tier: Three.js/WebGL/Babylon/R3F, GLSL shaders, original frame sequences, or high-fidelity generated assets. Canvas 2D is acceptable for flat procedural texture, but not as a fake for real spheres, cloth, or product models.
    - If the source uses long scroll/sticky panels, the demo must include scrollable/sticky states and screenshots for at least first viewport plus two lower sections.
    - Match interaction boundaries. Implement the observed hover/material target and response; do not add a global pointer follower, bubble, spotlight, cursor replacement, or decorative interaction if the source recording does not show one.
    - Preserve section separation. During scroll, cards and tablets may move or stick only if they do not collide with preceding or following sections.
    - For sticky panels inside CSS grid or complex layout containers, build an explicit scroll track/wrapper and verify several instant scroll offsets so the sticky content does not crop, collide, or exit prematurely.
    - Check for contamination: no grid, gradient, card, bento, dark shell, 3D object, or terminal pattern may appear unless the source evidence supports it.
    - Record demo implementation notes under `demo/implementation-notes.md`.

7A. **Escalate implementation strategy when scores plateau below 9.8**
   - If the independent score is at or below 9.8 and the latest full rework delta is `<= 0.5`, do not keep making small CSS/text/spacing edits. Treat this as a plateau of the current approach.
   - The next redo must choose at least one higher-strength strategy tied to the failed dimensions:
     - **Asset-fidelity upgrade**: when the source depends on complex imagery, diagrams, product visuals, illustration/icon systems, texture fields, media-led heroes, or visual metaphors, create original bitmap/SVG/vector/canvas assets instead of approximating them with plain boxes.
     - **Runtime visual-system upgrade**: when the source depends on Canvas/WebGL/video, shader-like surfaces, interactive lighting, particle/data visuals, 3D, PBR maps, GLB/GLTF, frame sequences, or pointer/scroll-driven visual response, build an appropriate runtime-rendered substitute with multi-frame and object-level pixel comparison. Suitable stacks include Three.js, Babylon.js, React Three Fiber, GLSL shaders, original sprite/frame sequences, CanvasTexture/procedural normal maps, postprocessing, and lightweight video-like canvas.
     - **Typography and lettering upgrade**: when the source identity depends on custom display type, unusual letterforms, numeric systems, variable typography, or text-as-visual treatment, rebuild the type treatment with licensed fonts, SVG paths, generated lettering rhythm, or CSS text systems; do not use generic stretched text.
     - **Interaction and scroll-architecture upgrade**: when the source depends on multi-step interaction, sticky/pinned sections, staged reveals, carousels, timelines, mode switches, or scroll-linked narrative, rebuild the interaction architecture with explicit state tracks, enter/stay/exit states, and screenshots at each phase.
     - **Component and layout-system upgrade**: when the gap comes from missing cross-page components, density, responsive behavior, layout primitives, or state coverage, rebuild the reusable component/layout system instead of patching one screenshot.
   - Write the chosen upgrade strategy, rejected weaker strategy, expected score impact, and verification plan in `qa/redo-report.md` and `demo/implementation-notes.md`.
   - After escalation, rerun the full evidence, screenshot, interaction, responsive, reduced-motion, and independent arbitration loop.

8. **Score and gate**
   - Assign scoring to an independent `08-final-arbiter` agent/subagent that did not generate the analysis or demo.
   - The final arbiter must read `references/qa-scorecard.md`, `qa/blocking-rules.md`, all subagent findings, source evidence, interaction evidence, and demo verification.
   - The final arbiter fills `qa/scorecard.json`, including scores, responsible roles, evidence, required fixes, and `scoring_review` metadata.
   - Only after that independent judgment is complete, run `scripts/score_extraction.py --scorecard qa/scorecard.json --out qa/release-decision.md` to calculate the weighted total and format the release decision.
   - The script is a calculator/formatter only; it must not be treated as the scoring reviewer and must not replace independent agent judgment.
   - If total score is at or below 9.8, the latest full rework improves score by more than 0.5 points, or any blocking issue exists, do not treat the process as finished. Write `qa/redo-report.md` with failed dimension, failed role, reason, and exact fix.
   - Keep an iteration log in `qa/iteration-history.json` with score, delta from previous scored demo, blockers, and the arbiter's stop/continue decision.

## QA Score Dimensions

Total score is 10.0. Use these weights unless the user gives a stricter rubric:

- Similarity to source style: 1.5
- Interaction sensitivity and motion fidelity: 1.0
- Motion/material complexity and scroll fidelity: 1.0
- Source-code evidence coverage: 1.1
- Production maintainability: 1.1
- Responsive visual stability: 1.1
- Accessibility: 1.0
- Content and brand-tone fit: 0.9
- Performance and runtime stability: 0.9
- Security, privacy, and licensing safety: 0.8
- Reproducibility and artifact completeness: 0.6

Release rule:

- `score > 9.8`, no blocking issues, and latest full rework delta `<= 0.5`: stop and publish.
- `score > 9.8`, no blocking issues, and latest full rework delta `> 0.5`: continue one convergence iteration, then rescore.
- `9.0 <= score <= 9.8` and latest full rework delta `> 0.5`: targeted rework, then rescore failed and affected dimensions.
- `9.0 <= score <= 9.8` and latest full rework delta `<= 0.5`: current strategy has plateaued; escalate to a stronger asset, runtime visual, typography, interaction/scroll, or component/layout strategy before rescoring.
- `8.0 <= score < 9.0`: fail; targeted rework, then rescore failed and affected dimensions.
- `score < 8.0`: full rework from source evidence.
- Any blocking issue: fail immediately.

## Forbidden Actions

- Do not infer a technical grid, paper grid, blueprint background, bento grid, gradient wash, dark app shell, or 3D scene unless it appears in source/DOM/CSS/screenshot evidence.
- Do not carry visual elements from another template because of shared code, fallback CSS, prior context, or convenience.
- Do not add cursor bubbles, global pointer followers, mouse halos, magnetic cursors, or pointer-following decorative overlays unless they are visibly present as site UI in source evidence. A cursor visible in a user recording is not evidence.
- Do not add broad radial hover glows or pseudo-element spotlights that make the page look like it has a cursor bubble, even if there is no cursor DOM element.
- Do not let sticky/scroll sections overlap previous cards, tablets, CTAs, or important copy; test multiple scroll offsets, not only the top and final sections.
- Do not trust smooth-scroll sampling for QA. Force instant scroll in tests and record the real `scrollY`, because smooth programmatic scroll can create misleading cropped-state screenshots.
- Do not use transform-stretched or generic display text as a substitute for source custom lettering.
- Do not use a single desktop screenshot as proof of a complete style system.
- Do not describe a single sampled page as the whole website. State route coverage and limitations.
- Do not crawl every URL blindly. Use route archetype sampling, a hard route budget, deduplication, and stop conditions.
- Do not ignore hover, focus, mousemove, scroll, sticky, lazy-load, video, canvas, or animation behavior when the source visibly has motion.
- Do not score motion above 7.0 without multi-frame evidence and a matching demo implementation.
- Do not score source evidence above 8.0 when browser-reachable seed/Tier A routes lack frontend runtime audit reports.
- Do not score source evidence above 8.5 when computed-style, CSS rule, font, network/resource, accessibility, performance, or layout audit evidence is missing despite browser access.
- Do not score similarity above 8.0 when the source's primary canvas/WebGL/video/material/scroll behavior is missing or replaced by trivial CSS drift.
- Do not score similarity above 8.0, or motion/material complexity above 6.0, when source 3D/PBR/GLB/normal-map/frame-sequence evidence is replaced by 2D circles, flat grids, generic gradients, or a nonblank canvas check.
- Do not score source evidence above 8.5 when runtime visual tier and technology rationale are missing.
- Do not ship a generated skill whose `demo/` folder lacks runnable demo files.
- Do not stop at a score of 9.0. The target is above 9.8 plus a plateau check.
- Do not stop or publish when score is at or below 9.8 just because the latest delta is small. Low delta below 9.8 requires strategy escalation, not acceptance.
- Do not keep micro-tuning CSS after a below-9.8 plateau when the remaining gap requires a higher-level asset, runtime visual, typography, interaction/scroll, or component/layout strategy.
- Do not let the same role both generate the demo and approve the final result.
- Do not let the implementation, synthesis, or demo-review role score its own work; final scoring must be performed by an independent final arbiter agent/subagent.
- Do not claim that running `score_extraction.py` is the scoring process; it only aggregates a scorecard already filled by the independent arbiter.
- Do not hide failed dimensions behind vague phrases like "needs polish".
- Do not expose local paths, private screenshots, private tokens, credentials, or user-only deployment details in public skills.
- Do not make a generated skill a single `SKILL.md`; generated skills must be full folders.

## Resource Files

- Read `references/analysis-schema.md` before writing `style-analysis.json`.
- Read `references/style-skill-guidelines.md` before drafting generated `SKILL.md`.
- Read `references/qa-scorecard.md` before scoring a demo.
- Read `references/runtime-visual-fidelity.md` before evaluating runtime, canvas, WebGL, 3D, or material objects.
- Use `scripts/frontend_runtime_audit.mjs` on the seed and Tier A routes to collect hydrated frontend runtime evidence: DOM, computed styles, CSS rules, fonts, network/resources, coverage, accessibility, performance, framework signals, layout overflow, and controls.
- Use `scripts/style_skill_from_analysis.py` after analysis exists.
- Use `scripts/capture_source_evidence.py` for the initial source-code capture when the target URL is fetchable.
- Use `scripts/playwright_motion_capture.mjs` on Tier A visual routes to record browser video, trace, screenshots, hover/mousemove/scroll probes, reduced-motion fallback evidence, and runtime visual signals.
- Use `scripts/score_extraction.py` only after independent arbiter scoring, as the final weighted-total calculator and decision formatter.
