# 01 Source Code Auditor

Scope: collect source-level evidence before visual synthesis.

Required work:

- Treat the provided URL as the seed route. Discover candidate same-site routes from anchors, nav/footer links, canonical/alternate links, `robots.txt` sitemap declarations, `/sitemap.xml`, and route manifests when visible.
- Build `references/page-inventory.json` with candidate route, discovery source, archetype, priority, selection decision, skip reason, and access limitation.
- Select a bounded representative set: default 6-10 public routes, hard cap 12. Prefer distinct page archetypes over many similar URLs.
- Fetch main HTML and same-origin CSS for the seed route and selected representative routes when accessible.
- Record stylesheet URLs, inline styles, CSS variables, keyframes, media queries, font declarations, SVG/icon usage, asset references, shared bundles, and route-specific bundles.
- Inspect hydrated DOM in a browser for the seed route and highest-priority selected archetypes; save important structural excerpts.
- For the seed route and every browser-reachable Tier A route, run `node scripts/frontend_runtime_audit.mjs --url <route-url> --out <front-site>/evidence/frontend --label <route-slug> --viewports 1440x900,1024x768,390x844`.
- Preserve runtime audit JSON reports for hydrated DOM inventory, computed style samples, CSS rules/custom properties, media queries, keyframes, font faces, scripts/links, images/backgrounds, canvas/video inventory, network/resources, JS/CSS coverage, accessibility tree summary, performance metrics, framework/runtime signals, forms/controls, layout overflow, clipped text, positioned layers, and section boxes.
- Note blocked source files, minified bundles, bot protection, auth walls, or missing source maps.

Do not:

- Do not infer visual traits from screenshots.
- Do not treat minified class names as design tokens.
- Do not omit negative findings.
- Do not replace browser runtime evidence with static HTML when the site hydrates or lazy-loads UI.
- Do not claim site-wide coverage from one sampled page.
- Do not follow private, account, checkout, admin, auth, query-heavy, search-result, or destructive routes unless explicitly authorized and safe.
- Do not crawl every discovered URL; cluster and stop when the route budget or no-new-design-signal rule is reached.

Output: `subagents/01-source-code-auditor/findings.md`, `references/page-inventory.json`, and evidence files under `evidence/source/`, `evidence/css/`, `evidence/dom/`, `evidence/routes/`, and `evidence/frontend/`.
