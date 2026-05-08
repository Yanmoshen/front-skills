# 03 Visual Motion Auditor Findings

Target URL: https://week.wild.plus/athens-26
Role: 03-visual-motion-auditor
Capture date: 2026-05-07
Evidence mode: source DOM/CSS/JS probes, browser screenshots, pixel checks, and user-provided screen recording frames.

## Supersession Notice

Earlier computed-style-only hover probes did not reproduce a metallic hover state on the large relief panels. That was an evidence limitation, not a final absence finding. The user-provided screen recording supersedes that narrow conclusion: sampled frames show the relief figure under the cursor turning silver/darker metallic while adjacent figures remain pale.

The active finding is:

- Local relief silvering is observed in the user recording.
- No site-owned global cursor follower, cursor bubble, mouse halo, or page-level spotlight is observed.
- Demos must implement only the local relief material response and must not add a global pointer effect.

## Visual Structure

- The page renders as a Framer-built event information page with a large custom blue wordmark, pale amphora/ceramic artifact, light stone board, blue facts card typography, and white/silver bas-relief panels.
- The visible background is a structural tiled board with gutters, not a decorative technical grid.
- The relief/media system is generated or runtime-heavy; canvas/WebGL and generated image layers require screenshot and pixel evidence rather than computed-style-only checks.

## Recording Evidence

- Frames 02, 03, and 06: cursor is over a raised relief figure; that figure turns darker silver/metallic while the rest of the panel remains pale white.
- Frame 05/06: the top source lettering is custom irregular blue lettering, not ordinary stretched type.
- Frame 07: the central blue tablet sits between pale bas-relief panels.
- No frame shows a website-owned cursor bubble, halo, magnetic cursor, or page-level spotlight. The visible pointer is the user's OS cursor.

## Required Demo Behavior

- Relief hover: local material change clipped to the affected figure or raised relief region.
- No global pointer follower, no broad radial pseudo-element glow, no cursor replacement.
- Scroll section: blue tablet and relief panels must not overlap sibling cards or crop important text at the intended sticky/reading point.
- Top lettering: use custom/original drawn glyphs or a clearly non-stretched original substitute; do not use transform-stretched generic text.

## Verification Notes For Current Demo

- `demo/script.js` uses `[data-relief-panel]` only and no `[data-metal-panel]`.
- `demo/verification-playwright.json` records desktop/tablet/mobile `scrollWidth` equal to viewport width and no sibling overlap.
- `demo/screenshots/desktop-pointer-silver.png` shows a local figure-level silver response, with no page-level cursor bubble.

## Observed Absences

- No visible page-level technical/paper/blueprint grid.
- No dark app shell or terminal UI.
- No global cursor follower, bubble, halo, or page-level spotlight.
- No source evidence supports copying the original brand, exact wording, hotel/address data, paid fonts, or source illustration assets.
