# 01 Source Code Auditor - Athens 26

Fetched `https://week.wild.plus/athens-26` on 2026-05-07 from the source-code auditor lane. Evidence writes are limited to `local extraction workspace`.

## Primary Source Evidence

- `evidence/source/athens-26.html`: fetched HTML snapshot, status 200, server `Framer/a338d3d`.
- `evidence/source/fetch-metadata.json`: fetch metadata for the HTML request.
- `evidence/source/source-manifest.json`: extracted `link`, `script`, inline style, asset, and route-hint references.
- `evidence/css/inline-style-*.css`: 141 inline `<style>` tags split from the HTML.
- `evidence/source/bundles/*`: fetched Framer runtime/page modules and available source maps.

## Source-Backed Findings

- The page is a Framer site. HTML contains `<!-- Made in Framer -->`, `meta name="generator" content="Framer 4705d03"`, and a published comment of `Published Apr 2, 2026, 9:12 AM UTC`.
- The canonical route is `https://week.wild.plus/athens-26`; title is `source event page` in the parsed source manifest.
- The current page route is `Kw9Vzc7lX` at path `/athens-26`. The main bundle route map points that route to `ID00sVAjspjdQY3SKXl93Tkuo1ccmwZ5VH2KnKqoaKc.CsnOIvsp.mjs` and exposes one scroll element, `DKvMjef_W: faq`.
- The same bundle includes additional routes: `/`, `/vienna-25/general`, `/vienna-25/preparation`, `/vienna-25/transportation`, `/vienna-25/etiquette`, and `/vienna-25/office`.
- There are no external stylesheet links in the HTML manifest; styling is inline CSS plus CSS embedded/generated inside Framer modules.
- CSS evidence includes 168 unique custom-property declarations, including 25 `--token-*` design tokens. The visible palette tokens include greys/off-whites, blue, green, purple, magenta, orange, black, white, and light accent fills.
- Animation evidence is split between Framer appear JSON and inline keyframe CSS. CSS extraction found 274 `@keyframes` names, mostly `pulse-*` and `pulse-*-icon`. The appear animation JSON includes element `whev9t` animating opacity from `0.001` to `1` with a spring transition delayed `0.3s` for `0.5s`.
- The HTML contains 3,460 inline `style="..."` attributes and 10 `<canvas>` elements, so several visuals are runtime/canvas-backed rather than static image-only HTML.
- Asset references include 19 image URLs and 41 font URLs. Search-index URLs were present in meta tags, but both search-index fetches returned 403 Forbidden.
- Script evidence includes 11 fetched modules/scripts. Nine adjacent source maps were available with status 200. `rolldown-runtime.DwstSPKI.mjs.map` returned 403 when probed, and `events.framer.com/script?v=2` had no adjacent/sourceMappingURL map evidence.

## Grid Evidence

Positive source evidence: the Framer page wrapper `.framer-Hz2hy.framer-3sm8ju` is a CSS grid with `grid-template-rows: repeat(14,min-content)`, `grid-template-columns: repeat(3,minmax(50px,1fr))`, `gap: 0`, `padding: 2px`, and `display: grid`. Child panels use `grid-column: span 3`, `span 2`, and bordered cards, which supports a visible tiled/page-grid layout.

Negative source evidence: no `data-framer-name` containing `grid` was found, no `repeating-linear-gradient` grid-line background was found, and the root grid gap is `0`; therefore there is no separate visible grid overlay/pattern in source. The visible grid effect is the layout plus bordered panels, not an independent grid-line asset or background.

## Derived Audit Files

- `subagents/01-source-code-auditor/css-audit.json`
- `subagents/01-source-code-auditor/route-page-variants.json`
- `subagents/01-source-code-auditor/asset-and-sourcemap-inventory.json`
- `subagents/01-source-code-auditor/source-code-audit-summary.md`
