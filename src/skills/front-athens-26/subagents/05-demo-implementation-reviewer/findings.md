# 05 Demo Implementation Reviewer Findings

Status: complete
Date: 2026-05-07

## Evidence Reviewed

- `demo/index.html`
- `demo/styles.css`
- `demo/script.js`
- `demo/implementation-notes.md`
- `demo/motion-report.json`
- `demo/screenshots/desktop-first-viewport.png`
- `demo/screenshots/desktop-pointer-silver.png`
- `demo/screenshots/desktop-scroll-theatre.png`
- `demo/screenshots/mobile-first-viewport.png`

## Implementation Findings

- Runnable demo files exist under `demo/` and can be opened directly as a local HTML page.
- The demo includes four canvases: one artifact canvas and three relief canvases. They are original procedural drawings and do not load source assets.
- `script.js` implements pointer-sensitive panel variables, canvas radial glint, a soft pointer follower, FAQ state toggles, and continuous rAF redraw in normal motion mode.
- `prefers-reduced-motion: reduce` is respected by disabling the continuous animation loop and redrawing only on request-driven changes.
- The previous copied source sentence has been removed and replaced with original fictional copy.
- The previous desktop clipping issue is fixed: at 1440x900 the CTA bottom is `747` and the blue tablet bottom is `840`, both within the `900` viewport.
- The visible-grid contamination issue is not present in the demo. Layout uses CSS grid internally, but no page grid motif is drawn.

## Remaining Risks

- The handmade canvas reliefs cannot fully equal the original Framer/WebGL runtime richness. This is acceptable only if the final score recognizes a compact reusable template, not a pixel clone.
- The global pointer follower is intentionally subtle. Final QA should verify it remains helpful rather than distracting on the public gallery preview.
