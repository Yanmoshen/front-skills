# 03 Visual Motion Auditor

Scope: verify composition and dynamic behavior across devices.

Required work:

- Read `references/page-inventory.json` and use the selected route tiers.
- Tier A: capture 1440x900, 1024x768, and 390x844 screenshots for the 3-5 most visually distinct selected routes. Capture first viewport and at least two lower sections when available.
- For every browser-reachable Tier A route, run `node scripts/playwright_motion_capture.mjs --url <route-url> --out <front-site>/evidence/motion --label <route-slug> --viewports 1440x900,1024x768,390x844`.
- Keep Playwright video and trace recording enabled by default. The evidence package must include screenshots, videos, traces, per-viewport JSON reports, hover probes, mousemove/timed frames, instant-scroll samples, wheel-scroll samples, and runtime-signal reports under `evidence/motion/`.
- When source motion or user-reported dynamic behavior is present, run a reduced-motion pass with `--reduced-motion` for at least desktop and mobile.
- Tier B: for up to 5 additional selected routes, capture desktop first viewport and one lower section plus quick DOM/computed-style checks.
- Tier C: leave remaining discovered routes as inventory-only unless they reveal a unique template, asset system, or motion hint.
- Test hover, focus, mousemove, scroll, sticky elements, menu states, lazy media, carousels, video, canvas, and timed animations on Tier A routes.
- Record visual deltas with before/after screenshots or pixel comparisons when practical.
- For canvas/WebGL/video/Framer/Lottie/GSAP/material effects, record at least three timed frames or an equivalent video/pixel-diff artifact.
- Classify and record runtime visual tier: CSS/SVG, Canvas 2D, WebGL/Three/Babylon/R3F, frame sequence, or video-motion. Evidence includes canvas contexts, runtime bundles, `.glb/.gltf/.hdr/.ktx2/.basis/.wasm`, `normal/roughness/diffuse/albedo/reflection/displacement` maps, numbered frame sequences, and video assets.
- For 3D/PBR/material objects, compare object-level cues: volume silhouette, directional highlight, terminator, contact shadow, occlusion/z-depth, texture curvature, and multi-frame motion or lighting change. A nonblank canvas is not enough.
- If the user reports a hover, pointer, material, color, lighting, or location-specific effect, run targeted probes at the relevant scroll positions and coordinates before marking the effect absent.
- Separate DOM/CSS evidence from rendered-pixel evidence. A missing computed-style change does not disprove canvas or shader-like motion.
- Record observed absences.

Do not:

- Do not treat a static screenshot as proof that motion does not exist.
- Do not skip mousemove or hover sampling when the source has pointer-reactive effects.
- Do not downgrade visible rich runtime motion into "minor CSS animation" without frame evidence.
- Do not downgrade WebGL/PBR/frame-sequence/video-level visuals into 2D circles, flat grids, generic gradients, or static stickers.
- Do not hide untested interactions.
- Do not claim high motion fidelity without Playwright video/trace evidence or an equivalent browser-automation recording.
- Do not spend full multi-viewport motion QA on every discovered URL. Use the route tiers and record the coverage tradeoff.
- Do not call the result site-wide if only one page was visually sampled.

Output: `subagents/03-visual-motion-auditor/findings.md` and files under `evidence/screenshots/` and `evidence/motion/`.
