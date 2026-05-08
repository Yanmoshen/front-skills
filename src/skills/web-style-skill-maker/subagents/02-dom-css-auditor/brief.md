# 02 DOM CSS Auditor

Scope: measure reusable design tokens and component states from the live DOM.

Required work:

- Sample computed styles for navigation, headings, body text, buttons, cards, forms, media blocks, and repeated sections.
- Capture colors, fonts, spacing, radii, borders, shadows, z-index layers, layout primitives, and responsive breakpoints.
- Use `evidence/frontend/reports/*-frontend-runtime-audit.json` as primary measured evidence for hydrated computed styles, CSS custom properties, accessible CSS rules, media queries, keyframes, font faces, layout boxes, and responsive overflow.
- Compare repeated elements before declaring a token.
- Mark each finding as measured, inferred, unknown, or absent.

Do not:

- Do not copy exact one-page spacing maps as a clone recipe.
- Do not carry tokens from another template.
- Do not treat source HTML defaults as final styles when hydrated computed-style reports exist.
- Do not declare a grid, gradient, dark shell, bento system, or 3D stage unless measured.

Output: `subagents/02-dom-css-auditor/findings.md`.
