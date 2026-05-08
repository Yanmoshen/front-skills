# 06 Accessibility Responsive QA Findings

Status: complete
Date: 2026-05-07

## Evidence Reviewed

- Playwright Chromium probes at 1440x900 and 390x844
- `demo/index.html`
- `demo/styles.css`
- `demo/script.js`
- `demo/verification.md`
- `demo/screenshots/desktop-first-viewport.png`
- `demo/screenshots/tablet-first-viewport.png`
- `demo/screenshots/mobile-first-viewport.png`

## Responsive Checks

- Desktop 1440x900: `documentElement.scrollWidth = 1440`; no horizontal overflow.
- Desktop 1440x900 first viewport: CTA bottom `747`, blue tablet bottom `840`, viewport bottom `900`; no essential first-viewport control clipping.
- Mobile 390x844: `documentElement.scrollWidth = 390`, `body.scrollWidth = 390`; no horizontal overflow.
- Mobile first viewport: CTA bottom `812`, viewport bottom `844`; primary actions remain visible without horizontal scrolling.
- Schedule header overlap was fixed. Header item bounds now separate `DAY I`, `THURSDAY`, and `MAY 16`.

## Accessibility Checks

- Page uses a `main` landmark and section labels through `aria-labelledby`.
- Decorative canvases are marked `aria-hidden="true"`.
- The medallion button has an `aria-label`.
- FAQ buttons expose `aria-expanded` and update state on click.
- Pointer follower is decorative and `aria-hidden="true"`.
- Reduced-motion mode is honored in CSS and JavaScript.

## Remaining Risks

- The design uses very large serif type by intent. Future copy changes must be remeasured at 390px and 1440x900 because long words could still overflow if content changes.
- Keyboard focus styling mostly relies on browser defaults. This is acceptable for the current demo but could be improved in a production product.
