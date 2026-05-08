# Redo Report

Status: redo required for QA release gate.

Independent arbiter score: 9.75.

Blocking issues: none found.

Release gate result: failed because the score is below the strict `> 9.8` threshold. The latest delta from 9.72 to 9.75 is 0.03, so the convergence rule is satisfied.

This report supersedes the stale 8.32 overwrite. The old sticky/tablet crop and stale screenshot findings are not current: `styles.css` uses `overflow-x: clip`, screenshots were rebuilt on 2026-05-08, and `demo/verification-playwright.json` shows the desktop blue tablet fully pinned at `scrollY` 900, 1350, and 1800 with overlap 0.

## Confirmed Fixes

- Wordmark now has carved light/dark edge shadows.
- Relief figures now include body grooves and drapery/fold lines.
- Screenshots and `demo/verification-playwright.json` were regenerated for this sixth redo.
- No global cursor follower, custom mouse bubble, halo, pointer spotlight, or pointer-following radial effect was found.
- Hover silvering remains local to nearby canvas relief figures.
- Desktop/tablet/mobile probes found no horizontal overflow or sampled sibling overlap.
- Desktop instant-scroll checks at `scrollY` 900, 1350, and 1800 keep the blue tablet fully visible.
- Reduced-motion verification still records 0 screenshot-byte difference over 900ms.
- Keyboard focus still has a custom 3px blue `:focus-visible` outline.

## Final Remaining Gap

The remaining gap is about 0.06 points below the release gate. It is not a blocking/stability issue; it is source-level visual fidelity. The demo is now very stable and visually close, but the source frames still show more irregular custom SOURCE EVENT lettering, richer generated sculptural relief anatomy/material, and a more refined long-scroll blue-tablet theater.

## Publishing Recommendation

Publishing the website preview is reasonable if it is explicitly marked as **QA not passed 9.8** or **near-release preview**. Do not mark it as release-gate-passed unless the QA score exceeds 9.8.

## Minimum Redo Scope To Cross 9.8

1. Rework the original SVG wordmark silhouettes, not just shadows, so the glyphs feel more irregular and carved.
2. Increase relief anatomy/material complexity beyond linework: clearer faces, limbs, folds, and layered sculptural depth.
3. Refine blue-tablet scroll theater polish and copy cadence while preserving current no-overlap/reduced-motion stability.
