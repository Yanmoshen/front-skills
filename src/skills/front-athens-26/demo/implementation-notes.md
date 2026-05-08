# Athens 26 Demo Implementation Notes

## What Changed In This Iteration

- Removed the previous global pointer follower/bubble behavior entirely.
- Removed broad CSS radial hover spotlights that visually behaved like a cursor halo.
- Rebuilt the facts card to match the source rhythm: a bordered stone card, centered blue title, and short two-column facts.
- Reworked the relief canvases so hover changes are local to raised figure shapes, producing a silver/dark material response instead of a page-level mouse effect.
- Added an explicit scroll track wrapper around the blue tablet section so future sticky implementations have a tested container boundary.
- Reduced the blue tablet copy scale to match the source's compact inscription block and avoid text/cell collision.

## Files

- `demo/index.html`: source-inspired tiled board with custom blue glyph frieze, procedural artifact canvas, facts card, relief panels, blue tablet section, ledger, phrase controls, and FAQ rows.
- `demo/styles.css`: light stone board system, structural gutters, responsive stacking, no decorative grid, no dark shell, no cursor halo.
- `demo/script.js`: self-contained canvas drawing for ceramic artifact and bas-relief panels; pointer events are scoped only to `[data-relief-panel]`; FAQ state toggles.

## Boundaries

- No original SOURCE EVENT logo, copy, hotel data, attendee data, images, or paid fonts are copied.
- The source-visible OS cursor in the user recording is not implemented as a website feature.
- The demo implements the user-observed local silvering of relief figures, but does not add a global mouse-following bubble.
- The top blue lettering is an original abstract glyph system, not transform-stretched text and not the protected source wordmark.
