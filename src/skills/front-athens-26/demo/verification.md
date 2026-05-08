# Demo Verification

Fresh Playwright verification was run against `demo/index.html` after removing the rejected cursor bubble behavior.

## Checks

- Desktop 1440x900 loaded with no page errors.
- Mobile 390x844 loaded with no page errors.
- Desktop `scrollWidth` matched viewport width: `1440`.
- Mobile `scrollWidth` matched viewport width: `390`.
- No `.pointer-orbit`, `.cursor-orbit`, `.mouse-halo`, or `[data-custom-cursor]` element exists.
- No `data-metal-panel` selector remains; relief interaction targets are `[data-relief-panel]`.
- Hovering the hero relief canvas produced a large pixel delta while keeping the change local to relief forms.
- Multiple instant-scroll desktop offsets were sampled and found no sibling card/tablet/control collisions.
- The blue tablet remains fully visible at the intended desktop sticky reading points after replacing `overflow-x: hidden` with `overflow-x: clip`.
- Reduced-motion emulation produced `0` screenshot-byte difference over 900ms, confirming continuous animation is stopped.
- Keyboard focus shows a custom 3px blue `:focus-visible` outline on interactive controls.
- Screenshots were regenerated:
  - `demo/screenshots/desktop-first-viewport.png`
  - `demo/screenshots/desktop-pointer-silver.png`
  - `demo/screenshots/desktop-scroll-enter.png`
  - `demo/screenshots/desktop-scroll-theatre.png`
  - `demo/screenshots/desktop-scroll-exit.png`
  - `demo/screenshots/tablet-first-viewport.png`
  - `demo/screenshots/tablet-scroll-theatre.png`
  - `demo/screenshots/mobile-first-viewport.png`
  - `demo/screenshots/mobile-scroll-theatre.png`

## Remaining Fidelity Risk

The demo is still an original procedural approximation. It captures the stone board, blue inscription palette, facts card, relief hover silvering, and blue tablet rhythm, but it is not a pixel clone of the source Framer/generated-art runtime.
