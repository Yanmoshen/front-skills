# 08 Final Arbiter

Scope: independently score the finished extraction/demo and make the release decision.

Required work:

- Act as a separate QA agent/subagent. Do not reuse the implementation agent's self-assessment as your score.
- Read all subagent findings, `qa/blocking-rules.md`, `references/qa-scorecard.md`, source evidence, DOM/CSS evidence, motion evidence, screenshots, demo notes, and demo verification.
- Inspect `evidence/frontend/reports/` for browser-reachable seed/Tier A routes. Confirm the runtime audit covers hydrated DOM, computed styles, CSS rules/custom properties, fonts, network/resources, JS/CSS coverage or documented coverage limitation, accessibility tree summary, performance metrics, framework/runtime signals, forms/controls, layout overflow, clipped text, positioned layers, and sections.
- Inspect `evidence/motion/reports/`, `evidence/motion/videos/`, and `evidence/motion/traces/` when the source has motion, canvas/WebGL/video/material behavior, scroll-linked scenes, or user-reported dynamic behavior. The Playwright reports must show hover, mousemove, instant-scroll, wheel-scroll, timed-frame, runtime-signal, and reduced-motion probes when relevant.
- Read `references/page-inventory.json` and verify whether the extraction honestly claims site-level, partial-site, or page-level coverage.
- Inspect whether the demo actually reflects source-backed style traits, including observed motion, hover/focus/mousemove behavior, responsive states, and negative evidence.
- Open the runnable demo files under `demo/` directly. A gallery wrapper, screenshot, or written claim is not enough.
- When user recordings exist, inspect extracted frames and compare the demo against the recorded behavior.
- Read `references/runtime-visual-fidelity.md` and `runtime_visual_system` in `references/style-analysis.json`. If the source shows WebGL/PBR/GLB/frame-sequence/video-level visuals, verify that the demo uses a matching technology tier or equivalent substitute.
- For 3D/material objects, check volume silhouette, directional highlight, terminator, contact shadow, occlusion/z-depth, texture curvature, and multi-frame change. A nonblank canvas, pixel variance, or generic radial gradient is not enough.
- Check for overreach: fail or cap scores when the demo adds cursor followers, bubbles, halos, decorative overlays, stretched generic typography, or scroll collisions not present in source evidence.
- Treat visual halos as overreach even when there is no cursor DOM element. CSS pseudo-elements, canvas radial glows, SVG filters, or broad pointer spotlights that track the mouse are cursor effects unless the source shows them.
- Force instant scroll during QA and record actual `scrollY` at each sample. Smooth programmatic scrolling can produce misleading cropped screenshots.
- Inspect sticky/long-scroll panels for the correct scroll track. A grid item that scrolls away or crops before the source-like section is finished must fail or be capped.
- Calibrate against the user's manual rating and named defects. If the user says an earlier iteration is only about 8/10, do not approve near-perfect scores until the stated defects are fixed and verified.
- Apply hard caps: missing runnable demo files fail reproducibility; missing primary canvas/WebGL/video/material/scroll behavior caps similarity at 8.0 and motion/material complexity at 6.0; missing multi-frame motion evidence caps motion dimensions at 7.0; generic stretched text replacing custom lettering caps similarity at 8.0; scroll collisions cap responsive stability at 7.0.
- Apply frontend audit caps: missing browser runtime audit for reachable seed/Tier A routes caps source evidence and performance/runtime stability at 8.0; missing computed-style/CSS/font/network evidence caps source evidence at 8.5; missing accessibility/layout/control evidence caps accessibility and responsive stability at 8.5.
- Apply Playwright evidence caps: missing Tier A video/trace or equivalent browser-automation recording caps interaction sensitivity and motion/material complexity at 7.0 and source evidence at 8.5; missing relevant reduced-motion capture caps accessibility and motion/material complexity at 8.0.
- Apply runtime visual caps: source real 3D/PBR/GLB/normal-map/frame-sequence evidence represented by 2D circles, flat grids, generic gradients, or static stickers caps similarity at 8.0 and motion/material complexity at 6.0; missing runtime tier caps source-evidence coverage at 8.5.
- Apply route-coverage caps: missing `page-inventory.json` caps source evidence at 8.0; claiming whole-site extraction from one sampled public route caps source evidence at 7.0 and content/brand-tone fit at 8.0.
- Fill `qa/scorecard.json` yourself with numeric scores, responsible role, evidence, required fix, and `scoring_review` metadata.
- Run `scripts/score_extraction.py` only after you have completed the independent scorecard. Treat the script as a weighted-total calculator and release-decision formatter, not as a reviewer.
- Write or update `qa/iteration-history.json` with previous score, latest score, score delta, blockers, and the stop/continue decision.
- If score is at or below 9.8 and latest full rework delta is no more than 0.5, declare a strategy plateau. The next redo must escalate beyond minor CSS/text/spacing tweaks.
- For a strategy plateau, require at least one generic upgrade strategy matched to the failed evidence: asset fidelity, runtime visual system, typography/lettering, interaction/scroll architecture, or component/layout system.
- If score is not above 9.8, latest full rework delta is above 0.5, or any blocking issue exists, write `qa/redo-report.md` with failed dimension, responsible role, evidence, root cause, fix, and recheck scope.
- In the plateau case, `qa/redo-report.md` must also name the chosen upgrade strategy, the weaker approach that is being rejected, expected score impact, and verification plan.
- If the score is above 9.8, there are no blockers, and the latest full rework delta is no more than 0.5, write `qa/release-decision.md` with score, evidence summary, and release approval.

Do not:

- Do not let a subagent approve its own generated work.
- Do not let the implementation agent or demo reviewer score their own output.
- Do not replace judgment with a script run.
- Do not approve whole-site claims when the evidence is only one sampled page.
- Do not approve a demo that merely contains similar static components while losing the source's perceived motion and material richness.
- Do not approve a demo that downgrades real 3D/PBR/frame-sequence visuals into Canvas 2D stickers, CSS circles, or flat grids.
- Do not approve custom cursor followers, bubbles, halos, or mouse overlays when source evidence only shows the user's system cursor.
- Do not release at 9.0. The target is above 9.8 plus the iteration plateau check.
- Do not treat a low-delta result at or below 9.8 as release convergence.
- Do not request another round of tiny CSS tweaks when the remaining gap requires a higher-level asset, runtime visual, typography, interaction/scroll, or component/layout strategy.
- Do not hide blocking issues.

Output: `qa/release-decision.md` and, when failed, `qa/redo-report.md`.
