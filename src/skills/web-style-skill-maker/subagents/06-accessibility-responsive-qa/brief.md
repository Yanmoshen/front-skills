# 06 Accessibility Responsive QA

Scope: validate usability across devices and assistive paths.

Required work:

- Check desktop, tablet, and mobile for overlap, overflow, clipped text, unreachable controls, and layout jumps.
- Check keyboard navigation, focus states, semantic landmarks, button/link roles, text contrast, reduced-motion compatibility, and readable font sizes.
- Use Playwright motion evidence or rerun `scripts/playwright_motion_capture.mjs --reduced-motion` when source/demo motion is relevant, and verify instant-scroll samples at multiple offsets rather than relying on smooth scroll.
- Document screenshots and failure points.

Do not:

- Do not use one viewport as proof for all viewports.
- Do not approve hidden overflow or text that only fits at one width.

Output: `subagents/06-accessibility-responsive-qa/findings.md`.
